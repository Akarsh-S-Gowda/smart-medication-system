import React from 'react';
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

const Reports = ({ metrics }) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <h2 className="text-2xl font-bold text-gray-800">Health Reports</h2>
      
      <div className="bg-white p-6 rounded-2xl shadow-sm">
        <h3 className="font-semibold text-gray-700 mb-6">Blood Pressure & Sugar Trends</h3>
        
        {metrics.length === 0 ? (
          <div className="h-64 flex items-center justify-center text-gray-400 border border-dashed rounded-lg">
            No health logs available. Add entries to see the chart.
          </div>
        ) : (
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={metrics} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '8px', 
                    border: 'none', 
                    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' 
                  }} 
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="bp_sys" 
                  stroke="#6366f1" 
                  strokeWidth={3} 
                  name="Sys BP" 
                  dot={{r: 4}}
                />
                <Line 
                  type="monotone" 
                  dataKey="bp_dia" 
                  stroke="#818cf8" 
                  strokeWidth={3} 
                  name="Dia BP" 
                  dot={{r: 4}}
                />
                <Line 
                  type="monotone" 
                  dataKey="sugar" 
                  stroke="#22c55e" 
                  strokeWidth={3} 
                  name="Sugar" 
                  dot={{r: 4}}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
};

export default Reports;