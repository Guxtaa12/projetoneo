import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import ExpenseBoard from './components/ExpenseBoard';
import BottomNav from './components/BottomNav';
import AddExpenseForm from './components/AddExpenseForm';
import DashboardTab from './components/DashboardTab';
import GraphsTab from './components/GraphsTab';
import { supabase } from './supabaseClient';

const months = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", 
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
];

function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Date State (Current Month/Year)
  const [currentDate, setCurrentDate] = useState(() => {
     const today = new Date();
     return { month: today.getMonth(), year: today.getFullYear() };
  });

  const mKey = `${currentDate.year}-${(currentDate.month + 1).toString().padStart(2, '0')}`;
  
  // App Data State (Fetched from Supabase)
  const [income, setIncome] = useState(0);
  const [expenses, setExpenses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Modal States
  const [isAddFormOpen, setIsAddFormOpen] = useState(false);
  const [isIncomeModalOpen, setIsIncomeModalOpen] = useState(false);
  const [tempIncome, setTempIncome] = useState('');

  // Fetch Data from Supabase when Month changes
  const fetchData = useCallback(async () => {
    setIsLoading(true);
    
    // 1. Fetch Income
    const { data: monthData, error: monthError } = await supabase
      .from('months')
      .select('income')
      .eq('month_key', mKey)
      .single();

    if (monthError && monthError.code !== 'PGRST116') {
      console.error("Ops, erro ao buscar mês:", monthError);
    }
    
    setIncome(monthData?.income || 0);

    // 2. Fetch Expenses
    const { data: expensesData, error: expensesError } = await supabase
      .from('expenses')
      .select('*')
      .eq('month_key', mKey)
      .order('created_at', { ascending: true }); // keep insertion order

    if (expensesError) {
       console.error("Erro ao buscar despesas:", expensesError);
    } else {
       // Format data to match our component structure
       const formattedExpenses = (expensesData || []).map(exp => ({
           id: exp.id,
           category: exp.category,
           value: exp.value.toString(),
           colorTheme: exp.color_theme,
           isLarge: exp.is_large
       }));
       setExpenses(formattedExpenses);
    }

    setIsLoading(false);
  }, [mKey]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Derived Values
  const totalSpent = expenses.reduce((acc, curr) => acc + parseFloat(curr.value || 0), 0);
  const remainingBalance = income - totalSpent;

  // Month Navigation Handlers
  const handlePrevMonth = () => {
    setCurrentDate(prev => {
       let m = prev.month - 1;
       let y = prev.year;
       if(m < 0) { m = 11; y -= 1; }
       return { month: m, year: y };
    });
  };

  const handleNextMonth = () => {
    setCurrentDate(prev => {
       let m = prev.month + 1;
       let y = prev.year;
       if(m > 11) { m = 0; y += 1; }
       return { month: m, year: y };
    });
  };

  const handleAddExpense = async (newExpense) => {
    // Optimistic UI Update Base
    setIsLoading(true);
    const { data, error } = await supabase
       .from('expenses')
       .insert([
         {
           month_key: mKey,
           category: newExpense.category,
           value: parseFloat(newExpense.value),
           color_theme: newExpense.colorTheme,
           is_large: newExpense.isLarge
         }
       ])
       .select();

    if (error) {
       console.error("Erro ao inserir despesa:", error);
       alert("Erro ao salvar despesa na nuvem. Verifique o console.");
    } else {
       // Append the newly created record with its real UUID from the backend
       if(data && data.length > 0) {
          const exp = data[0];
          setExpenses(prev => [...prev, {
             id: exp.id,
             category: exp.category,
             value: exp.value.toString(),
             colorTheme: exp.color_theme,
             isLarge: exp.is_large
          }]);
       }
    }
    setIsLoading(false);
  };

  const handleDeleteExpense = async (expenseId) => {
    // UI update (Optmistic)
    setExpenses(prev => prev.filter(exp => exp.id !== expenseId));
    
    // Inform Supabase
    const { error } = await supabase
       .from('expenses')
       .delete()
       .eq('id', expenseId);

    if (error) {
       console.error("Erro ao deletar:", error);
       alert("Erro ao remover despesa da nuvem.");
       fetchData(); // rollback UI
    }
  };

  const handleSaveIncome = async (e) => {
     e.preventDefault();
     const val = parseFloat(tempIncome);
     if(isNaN(val)) return;

     setIsLoading(true);

     // Upsert income handling the month_key unique constraint
     const { error } = await supabase
        .from('months')
        .upsert({ month_key: mKey, income: val }, { onConflict: 'month_key' });

     if (error) {
        console.error("Erro ao salvar renda:", error);
        alert("Erro ao salvar salário na nuvem.");
     } else {
        setIncome(val); // Update UI
     }

     setIsLoading(false);
     setIsIncomeModalOpen(false);
  };

  const openIncomeEdit = () => {
     setTempIncome(income.toString());
     setIsIncomeModalOpen(true);
  };

  const renderActiveTab = () => {
     // Loading Visual State while transitioning data arrays from Supabase
     if (isLoading) {
         return (
             <main className="flex-1 bg-cream/50 dark:bg-slate-800/50 m-4 rounded-xl p-6 relative flex items-center justify-center">
                 <div className="flex flex-col items-center gap-3 text-slate-400">
                     <span className="material-symbols-outlined text-4xl animate-spin">sync</span>
                     <p className="font-semibold text-sm uppercase tracking-widest">Sincronizando com a Nuvem...</p>
                 </div>
             </main>
         )
     }

     switch(activeTab) {
        case 'dashboard':
           return (
              <DashboardTab 
                 totalIncome={income.toFixed(0)} 
                 totalExpenses={totalSpent.toFixed(0)} 
                 remainingBalance={remainingBalance.toFixed(0)}
                 recentTxs={expenses}
                 onEditIncome={openIncomeEdit}
                 onDeleteExpense={handleDeleteExpense}
              />
           );
        case 'board':
           return <ExpenseBoard expenses={expenses} onDeleteExpense={handleDeleteExpense} />;
        case 'graphs':
           return <GraphsTab expenses={expenses} />;
        default:
           return <ExpenseBoard expenses={expenses} onDeleteExpense={handleDeleteExpense} />;
     }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 antialiased min-h-screen">
      <div className="relative flex h-[100dvh] w-full max-w-md mx-auto flex-col bg-white dark:bg-slate-900 overflow-hidden shadow-2xl">
        
        <Header 
          monthString={`${months[currentDate.month]} ${currentDate.year !== new Date().getFullYear() ? currentDate.year : ''}`} 
          remainingBalance={remainingBalance.toFixed(0)} 
          onAddExpense={() => setIsAddFormOpen(true)}
          onPrevMonth={handlePrevMonth}
          onNextMonth={handleNextMonth}
        />
        
        {renderActiveTab()}
        
        <BottomNav activeTab={activeTab} onChangeTab={setActiveTab} />

        {/* Expense Modal */}
        <AddExpenseForm 
          isOpen={isAddFormOpen} 
          onClose={() => setIsAddFormOpen(false)} 
          onAdd={handleAddExpense} 
        />

        {/* Income Modal */}
        {isIncomeModalOpen && (
           <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
            <div className="bg-white dark:bg-slate-800 w-full max-w-sm rounded-2xl shadow-xl p-6 relative animate-[scale-in_0.2s_ease-out]">
                 <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4">Atualizar Salário/Receita</h2>
                 <form onSubmit={handleSaveIncome} className="space-y-4">
                    <div>
                    <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">
                       Receita deste mês (R$)
                    </label>
                    <input
                       type="number"
                       required
                       min="0"
                       step="0.01"
                       value={tempIncome}
                       onChange={(e) => setTempIncome(e.target.value)}
                       className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/50 text-slate-800 dark:text-slate-100"
                       placeholder="0,00"
                    />
                    </div>
                    <div className="flex gap-3 mt-6">
                       <button type="button" onClick={() => setIsIncomeModalOpen(false)} className="flex-1 py-3 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl font-semibold">Cancelar</button>
                       <button type="submit" className="flex-1 py-3 bg-primary text-slate-900 rounded-xl font-bold shadow-md hover:bg-primary/90">Salvar</button>
                    </div>
                 </form>
            </div>
           </div>
        )}

      </div>
    </div>
  );
}

export default App;
