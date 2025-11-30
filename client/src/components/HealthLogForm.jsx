import React, { useState } from 'react';
import { Plus } from 'lucide-react';

const HealthLogForm = ({ onAddMetric }) => {
  const [form, setForm] = useState({ 
    date: new Date().toISOString().split('T')[0], 
    bp_sys: '', 
    bp_dia: '', 
    sugar: '' 
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Validate that fields aren't empty
    if (!form.bp_sys || !form.bp_dia || !form.sugar) return;
    
    onAddMetric(form);
    // Reset form except date
    setForm({ ...form, bp_sys: '', bp_dia: '', sugar: '' });
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm mb-6 animate-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-gray-800">
        <Plus size={24} className="text-indigo-600"/> Log Health Data
      </h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <input 
          type="date" 
          className="border border-gray-200 p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" 
          value={form.date} 
          onChange={e => setForm({...form, date: e.target.value})} 
        />
        <input 
          type="number" 
          placeholder="Sys BP (e.g. 120)" 
          className="border border-gray-200 p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" 
          value={form.bp_sys} 
          onChange={e => setForm({...form, bp_sys: e.target.value})} 
        />
        <input 
          type="number" 
          placeholder="Dia BP (e.g. 80)" 
          className="border border-gray-200 p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" 
          value={form.bp_dia} 
          onChange={e => setForm({...form, bp_dia: e.target.value})} 
        />
        <input 
          type="number" 
          placeholder="Sugar (e.g. 90)" 
          className="border border-gray-200 p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" 
          value={form.sugar} 
          onChange={e => setForm({...form, sugar: e.target.value})} 
        />
        <button type="submit" className="bg-indigo-600 text-white px-4 py-3 rounded-lg hover:bg-indigo-700 font-medium transition-colors">
          Log Entry
        </button>
      </form>
    </div>
  );
};

export default HealthLogForm;