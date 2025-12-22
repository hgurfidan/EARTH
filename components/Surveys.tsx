
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { SURVEYS_DATA } from '../constants';

const data = [
  { name: 'Awareness', value: 42, color: '#10b981' },
  { name: 'Remaining', value: 58, color: '#e5e7eb' },
];

const impactData = [
  { month: 'Start', awareness: 42 },
  { month: 'LTT1', awareness: 55 },
  { month: 'LTT2', awareness: 72 },
  { month: 'LTT3', awareness: 85 },
  { month: 'Final', awareness: 96 },
];

const Surveys: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16 animate-fade-in">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-gray-900">Project Surveys & Impact</h1>
        <p className="text-xl text-gray-500 mt-4">Tracking our progress towards a more sustainable mindset.</p>
      </div>

      {/* Visual Stats */}
      <div className="grid md:grid-cols-2 gap-12 mb-20">
        <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col items-center">
          <h3 className="text-2xl font-bold mb-8">Initial Awareness Growth</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie 
                  data={data} 
                  innerRadius={60} 
                  outerRadius={80} 
                  paddingAngle={5} 
                  dataKey="value"
                  animationDuration={1500}
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 text-center">
            <span className="text-5xl font-black text-emerald-600">42%</span>
            <p className="text-gray-500 mt-2 font-medium italic">Baseline climate awareness at project launch</p>
          </div>
        </div>

        <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-gray-100">
          <h3 className="text-2xl font-bold mb-8">Awareness Progression (Projected)</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={impactData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="month" />
                <YAxis unit="%" />
                <Tooltip />
                <Bar dataKey="awareness" fill="#059669" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Survey Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {SURVEYS_DATA.map((survey) => (
          <div key={survey.id} className="bg-stone-50 p-8 rounded-3xl border-2 border-transparent hover:border-emerald-500 transition-all hover:bg-white hover:shadow-xl group">
            <div className="mb-6 p-4 bg-white rounded-2xl inline-block group-hover:scale-110 transition">
              {survey.icon}
            </div>
            <h4 className="text-xl font-bold mb-3">{survey.title}</h4>
            <p className="text-gray-600 text-sm mb-6 leading-relaxed">{survey.description}</p>
            <div className="mt-auto">
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-black uppercase mb-4 ${
                survey.status === 'Completed' ? 'bg-green-100 text-green-800' :
                survey.status === 'Active' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-500'
              }`}>
                {survey.status}
              </span>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400 font-bold">{survey.statLabel}</span>
                <span className="text-emerald-600 font-black">{survey.statValue}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Surveys;
