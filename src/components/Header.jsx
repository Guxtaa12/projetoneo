import React, { useState } from 'react';

const Header = ({ monthString, remainingBalance, onAddExpense, onPrevMonth, onNextMonth }) => {
  return (
    <header className="flex items-center justify-between px-6 pt-12 pb-6">
      <div className="flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-1">
           <button onClick={onPrevMonth} className="text-slate-400 hover:text-primary transition-colors">
              <span className="material-symbols-outlined text-lg">chevron_left</span>
           </button>
           <h1 className="text-2xl font-bold tracking-tight text-slate-800 dark:text-slate-100 min-w-[120px] text-center">
              {monthString}
           </h1>
           <button onClick={onNextMonth} className="text-slate-400 hover:text-primary transition-colors">
              <span className="material-symbols-outlined text-lg">chevron_right</span>
           </button>
        </div>
        
        <span className="text-slate-400 font-medium text-lg block text-center sm:text-left">
           (R$ {remainingBalance} restantes)
        </span>
      </div>

      <button 
        onClick={onAddExpense}
        className="flex items-center justify-center size-14 rounded-full bg-coral text-red-500 flex-shrink-0 shadow-sm hover:scale-105 transition-transform"
      >
        <span className="material-symbols-outlined text-3xl font-bold">add</span>
      </button>
    </header>
  );
};

export default Header;
