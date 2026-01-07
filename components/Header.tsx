
import React from 'react';
import { AppSection, Language } from '../types';

interface HeaderProps { section: AppSection; lang: Language; }

const Header: React.FC<HeaderProps> = ({ section, lang }) => {
  const titles: Record<string, { ar: [string, string], en: [string, string] }> = {
    [AppSection.Overview]: {
      ar: ['الزلازل والبراكين: مقدمة وتعريفات', 'فهم طبيعة الاهتزازات الأرضية ومراكز حدوثها'],
      en: ['Earthquakes & Volcanoes: Intro', 'Understanding tectonic vibrations and epicenters']
    },
    [AppSection.Causes]: {
      ar: ['لماذا تحدث الزلازل؟', 'استكشاف القوى التكتونية والطبيعية خلف الكوارث'],
      en: ['Why Do Earthquakes Occur?', 'Exploring tectonic and natural forces behind disasters']
    },
    [AppSection.InteractiveMap]: {
      ar: ['خريطة الأحزمة الزلزالية', 'استكشف جغرافية النشاط الزلزالي في العالم'],
      en: ['Interactive Seismic Map', 'Explore the geography of global seismic activity']
    },
    [AppSection.Simulator]: {
      ar: ['محاكي قوة الزلازل', 'اختبر تأثير درجات ريختر المختلفة بصرياً'],
      en: ['Magnitude Simulator', 'Test the visual impact of various Richter scales']
    },
    [AppSection.Impact]: {
      ar: ['مخاطر الزلازل والتسونامي', 'فهم الدمار العمراني وظاهرة أمواج التسونامي'],
      en: ['Earthquake & Tsunami Impact', 'Understanding structural damage and tidal waves']
    },
    [AppSection.Safety]: {
      ar: ['كيف نحمي أنفسنا؟', 'طرق الوقاية والاستجابة السريعة للحد من المخاطر'],
      en: ['Public Safety Measures', 'Prevention methods and rapid response guidelines']
    },
    [AppSection.Assistant]: {
      ar: ['اسأل المعلم الجيولوجي الذكي', 'احصل على إجابات دقيقة لأسئلتك التعليمية'],
      en: ['Ask the AI Teacher', 'Get precise answers for your educational queries']
    },
    [AppSection.LessonDesigner]: {
      ar: ['مختبر المعلم الإبداعي', 'أدوات تخطيط الدروس، العروض، وأوراق العمل'],
      en: ['Creative Teacher Lab', 'Lesson planning tools, presentations, and worksheets']
    },
  };

  const content = titles[section] || { ar: ['', ''], en: ['', ''] };
  const [title, subtitle] = content[lang];

  return (
    <header className="border-b border-slate-200 pb-4">
      <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">{title}</h2>
      <p className="text-slate-500 mt-2 text-lg">{subtitle}</p>
    </header>
  );
};

export default Header;
