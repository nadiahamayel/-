
import React from 'react';
import { AppSection, Language } from '../types';
import { 
  BookOpen, 
  Wind, 
  Map as MapIcon, 
  AlertTriangle, 
  ShieldCheck, 
  Bot,
  Globe,
  Zap,
  Layout
} from 'lucide-react';

interface SidebarProps {
  activeSection: AppSection;
  setActiveSection: (section: AppSection) => void;
  isOpen: boolean;
  lang: Language;
}

const Sidebar: React.FC<SidebarProps> = ({ activeSection, setActiveSection, isOpen, lang }) => {
  const menuItems = [
    { id: AppSection.Overview, label: lang === 'ar' ? 'نظرة عامة' : 'Overview', icon: <BookOpen size={20} /> },
    { id: AppSection.Causes, label: lang === 'ar' ? 'أسباب الحدوث' : 'Causes', icon: <Wind size={20} /> },
    { id: AppSection.InteractiveMap, label: lang === 'ar' ? 'خريطة الأحزمة' : 'Seismic Belts', icon: <Globe size={20} /> },
    { id: AppSection.Simulator, label: lang === 'ar' ? 'محاكي الزلازل' : 'Simulator', icon: <Zap size={20} /> },
    { id: AppSection.Impact, label: lang === 'ar' ? 'الكوارث والآثار' : 'Impact', icon: <AlertTriangle size={20} /> },
    { id: AppSection.Safety, label: lang === 'ar' ? 'السلامة العامة' : 'Safety', icon: <ShieldCheck size={20} /> },
    { id: AppSection.Assistant, label: lang === 'ar' ? 'المعلم الذكي' : 'AI Teacher', icon: <Bot size={20} /> },
    { id: AppSection.LessonDesigner, label: lang === 'ar' ? 'مختبر المعلم' : 'Teacher Lab', icon: <Layout size={20} /> },
  ];

  return (
    <aside className={`
      fixed inset-y-0 ${lang === 'ar' ? 'right-0 border-l' : 'left-0 border-r'} z-40 w-64 bg-white border-slate-200 shadow-xl transition-transform duration-300 transform md:relative md:translate-x-0
      ${isOpen ? 'translate-x-0' : (lang === 'ar' ? 'translate-x-full' : '-translate-x-full')}
    `}>
      <div className="flex flex-col h-full">
        <div className="p-6 border-b border-slate-100">
          <h1 className="text-xl font-bold text-amber-800 flex items-center gap-2">
            <span className="p-2 bg-amber-100 rounded-lg"><AlertTriangle className="text-amber-600" size={24} /></span>
            {lang === 'ar' ? 'جيولوجيا ممتعة' : 'Fun Geology'}
          </h1>
        </div>
        
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`
                w-full flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200
                ${activeSection === item.id 
                  ? 'bg-amber-600 text-white shadow-md' 
                  : 'text-slate-600 hover:bg-slate-50'}
              `}
            >
              {item.icon}
              <span className="font-semibold text-sm">{item.label}</span>
            </button>
          ))}
        </nav>
        
        <div className="p-4 bg-slate-50 border-t border-slate-100">
          <p className="text-[10px] text-slate-400 text-center leading-tight">
            {lang === 'ar' ? 'الدرس الثاني: كوارث جيولوجية' : 'Lesson 2: Geological Disasters'}<br />
            {lang === 'ar' ? 'بوابة فلسطين التعليمية' : 'Palestine Education Portal'}
          </p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
