import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const categoryColors = {
  mint: '#47eba7',     // primary as mint proxy for high contrast
  skyblue: '#8ab4f8',  // skyblue proxy
  coral: '#f28b82',    // coral proxy
  white: '#cbd5e1'     // slate-300
};

const GraphsTab = ({ expenses }) => {
  // Aggregate expenses by color/category
  const aggregatedData = expenses.reduce((acc, curr) => {
    const existing = acc.find(item => item.name === curr.category);
    const value = parseFloat(curr.value || 0);
    
    if (existing) {
      existing.value += value;
    } else {
      acc.push({ 
        name: curr.category, 
        value, 
        color: categoryColors[curr.colorTheme] || categoryColors.white 
      });
    }
    return acc;
  }, []);

  const total = aggregatedData.reduce((sum, item) => sum + item.value, 0);

  return (
    <main className="flex-1 min-h-0 overflow-y-auto bg-cream/50 dark:bg-slate-800/50 m-4 rounded-xl p-6 relative flex flex-col items-center justify-start">
      <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2 w-full text-left">Distribuição de Gastos</h2>
      <p className="text-sm font-medium text-slate-500 w-full text-left mb-8">Neste mês</p>
      
      {total > 0 ? (
        <div className="w-full h-64 relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={aggregatedData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {aggregatedData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value) => `R$ ${value}`}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
             <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total</span>
             <span className="text-xl font-bold text-slate-800 dark:text-slate-100">R$ {total}</span>
          </div>
        </div>
      ) : (
         <div className="flex-1 flex flex-col items-center justify-center opacity-50">
            <span className="material-symbols-outlined text-6xl text-slate-300 mb-4">pie_chart</span>
            <p className="text-slate-500 font-medium text-center">Nenhum gasto registrado <br/> para gerar gráficos.</p>
         </div>
      )}

      {/* Legend */}
      {total > 0 && (
         <div className="w-full mt-8 space-y-3">
            {aggregatedData.sort((a,b) => b.value - a.value).map((item, i) => (
               <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                     <div className="size-3 flex-shrink-0 rounded-full" style={{ backgroundColor: item.color }} />
                     <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">{item.name}</span>
                  </div>
                  <span className="text-sm font-bold text-slate-800 dark:text-slate-100">R$ {item.value}</span>
               </div>
            ))}
         </div>
      )}
    </main>
  );
};

export default GraphsTab;
