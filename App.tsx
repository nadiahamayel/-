
import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X,
  Info,
  MessageSquare,
  Globe
} from 'lucide-react';
import { AppSection, Language } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Overview from './components/sections/Overview';
import Causes from './components/sections/Causes';
import InteractiveMap from './components/sections/InteractiveMap';
import Simulator from './components/sections/Simulator';
import Impact from './components/sections/Impact';
import Safety from './components/sections/Safety';
import AIAssistant from './components/sections/AIAssistant';
import LessonDesigner from './components/sections/LessonDesigner';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<AppSection>(AppSection.Overview);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [lang, setLang] = useState<Language>('ar');

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLanguage = () => setLang(prev => prev === 'ar' ? 'en' : 'ar');

  const renderSection = () => {
    switch (activeSection) {
      case AppSection.Overview: return <Overview lang={lang} />;
      case AppSection.Causes: return <Causes lang={lang} />;
      case AppSection.InteractiveMap: return <InteractiveMap lang={lang} />;
      case AppSection.Simulator: return <Simulator lang={lang} />;
      case AppSection.Impact: return <Impact lang={lang} />;
      case AppSection.Safety: return <Safety lang={lang} />;
      case AppSection.Assistant: return <AIAssistant lang={lang} />;
      case AppSection.LessonDesigner: return <LessonDesigner lang={lang} />;
      default: return <Overview lang={lang} />;
    }
  };

  return (
    <div className={`min-h-screen flex flex-col md:flex-row bg-slate-50 transition-colors duration-300 ${lang === 'en' ? 'font-sans' : 'font-cairo'}`}>
      {/* Mobile Top Bar */}
      <div className="md:hidden flex items-center justify-between p-4 bg-white border-b border-slate-200">
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-slate-600">
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        <button onClick={toggleLanguage} className="flex items-center gap-2 bg-amber-100 text-amber-700 px-3 py-1.5 rounded-full text-xs font-bold shadow-sm">
          <Globe size={16} />
          {lang === 'ar' ? 'English' : 'العربية'}
        </button>
      </div>

      {/* Language Toggle Desktop */}
      <div className="hidden md:block fixed top-6 right-6 z-50 ltr:right-auto ltr:left-6 rtl:right-6 rtl:left-auto">
         <button onClick={toggleLanguage} className="flex items-center gap-2 bg-white text-amber-700 border border-amber-200 px-4 py-2 rounded-2xl text-sm font-bold shadow-sm hover:bg-amber-50 transition-all">
          <Globe size={18} />
          {lang === 'ar' ? 'English' : 'العربية'}
        </button>
      </div>

      <Sidebar 
        activeSection={activeSection} 
        setActiveSection={(s) => { setActiveSection(s); setIsSidebarOpen(false); }} 
        isOpen={isSidebarOpen}
        lang={lang}
      />

      <main className="flex-1 overflow-y-auto px-4 py-6 md:px-12 md:py-10 max-w-7xl mx-auto w-full">
        <Header section={activeSection} lang={lang} />
        <div className="mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-24 md:pb-0">
          {renderSection()}
        </div>
      </main>
      
      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 py-3 flex justify-around items-center z-40 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
        <button onClick={() => setActiveSection(AppSection.Overview)} className={`p-2 rounded-xl flex flex-col items-center gap-1 ${activeSection === AppSection.Overview ? 'text-amber-600' : 'text-slate-400'}`}>
          <Info size={20} /><span className="text-[10px] font-bold">{lang === 'ar' ? 'الرئيسية' : 'Home'}</span>
        </button>
        <button onClick={() => setActiveSection(AppSection.InteractiveMap)} className={`p-2 rounded-xl flex flex-col items-center gap-1 ${activeSection === AppSection.InteractiveMap ? 'text-amber-600' : 'text-slate-400'}`}>
          <div className="w-5 h-5 border-2 border-current rounded-sm"></div><span className="text-[10px] font-bold">{lang === 'ar' ? 'الخريطة' : 'Map'}</span>
        </button>
        <button onClick={() => setActiveSection(AppSection.Assistant)} className={`p-2 rounded-xl flex flex-col items-center gap-1 ${activeSection === AppSection.Assistant ? 'text-amber-600' : 'text-slate-400'}`}>
          <MessageSquare size={20} /><span className="text-[10px] font-bold">{lang === 'ar' ? 'المعلم' : 'Assistant'}</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
