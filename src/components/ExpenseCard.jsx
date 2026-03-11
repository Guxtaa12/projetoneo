import React from 'react';

const colorClasses = {
  mint: {
    bg: 'bg-mint',
    title: 'text-green-700/60',
  },
  skyblue: {
    bg: 'bg-skyblue',
    title: 'text-blue-700/60',
  },
  coral: {
    bg: 'bg-coral',
    title: 'text-red-700/60',
  },
  white: {
    bg: 'bg-white border text-slate-400 border-slate-100 drag-tilt z-10', // Added tilt class for visual effect
    title: 'text-slate-400',
  }
};

const ExpenseCard = ({ id, category, value, colorTheme = "white", isLarge = false, onDelete }) => {
  const theme = colorClasses[colorTheme] || colorClasses.white;
  const sizeClasses = isLarge ? "col-span-2 aspect-[2/1] p-6" : "aspect-square p-5";

  return (
    <div className={`${theme.bg} ${sizeClasses} rounded-xl post-it-shadow flex flex-col justify-between relative group hover:z-20 transition-all`}>
      <div className="absolute top-3 right-3 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button 
          onClick={(e) => { e.stopPropagation(); onDelete && onDelete(id); }}
           className="size-6 flex items-center justify-center rounded-full bg-black/10 hover:bg-red-500 hover:text-white text-slate-600 transition-all"
           title="Remover Despesa"
        >
          <span className="material-symbols-outlined text-[14px] font-bold">close</span>
        </button>
      </div>
      <div className={isLarge ? "space-y-1" : "mt-auto"}>
        <p className={`text-${isLarge ? 'sm' : 'xs'} font-semibold uppercase tracking-wider ${theme.title}`}>
          {category}
        </p>
        <p className={`text-${isLarge ? '2xl' : 'xl'} font-bold text-slate-800`}>
          R$ {value}
        </p>
      </div>
    </div>
  );
};

export default ExpenseCard;
