import React, { useState, useEffect } from 'react';
import { 
  Activity, 
  LayoutDashboard, 
  Pill, 
  FileText, 
  Plus, 
  Trash2, 
  CheckCircle, 
  Calendar 
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend 
} from 'recharts';

const API_MEDS = 'http://localhost:5000/api/medications';
const API_METRICS = 'http://localhost:5000/api/metrics';

// --- Sub-Components defined internally to prevent import errors ---

const Dashboard = ({ meds, metrics }) => {
  const adherence = meds.length > 0 
    ? Math.round((meds.filter(m => m.taken).length / meds.length) * 100) 
    : 0;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <h2 className="text-2xl font-bold text-gray-800">Overview</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-indigo-500">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500 uppercase font-bold">Total Meds</p>
              <p className="text-3xl font-bold text-gray-800">{meds.length}</p>
            </div>
            <Pill className="text-indigo-200 w-10 h-10" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-green-500">
           <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500 uppercase font-bold">Daily Adherence</p>
              <p className="text-3xl font-bold text-gray-800">{adherence}%</p>
            </div>
            <Activity className="text-green-200 w-10 h-10" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-purple-500">
           <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500 uppercase font-bold">Health Logs</p>
              <p className="text-3xl font-bold text-gray-800">{metrics.length}</p>
            </div>
            <Calendar className="text-purple-200 w-10 h-10" />
          </div>
        </div>
      </div>
    </div>
  );
};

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
          <input type="text" placeholder="Name (e.g. Aspirin)" className="flex-1 border p-3 rounded outline-none focus:ring-2 focus:ring-indigo-500" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
          <input type="text" placeholder="Dosage (e.g. 500mg)" className="flex-1 border p-3 rounded outline-none focus:ring-2 focus:ring-indigo-500" value={form.dosage} onChange={e => setForm({...form, dosage: e.target.value})} />
          <input type="time" className="flex-1 border p-3 rounded outline-none focus:ring-2 focus:ring-indigo-500" value={form.time} onChange={e => setForm({...form, time: e.target.value})} />
          <button type="submit" className="bg-indigo-600 text-white px-8 py-3 rounded hover:bg-indigo-700 font-medium">Add</button>
        </form>
      </div>

      <div className="space-y-4">
        {meds.length === 0 ? (
           <div className="text-center p-8 bg-white rounded-2xl border border-dashed border-gray-300">
              <p className="text-gray-500">No medications added yet.</p>
           </div>
        ) : (
          meds.map(med => (
            <div key={med._id} className={`bg-white p-4 rounded-xl shadow-sm flex justify-between items-center transition-all ${med.taken ? 'opacity-60 bg-gray-50' : ''}`}>
              <div className="flex items-center gap-4">
                <button onClick={() => onToggle(med._id)} className={`p-3 rounded-full transition-colors ${med.taken ? 'text-green-600 bg-green-100' : 'text-gray-300 bg-gray-100 hover:bg-gray-200'}`}>
                  <CheckCircle size={24} />
                </button>
                <div>
                  <h3 className={`font-bold text-lg ${med.taken ? 'line-through text-gray-500' : 'text-gray-800'}`}>{med.name}</h3>
                  <p className="text-sm text-gray-500">{med.dosage} • {med.time}</p>
                </div>
              </div>
              <button onClick={() => onDelete(med._id)} className="p-2 text-gray-300 hover:text-red-500 transition-colors"><Trash2 size={20} /></button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

const HealthLogForm = ({ onAddMetric }) => {
  const [form, setForm] = useState({ 
    date: new Date().toISOString().split('T')[0], 
    bp_sys: '', 
    bp_dia: '', 
    sugar: '' 
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddMetric(form);
    setForm({ ...form, bp_sys: '', bp_dia: '', sugar: '' });
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm mb-6">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-gray-800">
        <Plus size={24} className="text-indigo-600"/> Log Health Data
      </h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <input type="date" className="border p-3 rounded outline-none focus:ring-2 focus:ring-indigo-500" value={form.date} onChange={e => setForm({...form, date: e.target.value})} />
        <input type="number" placeholder="Sys BP (120)" className="border p-3 rounded outline-none focus:ring-2 focus:ring-indigo-500" value={form.bp_sys} onChange={e => setForm({...form, bp_sys: e.target.value})} />
        <input type="number" placeholder="Dia BP (80)" className="border p-3 rounded outline-none focus:ring-2 focus:ring-indigo-500" value={form.bp_dia} onChange={e => setForm({...form, bp_dia: e.target.value})} />
        <input type="number" placeholder="Sugar (90)" className="border p-3 rounded outline-none focus:ring-2 focus:ring-indigo-500" value={form.sugar} onChange={e => setForm({...form, sugar: e.target.value})} />
        <button type="submit" className="bg-indigo-600 text-white px-4 py-3 rounded hover:bg-indigo-700 font-medium">Log Entry</button>
      </form>
    </div>
  );
};

const Reports = ({ metrics }) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <h2 className="text-2xl font-bold text-gray-800">Health Reports</h2>
      
      <div className="bg-white p-6 rounded-2xl shadow-sm">
        <h3 className="font-semibold text-gray-700 mb-6">Blood Pressure & Sugar Trends</h3>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={metrics}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }} />
              <Legend />
              <Line type="monotone" dataKey="bp_sys" stroke="#6366f1" strokeWidth={3} name="Sys BP" />
              <Line type="monotone" dataKey="bp_dia" stroke="#818cf8" strokeWidth={3} name="Dia BP" />
              <Line type="monotone" dataKey="sugar" stroke="#22c55e" strokeWidth={3} name="Sugar" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

const NavButton = ({ icon: Icon, label, active, onClick }) => (
  <button onClick={onClick} className={`w-full text-left p-3 rounded-lg flex items-center gap-3 transition-colors ${active ? 'bg-indigo-700' : 'hover:bg-indigo-800'}`}>
    <Icon size={20} /> {label}
  </button>
);

// --- Main Application Component ---

export default function App() {
  const [meds, setMeds] = useState([]);
  const [metrics, setMetrics] = useState([]);
  const [view, setView] = useState('dashboard');
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // These fetch calls expect the backend to be running on port 5000
      const medsRes = await fetch(API_MEDS);
      const metricsRes = await fetch(API_METRICS);
      
      if (!medsRes.ok || !metricsRes.ok) throw new Error("Failed to connect to server");
      
      setMeds(await medsRes.json());
      setMetrics(await metricsRes.json());
      setError(null);
    } catch (e) { 
      console.error("Connection Error:", e);
      setError("Could not connect to the Backend Server. Ensure 'node server.js' is running on port 5000.");
    }
  };

  // --- Handlers ---
  const addMed = async (data) => {
    try {
      await fetch(API_MEDS, { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data)});
      fetchData();
    } catch (e) { console.error(e); }
  };
  const deleteMed = async (id) => {
    try {
      await fetch(`${API_MEDS}/${id}`, { method: 'DELETE' });
      fetchData();
    } catch (e) { console.error(e); }
  };
  const toggleMed = async (id) => {
    try {
      await fetch(`${API_MEDS}/${id}/toggle`, { method: 'PUT' });
      fetchData();
    } catch (e) { console.error(e); }
  };
  const addMetric = async (data) => {
    try {
      await fetch(API_METRICS, { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data)});
      fetchData();
    } catch (e) { console.error(e); }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gray-50 font-sans">
      {/* Sidebar */}
      <div className="w-full md:w-64 bg-indigo-900 text-white p-6 flex flex-col shadow-xl z-10">
        <h1 className="text-2xl font-bold mb-8 flex items-center gap-2">
          <Activity className="text-indigo-400" /> MedSmart
        </h1>
        <nav className="flex-1 space-y-2">
          <NavButton icon={LayoutDashboard} label="Dashboard" active={view === 'dashboard'} onClick={() => setView('dashboard')} />
          <NavButton icon={Pill} label="Medications" active={view === 'meds'} onClick={() => setView('meds')} />
          <NavButton icon={FileText} label="Health Logs" active={view === 'logs'} onClick={() => setView('logs')} />
        </nav>
        {/* REPLACED THIS SECTION */}
        <div className="mt-auto pt-6 border-t border-indigo-700 text-sm text-indigo-300">
          <p className="font-semibold">Welcome, User</p>
          <p className="text-xs mt-1 opacity-70">General Access</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 overflow-y-auto">
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4">
            <strong className="font-bold">System Error: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}
        
        {view === 'dashboard' && <Dashboard meds={meds} metrics={metrics} />}
        {view === 'meds' && <MedicationList meds={meds} onAdd={addMed} onDelete={deleteMed} onToggle={toggleMed} />}
        {view === 'logs' && (
          <div className="space-y-6">
            <HealthLogForm onAddMetric={addMetric} />
            <Reports metrics={metrics} />
          </div>
        )}
      </div>
    </div>
  );
}