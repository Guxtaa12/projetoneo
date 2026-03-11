import React from 'react';
import ExpenseCard from './ExpenseCard';

const ExpenseBoard = ({ expenses, onDeleteExpense }) => {
  return (
    <main className="flex-1 min-h-0 bg-cream/50 dark:bg-slate-800/50 m-4 rounded-xl p-6 relative overflow-y-auto">
      <div className="grid grid-cols-2 gap-4">
        {expenses.map((expense, index) => (
          <ExpenseCard
            key={expense.id || index}
            id={expense.id}
            category={expense.category}
            value={expense.value}
            colorTheme={expense.colorTheme}
            isLarge={expense.isLarge}
            onDelete={onDeleteExpense}
          />
        ))}
        {/* Placeholder Ghost Note */}
        <div className="border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl aspect-square flex items-center justify-center opacity-40">
          <span className="material-symbols-outlined text-slate-300">add</span>
        </div>
      </div>
    </main>
  );
};

export default ExpenseBoard;
