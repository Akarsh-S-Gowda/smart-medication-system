import React, { useState } from 'react';
import { Plus, Trash2, CheckCircle, Pill } from 'lucide-react';

const MedicationList = ({ meds, onAdd, onDelete, onToggle }) => {
  const [form, setForm] = useState({ name: '', dosage: '', time: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name) return;
    onAdd(form);
    setForm({ name: '', dosage: '', time: '' });
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white p-6 rounded-2xl shadow-sm">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-gray-800">
          <Plus size={24} className="text-indigo-600"/> Add New Medication
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4">
          <input 
            type="text" 
            placeholder="Name (e.g. Aspirin)" 
            className="flex-1 border p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" 
            value={form.name} 
            onChange={e => setForm({...form, name: e.target.value})} 
          />
          <input 
            type="text" 
            placeholder="Dosage (e.g. 500mg)" 
            className="flex-1 border p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" 
            value={form.dosage} 
            onChange={e => setForm({...form, dosage: e.target.value})} 
          />
          <input 
            type="time" 
            className="flex-1 border p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" 
            value={form.time} 
            onChange={e => setForm({...form, time: e.target.value})} 
          />
          <button type="submit" className="bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700 font-medium transition-colors">
            Add
          </button>
        </form>
      </div>

      <div className="space-y-4">
        {meds.length === 0 ? (
           <div className="text-center p-8 bg-white rounded-2xl border border-dashed border-gray-300">
              <Pill className="mx-auto h-12 w-12 text-gray-300 mb-3" />
              <p className="text-gray-500">No medications added yet.</p>
           </div>
        ) : (
          meds.map(med => (
            <div key={med._id} className={`bg-white p-4 rounded-xl shadow-sm flex justify-between items-center transition-all border border-transparent hover:border-indigo-100 ${med.taken ? 'opacity-60 bg-gray-50' : ''}`}>
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => onToggle(med._id)} 
                  className={`p-3 rounded-full transition-colors ${med.taken ? 'text-green-600 bg-green-100' : 'text-gray-300 bg-gray-100 hover:bg-gray-200 hover:text-gray-500'}`}
                >
                  <CheckCircle size={24} />
                </button>
                <div>
                  <h3 className={`font-bold text-lg ${med.taken ? 'line-through text-gray-500' : 'text-gray-800'}`}>{med.name}</h3>
                  <p className="text-sm text-gray-500">{med.dosage} • <span className="text-indigo-600 font-semibold">{med.time}</span></p>
                </div>
              </div>
              <button onClick={() => onDelete(med._id)} className="p-2 text-gray-300 hover:text-red-500 transition-colors">
                <Trash2 size={20} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MedicationList;