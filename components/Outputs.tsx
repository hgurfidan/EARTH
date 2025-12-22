
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { OUTPUTS_DATA } from '../constants';

const Outputs: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16 animate-fade-in">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-gray-900">Project Results</h1>
        <p className="text-xl text-gray-500 mt-4">Tangible outcomes, educational guides, and creative digital media.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {OUTPUTS_DATA.map((output) => (
          <div key={output.id} className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl transition flex flex-col md:flex-row items-center gap-8">
            <div className="p-6 bg-emerald-50 rounded-2xl">
              {output.icon}
            </div>
            <div className="flex-grow text-center md:text-left">
              <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest block mb-2">{output.category}</span>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{output.title}</h3>
              <p className="text-gray-600 mb-6">{output.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs font-black bg-stone-100 px-3 py-1 rounded text-gray-500 uppercase">{output.type}</span>
                <button className="flex items-center gap-2 text-emerald-600 font-bold hover:gap-4 transition-all">
                  View Result <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Outputs;
