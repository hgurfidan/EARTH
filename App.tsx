
import React, { useState } from 'react';
import { 
  Menu, X, Globe, MapPin, ChevronDown 
} from 'lucide-react';
import { LTTS, PROJECT_INFO } from './constants';
import Home from './components/Home';
import Activities from './components/Activities';
import EcoHub from './components/EcoHub';
import Outputs from './components/Outputs';
import Surveys from './components/Surveys';
import Partners from './components/Partners';
import LTTDetail from './components/LTTDetail';
import Assistant from './components/Assistant';

const Navigation: React.FC<{ currentPage: string; setPage: (p: string) => void; mobileMenuOpen: boolean; setMobileMenuOpen: (o: boolean) => void }> = ({ currentPage, setPage, mobileMenuOpen, setMobileMenuOpen }) => {
  const [lttDropdownOpen, setLttDropdownOpen] = useState(false);

  const NavButton = ({ id, label, onClick }: { id: string; label: string; onClick?: () => void }) => (
    <button 
      onClick={() => { setPage(id); onClick?.(); }} 
      className={`px-3 py-2 rounded-md text-sm font-medium hover:bg-emerald-700 transition ${currentPage === id ? 'bg-emerald-900' : ''}`}
    >
      {label}
    </button>
  );

  return (
    <nav className="bg-emerald-800 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center cursor-pointer" onClick={() => setPage('home')}>
            <div className="h-12 w-12 mr-3 rounded-lg border-2 border-emerald-500 bg-emerald-100 flex items-center justify-center">
              <Globe className="h-8 w-8 text-emerald-600" />
            </div>
            <span className="font-bold text-xl tracking-wider">E.A.R.T.H.</span>
          </div>
          
          <div className="hidden lg:block">
            <div className="ml-10 flex items-baseline space-x-2">
              <NavButton id="home" label="HOME" />
              <NavButton id="activities" label="ACTIVITIES" />
              
              <div className="relative group" onMouseEnter={() => setLttDropdownOpen(true)} onMouseLeave={() => setLttDropdownOpen(false)}>
                <button className={`flex items-center px-3 py-2 rounded-md text-sm font-medium hover:bg-emerald-700 transition ${currentPage.startsWith('ltt') ? 'bg-emerald-900' : ''}`}>
                  MOBILITIES <ChevronDown className="ml-1 h-4 w-4" />
                </button>
                {lttDropdownOpen && (
                  <div className="origin-top-right absolute right-0 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 overflow-hidden animate-fade-in">
                    <div className="py-1">
                      {LTTS.map((ltt) => (
                        <button
                          key={ltt.id}
                          onClick={() => { setPage(ltt.id); setLttDropdownOpen(false); }}
                          className="w-full text-left block px-4 py-3 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-900 border-b border-gray-100 last:border-0"
                        >
                          <span className="font-bold block">{ltt.shortTitle}</span>
                          <span className="text-xs text-gray-500">{ltt.theme}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <NavButton id="ecohub" label="ECO-HUB" />
              <NavButton id="outputs" label="OUTPUTS" />
              <NavButton id="surveys" label="SURVEYS" />
              <NavButton id="partners" label="PARTNERS" />
            </div>
          </div>
          
          <div className="-mr-2 flex lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="bg-emerald-900 p-2 rounded-md text-emerald-200 hover:text-white"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-emerald-800 pb-4 border-t border-emerald-700">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <button onClick={() => { setPage('home'); setMobileMenuOpen(false); }} className="text-white block px-3 py-2 rounded-md text-base font-medium w-full text-left">HOME</button>
            <button onClick={() => { setPage('activities'); setMobileMenuOpen(false); }} className="text-white block px-3 py-2 rounded-md text-base font-medium w-full text-left">ACTIVITIES</button>
            <div className="border-t border-emerald-700 pt-2 mt-2">
              <p className="px-3 text-emerald-300 text-xs font-semibold uppercase mb-1">Mobilities</p>
              {LTTS.map((ltt) => (
                <button key={ltt.id} onClick={() => { setPage(ltt.id); setMobileMenuOpen(false); }} className="text-white block px-3 py-2 rounded-md text-base font-medium pl-6 w-full text-left">{ltt.shortTitle}</button>
              ))}
            </div>
            <button onClick={() => { setPage('ecohub'); setMobileMenuOpen(false); }} className="text-white block px-3 py-2 rounded-md text-base font-medium w-full text-left">ECO-HUB</button>
            <button onClick={() => { setPage('outputs'); setMobileMenuOpen(false); }} className="text-white block px-3 py-2 rounded-md text-base font-medium w-full text-left">OUTPUTS</button>
            <button onClick={() => { setPage('surveys'); setMobileMenuOpen(false); }} className="text-white block px-3 py-2 rounded-md text-base font-medium w-full text-left">SURVEYS</button>
            <button onClick={() => { setPage('partners'); setMobileMenuOpen(false); }} className="text-white block px-3 py-2 rounded-md text-base font-medium w-full text-left">PARTNERS</button>
          </div>
        </div>
      )}
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-emerald-900 text-emerald-100 py-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-8">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center justify-center md:justify-start gap-2">
            <Globe className="h-6 w-6 text-emerald-300" />
            E.A.R.T.H. Project Portal
          </h3>
          <p className="text-sm mt-2 opacity-80 max-w-md">
            Funded by the European Union Erasmus+ Program. Together for a thriving, green humanity.
          </p>
        </div>
        <div className="flex space-x-8">
          <div>
            <span className="block text-3xl mb-1">🇪🇺</span>
            <span className="text-xs font-bold">ERASMUS+</span>
          </div>
          <div className="opacity-75">
            <span className="block text-lg font-bold text-yellow-400">eTwinning</span>
            <span className="text-xs">Integrated</span>
          </div>
        </div>
      </div>
      <div className="border-t border-emerald-800 mt-10 pt-8 text-center text-xs opacity-60">
        &copy; 2025 E.A.R.T.H. Consortium. All rights reserved. Schools: RO, ES, TR, GR.
      </div>
    </div>
  </footer>
);

const App: React.FC = () => {
  const [page, setPage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const renderPage = () => {
    switch(page) {
      case 'home': return <Home setPage={setPage} />;
      case 'activities': return <Activities />;
      case 'ecohub': return <EcoHub />;
      case 'outputs': return <Outputs />;
      case 'surveys': return <Surveys />;
      case 'partners': return <Partners />;
      default:
        if (page.startsWith('ltt')) return <LTTDetail lttId={page} />;
        return <Home setPage={setPage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-stone-50">
      <Navigation 
        currentPage={page} 
        setPage={setPage} 
        mobileMenuOpen={mobileMenuOpen} 
        setMobileMenuOpen={setMobileMenuOpen} 
      />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer />
      <Assistant />
    </div>
  );
};

export default App;
