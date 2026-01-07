
import React from 'react';
import { Info, MapPin, Calendar } from 'lucide-react';
import { Language } from '../../types';

const Overview: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = {
    defBadge: lang === 'ar' ? 'تعريف علمي' : 'Scientific Definition',
    whatIs: lang === 'ar' ? 'ما هو الزلزال؟' : 'What is an Earthquake?',
    defText: lang === 'ar' 
      ? 'الزلزال هو ظاهرة طبيعية ناتجة عن اهتزاز أو سلسلة من الاهتزازات الارتجاجية المتتالية للقشرة الأرضية بفعل حركة أو انكسار في الصفائح الصخرية في باطن الأرض.'
      : 'An earthquake is a natural phenomenon caused by a series of successive vibrations of the Earth\'s crust due to the movement or fracture of tectonic plates deep underground.',
    focus: lang === 'ar' ? 'البؤرة الزلزالية' : 'Seismic Focus (Hypocenter)',
    focusSub: lang === 'ar' ? 'مركز الزلزال في باطن الأرض' : 'The origin point inside the earth',
    fault: lang === 'ar' ? 'الصدع الأرضي' : 'Geological Fault',
    faultSub: lang === 'ar' ? 'الانكسار الناتج عن الحركة' : 'Fracture resulting from plate movement',
    palTitle: lang === 'ar' ? 'فلسطين والنشاط الزلزالي' : 'Palestine & Seismic Activity',
    palText: lang === 'ar'
      ? 'تعد فلسطين جزءاً من منطقة نشطة زلزالياً بسبب وجود انكسار البحر الميت (الأخدود الأفريقي الآسيوي).'
      : 'Palestine is part of a seismically active region due to the Dead Sea Fault (Jordan Rift Valley).',
    event1927: lang === 'ar' ? 'زلزال 1927م' : '1927 Earthquake',
    event1927Sub: lang === 'ar' ? 'آخر زلزال مدمر شهدته فلسطين، أثر بشكل كبير على مدينة نابلس.' : 'The last major earthquake in Palestine, significantly impacting the city of Nablus.',
    cycleTitle: lang === 'ar' ? 'الزمن الدوري لزلزال البحر الميت' : 'Return Period of Dead Sea Fault',
    cycleVal: lang === 'ar' ? '80 - 100' : '80 - 100',
    cycleUnit: lang === 'ar' ? 'عام تقريباً' : 'Approx. Years',
    cycleNote: lang === 'ar' ? 'مما يعني أن المنطقة مرشحة لنشاط زلزالي قادم بناءً على الاحصائيات التاريخية.' : 'Which means the region is candidates for future activity based on historical statistics.'
  };

  return (
    <div className="space-y-8">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col md:flex-row gap-8 items-center">
        <div className="flex-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-sm font-bold mb-4">
            <Info size={16} />
            {t.defBadge}
          </div>
          <h3 className="text-2xl font-bold mb-4 text-slate-800">{t.whatIs}</h3>
          <p className="text-slate-600 leading-relaxed text-lg">{t.defText}</p>
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="bg-slate-50 p-4 rounded-2xl">
              <span className="block text-amber-600 font-bold text-lg">{t.focus}</span>
              <span className="text-slate-500 text-sm">{t.focusSub}</span>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl">
              <span className="block text-amber-600 font-bold text-lg">{t.fault}</span>
              <span className="text-slate-500 text-sm">{t.faultSub}</span>
            </div>
          </div>
        </div>
        <div className="w-full md:w-1/3 h-48 bg-slate-200 rounded-3xl overflow-hidden relative">
          <img src="https://picsum.photos/seed/geology1/600/400" alt="Diagram" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
        </div>
      </div>

      <div className="bg-amber-50 p-8 rounded-3xl border border-amber-100">
        <div className="flex items-center gap-3 mb-6">
          <MapPin className="text-amber-600" size={32} />
          <h3 className="text-2xl font-bold text-amber-900">{t.palTitle}</h3>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <p className="text-amber-800 leading-relaxed text-lg">{t.palText}</p>
            <div className="bg-white/80 p-4 rounded-2xl shadow-sm">
              <div className="flex items-center gap-2 text-amber-700 font-bold mb-1"><Calendar size={18} />{t.event1927}</div>
              <p className="text-slate-600">{t.event1927Sub}</p>
            </div>
          </div>
          <div className="bg-amber-600 text-white p-6 rounded-3xl flex flex-col justify-center">
            <span className="text-amber-200 text-sm uppercase font-bold">{t.cycleTitle}</span>
            <span className="text-5xl font-black my-2">{t.cycleVal}</span>
            <span className="text-xl">{t.cycleUnit}</span>
            <p className="mt-4 text-amber-100 text-sm italic">{t.cycleNote}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overview;
