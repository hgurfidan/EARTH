
import React from 'react';
import { Calendar, MapPin, Info, ImageIcon, CheckCircle } from 'lucide-react';
import { LTTS } from '../constants';

const LTTDetail: React.FC<{ lttId: string }> = ({ lttId }) => {
  const ltt = LTTS.find(l => l.id === lttId);

  if (!ltt) return <div className="p-20 text-center">Mobility not found.</div>;

  return (
    <div className="animate-fade-in">
      <section className="bg-emerald-800 py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex p-4 bg-emerald-700 rounded-full shadow-lg mb-8">
            {ltt.icon}
          </div>
          <h1 className="text-5xl font-black mb-4">{ltt.fullTitle}</h1>
          <p className="text-2xl text-emerald-200 font-light">{ltt.shortTitle}</p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 py-20">
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-center">
            <Calendar className="w-10 h-10 text-emerald-600 mx-auto mb-4" />
            <span className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1">When</span>
            <span className="text-lg font-bold text-gray-900">{ltt.date}</span>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-center">
            <MapPin className="w-10 h-10 text-emerald-600 mx-auto mb-4" />
            <span className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Where</span>
            <span className="text-lg font-bold text-gray-900">{ltt.location}</span>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-center">
            <Info className="w-10 h-10 text-emerald-600 mx-auto mb-4" />
            <span className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Theme</span>
            <span className="text-lg font-bold text-gray-900">{ltt.theme}</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-extrabold mb-6">Mobility Overview</h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-12">{ltt.description}</p>
            
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-2">
              <CheckCircle className="w-6 h-6 text-emerald-600" /> Key Activities
            </h3>
            <ul className="space-y-4">
              {ltt.activities.map((act, i) => (
                <li key={i} className="flex gap-4 p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold">{i+1}</div>
                  <span className="text-lg text-gray-800 font-medium">{act}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold mb-8">Activity Gallery</h3>
            <div className="grid grid-cols-2 gap-3 mb-6">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="aspect-square bg-stone-100 rounded-2xl flex items-center justify-center text-stone-300 hover:bg-emerald-100 transition cursor-pointer">
                  <ImageIcon className="w-8 h-8" />
                </div>
              ))}
            </div>
            <p className="text-center text-sm text-gray-400 italic">Visual documentation is currently being compiled from mobility participants.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LTTDetail;
