
import React, { useState } from 'react';
import { 
  FileText, 
  Presentation, 
  ClipboardCheck, 
  Users, 
  Heart, 
  Lightbulb, 
  Download,
  CheckCircle2
} from 'lucide-react';
import { Language } from '../../types';

interface LessonDesignerProps {
  lang: Language;
}

const LessonDesigner: React.FC<LessonDesignerProps> = ({ lang }) => {
  const [activeTab, setActiveTab] = useState('plan');

  const tabs = [
    { id: 'plan', label: lang === 'ar' ? 'الخطة الدراسية' : 'Lesson Plan', icon: <FileText size={18} /> },
    { id: 'ppt', label: lang === 'ar' ? 'عرض البووربوينت' : 'PPT Presentation', icon: <Presentation size={18} /> },
    { id: 'worksheet', label: lang === 'ar' ? 'ورقة عمل الذكاءات' : 'Worksheets', icon: <ClipboardCheck size={18} /> },
    { id: 'sel', label: lang === 'ar' ? 'أنشطة SEL والجندر' : 'SEL & Social Activities', icon: <Heart size={18} /> }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 bg-slate-100 p-1.5 rounded-2xl w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === tab.id ? 'bg-white text-amber-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm min-h-[500px]">
        {activeTab === 'plan' && (
          <div className="space-y-6 animate-in fade-in">
            <h3 className="text-xl font-bold text-slate-800 border-r-4 border-amber-600 pr-4">{lang === 'ar' ? 'خطة الدرس: كوارث جيولوجية' : 'Lesson Plan: Geological Disasters'}</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="font-bold text-amber-700 flex items-center gap-2"><CheckCircle2 size={16} /> {lang === 'ar' ? 'الأهداف السلوكية' : 'Objectives'}</h4>
                <ul className="text-sm text-slate-600 space-y-2 list-disc pr-5">
                  <li>{lang === 'ar' ? 'توضيح المفاهيم (الزلزال، البؤرة، الصدع).' : 'Explain concepts (earthquake, focus, fault).'}</li>
                  <li>{lang === 'ar' ? 'تفسير أسباب الحدوث.' : 'Explain causes of seismic activity.'}</li>
                  <li>{lang === 'ar' ? 'تحديد التوزيع الجغرافي.' : 'Identify geographic distribution.'}</li>
                </ul>
              </div>
              <div className="space-y-4">
                <h4 className="font-bold text-amber-700 flex items-center gap-2"><Lightbulb size={16} /> {lang === 'ar' ? 'الاستراتيجيات' : 'Strategies'}</h4>
                <ul className="text-sm text-slate-600 space-y-2 list-disc pr-5">
                  <li>{lang === 'ar' ? 'التعلم باللعب (المحاكاة).' : 'Simulation-based learning.'}</li>
                  <li>{lang === 'ar' ? 'الخرائط الذهنية.' : 'Concept mapping.'}</li>
                </ul>
              </div>
            </div>
            <div className="mt-6 p-4 bg-slate-50 rounded-2xl">
              <h4 className="font-bold text-slate-700 mb-2">{lang === 'ar' ? 'سير الحصة:' : 'Lesson Flow:'}</h4>
              <p className="text-sm text-slate-500 leading-relaxed">
                {lang === 'ar' 
                  ? 'التمهيد (5د) عبر عرض صور لآثار زلزال نابلس 1927 -> العرض (25د) باستخدام الخريطة التفاعلية -> التطبيق (10د) محاكاة ريختر -> الغلق (5د) ورقة عمل تقييمية.'
                  : 'Intro (5m) showing 1927 Nablus quake -> Map Activity (25m) -> Simulation (10m) -> Closing Assessment (5m).'}
              </p>
            </div>
          </div>
        )}

        {activeTab === 'ppt' && (
          <div className="space-y-6 animate-in fade-in">
            <h3 className="text-xl font-bold text-slate-800">{lang === 'ar' ? 'مخطط عرض البووربوينت' : 'Presentation Outline'}</h3>
            <div className="space-y-4">
              {[
                { s: "1", t: lang === 'ar' ? "العنوان" : "Title", c: lang === 'ar' ? "الزلازل: أسبابها وآثارها (فلسطين نموذجاً)" : "Earthquakes: Causes & Effects" },
                { s: "2", t: lang === 'ar' ? "تعريفات" : "Definitions", c: lang === 'ar' ? "الفرق بين البؤرة والمركز السطحي" : "Focus vs Epicenter differences" }
              ].map((slide, i) => (
                <div key={i} className="flex gap-4 p-4 hover:bg-slate-50 rounded-2xl border border-transparent hover:border-slate-200 transition-all">
                  <div className="bg-amber-600 text-white w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-bold shadow-md">{slide.s}</div>
                  <div>
                    <h5 className="font-bold text-slate-800">{slide.t}</h5>
                    <p className="text-sm text-slate-500">{slide.c}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'worksheet' && (
          <div className="space-y-6 animate-in fade-in">
            <h3 className="text-xl font-bold text-slate-800">{lang === 'ar' ? 'ورقة عمل الذكاءات' : 'Multiple Intelligences Worksheet'}</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-5 border border-slate-100 rounded-3xl bg-blue-50/50">
                <span className="text-xs font-bold text-blue-600 block mb-2">{lang === 'ar' ? 'ذكاء بصري-مكاني' : 'Visual-Spatial'}</span>
                <p className="text-sm text-slate-700 italic">{lang === 'ar' ? 'ارسم خريطة مبسطة لفلسطين.' : 'Draw a map of the rift valley.'}</p>
              </div>
              <div className="p-5 border border-slate-100 rounded-3xl bg-green-50/50">
                <span className="text-xs font-bold text-green-600 block mb-2">{lang === 'ar' ? 'ذكاء منطقي-رياضي' : 'Logical-Mathematical'}</span>
                <p className="text-sm text-slate-700 italic">{lang === 'ar' ? 'رتب أسباب الزلازل.' : 'Rank earthquake causes.'}</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'sel' && (
          <div className="space-y-8 animate-in fade-in">
            <div className="bg-red-50 p-6 rounded-3xl border border-red-100 flex gap-4">
              <div className="bg-red-600 text-white p-4 rounded-2xl h-fit shadow-lg"><Heart size={24} /></div>
              <div>
                <h4 className="font-bold text-red-900 mb-2">{lang === 'ar' ? 'نشاط SEL' : 'SEL Activity'}</h4>
                <p className="text-sm text-red-800 leading-relaxed">{lang === 'ar' ? 'ناقش مشاعر الخوف وكيفية الطمأنة.' : 'Discuss managing fear during tremors.'}</p>
              </div>
            </div>
          </div>
        )}

        <div className="mt-8 flex justify-end gap-3">
          <button className="flex items-center gap-2 text-slate-500 hover:text-slate-800 text-sm font-bold px-4 py-2">
            <Download size={16} /> {lang === 'ar' ? 'تحميل بصيغة PDF' : 'Download PDF'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LessonDesigner;
