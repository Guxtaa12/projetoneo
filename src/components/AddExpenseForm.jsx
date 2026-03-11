import React, { useState } from 'react';

const colorOptions = [
  { value: 'mint', label: 'Verde (Mint)', bg: 'bg-mint' },
  { value: 'skyblue', label: 'Azul (Sky)', bg: 'bg-skyblue' },
  { value: 'coral', label: 'Vermelho (Coral)', bg: 'bg-coral' },
  { value: 'white', label: 'Branco', bg: 'bg-white border border-slate-200' },
];

const AddExpenseForm = ({ isOpen, onClose, onAdd }) => {
  const [category, setCategory] = useState('');
  const [value, setValue] = useState('');
  const [colorTheme, setColorTheme] = useState('white');
  const [isLarge, setIsLarge] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!category || !value) return;

    onAdd({
      id: Date.now().toString(),
      category,
      value: parseFloat(value).toFixed(0), // Keeping it simple as integers/strings for now based on mockup
      colorTheme,
      isLarge
    });

    // Reset and close
    setCategory('');
    setValue('');
    setColorTheme('white');
    setIsLarge(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-slate-800 w-full max-w-sm rounded-2xl shadow-xl p-6 relative animate-[scale-in_0.2s_ease-out]">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
        
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-6">Nova Despesa</h2>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">
              Nome (Ex: Mercado)
            </label>
            <input
              type="text"
              required
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-slate-800 dark:text-slate-100"
              placeholder="Digite o nome..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">
              Valor (R$)
            </label>
            <input
              type="number"
              required
              min="0"
              step="0.01"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-slate-800 dark:text-slate-100"
              placeholder="0,00"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-2">
              Cor do Post-it
            </label>
            <div className="flex gap-3">
              {colorOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setColorTheme(option.value)}
                  className={`size-10 rounded-full ${option.bg} flex items-center justify-center transition-transform hover:scale-110 ${
                    colorTheme === option.value ? 'ring-2 ring-offset-2 ring-slate-400 dark:ring-slate-300' : ''
                  }`}
                  aria-label={option.label}
                />
              ))}
            </div>
          </div>

          <label className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-700 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
            <input
              type="checkbox"
              checked={isLarge}
              onChange={(e) => setIsLarge(e.target.checked)}
              className="size-5 rounded text-primary focus:ring-primary/50 border-slate-300"
            />
            <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
              Destacar (Tamanho Maior)
            </span>
          </label>

          <button
            type="submit"
            className="w-full py-3.5 px-4 bg-slate-800 dark:bg-primary dark:text-slate-900 text-white rounded-xl font-bold tracking-wide shadow-md hover:bg-slate-900 transition-colors mt-2"
          >
            Adicionar
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddExpenseForm;
