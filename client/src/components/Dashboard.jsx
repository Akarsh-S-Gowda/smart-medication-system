import React from 'react';
import { Pill, Activity, Calendar } from 'lucide-react';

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

export default Dashboard;