
import React, { useState } from 'react';
import { Target, MessageSquare } from 'lucide-react';
import { PLEDGES, MONTHLY_CHALLENGES } from '../constants';

const EcoHub: React.FC = () => {
  const [userPledge, setUserPledge] = useState('');
  const [allPledges, setAllPledges] = useState(PLEDGES);

  const handleAddPledge = () => {
    if (!userPledge.trim()) return;
    const colors = ['bg-yellow-100', 'bg-green-100', 'bg-blue-100', 'bg-pink-100', 'bg-orange-100'];
    const newPledge = {
      id: Date.now(),
      name: "Me",
      text: userPledge,
      color: colors[Math.floor(Math.random() * colors.length)]
    };
    setAllPledges([newPledge, ...allPledges]);
    setUserPledge('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 animate-fade-in">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-gray-900">Student Eco-Hub</h1>
        <p className="text-xl text-gray-500 mt-4">Connect, commit, and take real-world climate action.</p>
      </div>

      {/* Pledge Wall */}
      <section className="mb-24">
        <div className="flex items-center justify-center gap-3 mb-12">
          <MessageSquare className="w-8 h-8 text-emerald-600" />
          <h2 className="text-3xl font-bold">The "Green Word" Board</h2>
        </div>
        
        <div className="max-w-xl mx-auto mb-16 flex flex-col items-center">
          <textarea 
            value={userPledge}
            onChange={(e) => setUserPledge(e.target.value)}
            placeholder="Write your environmental pledge here..."
            className="w-full p-4 rounded-2xl border-2 border-emerald-100 focus:border-emerald-500 focus:outline-none h-32 mb-4 font-handwriting text-xl"
          />
          <button 
            onClick={handleAddPledge}
            className="px-10 py-3 bg-emerald-600 text-white rounded-full font-bold hover:bg-emerald-700 transition shadow-lg"
          >
            Post My Pledge
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {allPledges.map((pledge) => (
            <div key={pledge.id} className={`${pledge.color} p-8 rounded-none shadow-xl transform ${pledge.id % 2 === 0 ? 'rotate-2' : '-rotate-2'} hover:rotate-0 transition duration-300 relative`}>
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full bg-red-500 border-4 border-white shadow"></div>
              <p className="font-handwriting text-2xl text-gray-800 mb-6 italic">"{pledge.text}"</p>
              <div className="text-right text-sm font-bold text-gray-500">— {pledge.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Challenges */}
      <section className="bg-emerald-900 rounded-[3rem] p-8 md:p-16 text-white">
        <div className="flex flex-col items-center text-center mb-12">
          <Target className="w-16 h-16 text-emerald-400 mb-6" />
          <h2 className="text-4xl font-extrabold">Monthly Challenges</h2>
          <p className="text-emerald-200 mt-2">Small steps for you, big change for the planet.</p>
        </div>

        <div className="grid gap-6">
          {MONTHLY_CHALLENGES.map((ch) => (
            <div key={ch.id} className="bg-emerald-800/50 p-8 rounded-3xl border border-emerald-700 flex flex-col md:flex-row items-center gap-8 group hover:bg-emerald-800 transition">
              <div className="md:w-32 text-center md:text-left">
                <span className="block text-xs uppercase font-bold text-emerald-400 mb-1">Month</span>
                <span className="text-2xl font-bold">{ch.month}</span>
              </div>
              <div className="flex-grow">
                <h3 className="text-2xl font-bold mb-2">{ch.title}</h3>
                <p className="text-emerald-100 opacity-80">{ch.desc}</p>
              </div>
              <button className="px-8 py-3 bg-emerald-400 text-emerald-900 rounded-full font-bold hover:bg-emerald-300 transition">
                I'm In!
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default EcoHub;
