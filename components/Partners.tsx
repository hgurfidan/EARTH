
import React from 'react';
import { MapPin } from 'lucide-react';
import { PARTNERS } from '../constants';

const Partners: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16 animate-fade-in">
      <div className="text-center mb-20">
        <h1 className="text-4xl font-extrabold text-gray-900">Project Consortium</h1>
        <p className="text-xl text-gray-500 mt-4">Working together across Romania, Spain, Turkey, and Greece.</p>
      </div>

      <div className="space-y-12">
        {PARTNERS.map((partner, idx) => (
          <div key={partner.id} className={`flex flex-col lg:flex-row items-center gap-12 ${idx % 2 === 0 ? '' : 'lg:flex-row-reverse'}`}>
            <div className="lg:w-1/3 flex justify-center">
              <div className="w-72 h-72 bg-emerald-50 rounded-[3rem] shadow-inner flex flex-col items-center justify-center border-4 border-white transition hover:scale-105 duration-300">
                <span className="text-9xl mb-4 drop-shadow-xl">{partner.flag}</span>
                <span className="text-emerald-700 font-black tracking-widest text-lg">{partner.country}</span>
              </div>
            </div>
            <div className="lg:w-2/3">
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className={`px-4 py-1 rounded-full text-xs font-black uppercase ${partner.role === 'Coordinator' ? 'bg-emerald-600 text-white' : 'bg-stone-200 text-stone-600'}`}>
                  {partner.role}
                </span>
                <span className="flex items-center gap-1 text-gray-500 font-medium">
                  <MapPin className="w-4 h-4" /> {partner.city}, {partner.country}
                </span>
              </div>
              <h2 className="text-3xl font-extrabold text-gray-900 mb-6">{partner.school}</h2>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">{partner.desc}</p>
              <div className="p-6 bg-stone-50 rounded-2xl border border-stone-100 italic text-gray-500 text-center lg:text-left">
                "Our mission is to foster environmental awareness through collaborative education."
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Partners;
