import React from 'react';

const DashboardTab = ({ totalIncome, totalExpenses, remainingBalance, recentTxs, onEditIncome, onDeleteExpense }) => {
  return (
    <main className="flex-1 min-h-0 bg-cream/50 dark:bg-slate-800/50 m-4 rounded-xl p-6 relative overflow-y-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Resumo</h2>
      </div>

      <div className="space-y-4 mb-8">
        {/* Income Card */}
        <div className="bg-primary/10 border border-primary/20 p-5 rounded-2xl flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-primary/80 uppercase tracking-widest">Receitas</p>
            <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">R$ {totalIncome}</p>
          </div>
          <button 
            onClick={onEditIncome}
            className="size-10 rounded-full bg-white dark:bg-slate-800 shadow-sm flex items-center justify-center text-primary hover:scale-105 transition-transform"
          >
            <span className="material-symbols-outlined">edit</span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Expenses Mini Card */}
          <div className="bg-coral/20 border border-coral/30 p-4 rounded-2xl">
             <p className="text-xs font-semibold text-red-600/70 uppercase tracking-widest flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">trending_down</span>
                Gastos
             </p>
             <p className="text-xl font-bold text-slate-800 dark:text-slate-100 mt-1">R$ {totalExpenses}</p>
          </div>

          {/* Balance Mini Card */}
          <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 p-4 rounded-2xl shadow-sm">
             <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">account_balance_wallet</span>
                Saldo
             </p>
             <p className="text-xl font-bold text-slate-800 dark:text-slate-100 mt-1">R$ {remainingBalance}</p>
          </div>
        </div>
      </div>

      {/* Recent Txs */}
      <div>
         <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Últimas Despesas</h3>
         <div className="space-y-3">
            {recentTxs.length === 0 ? (
                <p className="text-sm text-slate-400 italic text-center py-4 bg-white/50 dark:bg-slate-900/30 rounded-xl">
                    Nenhuma despesa adicionada este mês.
                </p>
            ) : (
                recentTxs.slice(-4).reverse().map((exp, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-50 dark:border-slate-700 group hover:border-slate-200 dark:hover:border-slate-600 transition-colors">
                    <div className="flex items-center gap-3">
                        <div className={`size-3 rounded-full bg-${exp.colorTheme === 'white' ? 'slate-200' : exp.colorTheme}`} />
                        <p className="font-semibold text-slate-700 dark:text-slate-200">{exp.category}</p>
                    </div>
                    <div className="flex items-center gap-4">
                       <p className="font-bold text-slate-800 dark:text-slate-100">- R$ {exp.value}</p>
                       <button 
                         onClick={() => onDeleteExpense && onDeleteExpense(exp.id)}
                         className="opacity-0 group-hover:opacity-100 size-6 flex items-center justify-center rounded-full hover:bg-red-50 text-slate-300 hover:text-red-500 transition-all"
                         title="Remover Despesa"
                       >
                         <span className="material-symbols-outlined text-[16px]">delete</span>
                       </button>
                    </div>
                </div>
                ))
            )}
         </div>
      </div>
    </main>
  );
};

export default DashboardTab;
