import React from 'react';

const BottomNav = ({ activeTab, onChangeTab }) => {
  return (
    <nav className="flex border-t border-slate-100 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-6 pb-8 pt-4 justify-between items-center z-50">
      <button 
        onClick={() => onChangeTab('dashboard')}
        className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'dashboard' ? 'text-primary' : 'text-slate-400 hover:text-slate-500'}`}
      >
        <span className="material-symbols-outlined" style={{ fontVariationSettings: activeTab === 'dashboard' ? "'FILL' 1" : "'FILL' 0" }}>dashboard</span>
        <span className="text-[10px] font-bold uppercase tracking-widest">Resumo</span>
      </button>

      <button 
        onClick={() => onChangeTab('board')}
        className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'board' ? 'text-blue-500' : 'text-slate-400 hover:text-slate-500'}`}
      >
        <span className="material-symbols-outlined" style={{ fontVariationSettings: activeTab === 'board' ? "'FILL' 1" : "'FILL' 0" }}>sticky_note_2</span>
        <span className="text-[10px] font-bold uppercase tracking-widest">Painel</span>
      </button>

      <button 
         onClick={() => onChangeTab('graphs')}
         className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'graphs' ? 'text-coral' : 'text-slate-400 hover:text-slate-500'}`}
      >
        <span className="material-symbols-outlined" style={{ fontVariationSettings: activeTab === 'graphs' ? "'FILL' 1" : "'FILL' 0" }}>pie_chart</span>
        <span className="text-[10px] font-bold uppercase tracking-widest">Gráficos</span>
      </button>
    </nav>
  );
};

export default BottomNav;
