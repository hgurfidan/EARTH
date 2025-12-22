
import React from 'react';
import { Leaf, Clock, Scale, Heart, CheckCircle, ArrowRight } from 'lucide-react';
import { PROJECT_INFO, TIMELINE_DATA, SELECTION_CRITERIA, ACTIVITIES_DATA } from '../constants';

const Home: React.FC<{ setPage: (p: string) => void }> = ({ setPage }) => {
  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative bg-emerald-50 overflow-hidden py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 lg:flex items-center">
          <div className="lg:w-1/2 text-center lg:text-left">
            <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-6">
              <span className="block text-emerald-600">E.A.R.T.H.</span>
              <span className="text-3xl md:text-4xl text-emerald-800 block mt-2 font-semibold">{PROJECT_INFO.subtitle}</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {PROJECT_INFO.description}
            </p>
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <button onClick={() => setPage('activities')} className="px-8 py-4 bg-emerald-600 text-white rounded-xl font-bold shadow-lg hover:bg-emerald-700 transition transform hover:-translate-y-1">
                Explore Activities
              </button>
              <button onClick={() => setPage('ecohub')} className="px-8 py-4 bg-white text-emerald-700 border-2 border-emerald-600 rounded-xl font-bold hover:bg-emerald-50 transition shadow-sm">
                Join Student Eco-Hub
              </button>
            </div>
          </div>
          <div className="hidden lg:flex lg:w-1/2 justify-center">
             <div className="text-[200px] animate-bounce">🌍</div>
          </div>
        </div>
      </section>

      {/* Stats/Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-gray-900">Project Timeline</h2>
            <p className="text-gray-500 mt-2">18 months of environmental action across Europe</p>
          </div>
          <div className="relative">
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-emerald-100"></div>
            <div className="space-y-12">
              {TIMELINE_DATA.map((item, idx) => (
                <div key={idx} className={`flex items-center ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} flex-col gap-8`}>
                  <div className="md:w-1/2 w-full flex justify-center md:justify-end">
                    <div className={`bg-stone-50 p-6 rounded-2xl shadow-sm border-l-4 border-emerald-500 w-full max-w-md ${idx % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                      <span className="text-emerald-600 font-bold flex items-center justify-center md:justify-start gap-1 mb-2">
                        <Clock className="w-4 h-4" /> {item.date}
                      </span>
                      <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>
                      <span className={`inline-block mt-2 px-3 py-1 text-xs rounded-full font-bold uppercase ${item.type === 'milestone' ? 'bg-blue-100 text-blue-800' : 'bg-orange-100 text-orange-800'}`}>
                        {item.type}
                      </span>
                    </div>
                  </div>
                  <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-emerald-600 rounded-full ring-8 ring-white shadow"></div>
                  <div className="md:w-1/2 hidden md:block"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex p-3 bg-emerald-100 rounded-2xl mb-6">
                <Leaf className="w-8 h-8 text-emerald-700" />
              </div>
              <h2 className="text-4xl font-extrabold text-gray-900 mb-6">Our Objectives</h2>
              <div className="space-y-6">
                {PROJECT_INFO.objectives.map((obj, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold">{i+1}</div>
                    <p className="text-lg text-gray-700">{obj}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-emerald-900 rounded-[3rem] p-12 text-white shadow-2xl relative overflow-hidden">
               <Heart className="absolute -top-10 -right-10 w-40 h-40 text-emerald-800 opacity-20" />
               <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                 <Scale className="w-6 h-6 text-emerald-300" /> Selection & Inclusion
               </h3>
               <p className="mb-8 opacity-80 leading-relaxed">
                 We ensure every student has a voice. Our transparent criteria prioritize those from disadvantaged backgrounds or rural areas.
               </p>
               <ul className="space-y-4">
                 {['Motivation', 'Leadership', 'Language', 'Diversity'].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-emerald-400" />
                      <span className="font-medium">{item} Priority</span>
                    </li>
                 ))}
               </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
