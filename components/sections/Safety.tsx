
import React from 'react';
import { ShieldCheck, HardHat, Radio, Activity } from 'lucide-react';
import { Language } from '../../types';

interface SafetyProps {
  lang: Language;
}

const Safety: React.FC<SafetyProps> = ({ lang }) => {
  const measures = [
    { title: lang === 'ar' ? "الرصد المستمر" : "Monitoring", desc: lang === 'ar' ? "استخدام أجهزة السيزموغراف لرصد الهزات الأرضية." : "Using seismographs for earthquake monitoring.", icon: <Activity className="text-amber-600" /> },
    { title: lang === 'ar' ? "التأسيس الهندسي" : "Engineering", desc: lang === 'ar' ? "بناء منشآت مقاومة للزلازل وتجنب المناطق الرخوة." : "Constructing earthquake-resistant buildings.", icon: <HardHat className="text-amber-600" /> },
    { title: lang === 'ar' ? "الصيانة المستمرة" : "Maintenance", desc: lang === 'ar' ? "ترميم وتدعيم المباني القديمة والمنشآت التاريخية." : "Reinforcing old and historical structures.", icon: <ShieldCheck className="text-amber-600" /> },
    { title: lang === 'ar' ? "نشرات التوعية" : "Awareness", desc: lang === 'ar' ? "الاطلاع على تعليمات السلامة وكيفية التصرف أثناء الهزة." : "Reviewing safety protocols for seismic events.", icon: <Radio className="text-amber-600" /> }
  ];

  return (
    <div className="space-y-8">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-slate-900 text-white p-8 rounded-3xl">
          <h4 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Activity className="text-amber-500" />
            {lang === 'ar' ? 'كيف نقيس الزلازل؟' : 'How do we measure earthquakes?'}
          </h4>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="text-3xl font-black text-amber-500">01</div>
              <div>
                <h5 className="font-bold text-lg">{lang === 'ar' ? 'جهاز السيزموغراف' : 'Seismograph'}</h5>
                <p className="text-slate-400 text-sm">{lang === 'ar' ? 'الجهاز المستخدم لرصد وتسجيل الهزات الأرضية.' : 'The primary device for detecting seismic waves.'}</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-3xl font-black text-amber-500">02</div>
              <div>
                <h5 className="font-bold text-lg">{lang === 'ar' ? 'مقياس ريختر' : 'Richter Scale'}</h5>
                <p className="text-slate-400 text-sm">{lang === 'ar' ? 'المقياس المستخدم لتقدير قوة الزلزال.' : 'The logarithmic scale for earthquake magnitude.'}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {measures.map((m, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
              <div className="p-3 bg-amber-50 rounded-xl">
                {m.icon}
              </div>
              <div>
                <h5 className="font-bold text-slate-800">{m.title}</h5>
                <p className="text-slate-500 text-sm">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-amber-600 p-8 rounded-3xl text-white text-center">
        <h4 className="text-2xl font-bold mb-4">{lang === 'ar' ? 'السلامة العامة مسؤولية الجميع' : 'Public Safety is Shared Responsibility'}</h4>
        <p className="text-amber-100 max-w-2xl mx-auto">
          {lang === 'ar' 
            ? 'الزلازل تحدث فجأة، والوعي بكيفية التصرف هو العامل الأهم لتقليل الإصابات.'
            : 'Earthquakes occur without warning; knowing how to react is critical for safety.'}
        </p>
      </div>
    </div>
  );
};

export default Safety;
