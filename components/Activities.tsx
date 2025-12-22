
import React, { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { ACTIVITIES_DATA } from '../constants';
import { Activity } from '../types';

const Activities: React.FC = () => {
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 animate-fade-in">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-gray-900">Project Activities</h1>
        <p className="text-xl text-gray-500 mt-4 max-w-2xl mx-auto">Explore our hands-on environmental workshops and mobilities.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {ACTIVITIES_DATA.map((activity) => (
          <div 
            key={activity.id} 
            onClick={() => setSelectedActivity(activity)}
            className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all cursor-pointer border border-gray-100 flex flex-col"
          >
            <div className="h-64 bg-emerald-50 flex items-center justify-center text-8xl group-hover:scale-110 transition duration-500">
              {activity.image}
            </div>
            <div className="p-8 flex-grow">
              <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold uppercase rounded-full mb-4 inline-block">
                {activity.category}
              </span>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{activity.title}</h3>
              <p className="text-gray-600 line-clamp-2">{activity.desc}</p>
              <div className="mt-6 flex items-center text-emerald-600 font-bold group-hover:gap-2 transition-all">
                Details <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedActivity && (
        <div className="fixed inset-0 z-[100] bg-black/60 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-[2rem] max-w-2xl w-full p-10 relative animate-fade-in shadow-2xl">
            <button 
              onClick={() => setSelectedActivity(null)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 transition"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="flex flex-col items-center text-center">
              <div className="text-9xl mb-8">{selectedActivity.image}</div>
              <span className="px-4 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-bold uppercase mb-4">{selectedActivity.category}</span>
              <h2 className="text-4xl font-extrabold text-gray-900 mb-6">{selectedActivity.title}</h2>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                {selectedActivity.desc} This activity highlights our commitment to sustainability through collaborative learning and local action.
              </p>
              <button onClick={() => setSelectedActivity(null)} className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold hover:bg-emerald-700 transition">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Activities;
