
import React from 'react';
import { Waves, Building2, FlameKindling } from 'lucide-react';
import { Language } from '../../types';

interface ImpactProps {
  lang: Language;
}

const Impact: React.FC<ImpactProps> = ({ lang }) => {
  const t = {
    title: lang === 'ar' ? 'الآثار الناجمة عن الزلازل' : 'Earthquake Impacts',
    subtitle: lang === 'ar' ? 'كوارث تتجاوز مجرد اهتزاز الأرض' : 'Disasters beyond simple ground shaking',
    infraTitle: lang === 'ar' ? 'تدمير البنية التحتية' : 'Infrastructure Destruction',
    infraDesc: lang === 'ar' ? 'تدمير المنشآت العمرانية، طرق المواصلات، انهيار الخزانات والسدود.' : 'Destruction of urban facilities, transportation routes, and collapse of dams.',
    fireTitle: lang === 'ar' ? 'الحرائق الثانوية' : 'Secondary Fires',
    fireDesc: lang === 'ar' ? 'حدوث حرائق عند تحطم خطوط الغاز وانقطاع الأسلاك الكهربائية.' : 'Outbreaks of fire due to gas line breaks and power line failures.',
    tsunamiTitle: lang === 'ar' ? 'أمواج التسونامي' : 'Tsunami Waves',
    tsunamiBody: lang === 'ar' 
      ? 'هي أمواج مائية ضخمة يزيد ارتفاعها عن 30 متراً، تحدث عندما يكون مركز الزلزال في قاع المحيطات، فتتجه الأمواج نحو الساحل محدثة دماراً هائلاً.'
      : 'Massive water waves exceeding 30 meters in height, occurring when the earthquake epicenter is on the ocean floor, sending waves towards the coast causing massive destruction.',
    tsunamiExampleLabel: lang === 'ar' ? 'مثال تاريخي' : 'Historical Example',
    tsunamiExampleTitle: lang === 'ar' ? 'تسونامي المحيط الهندي 2004' : '2004 Indian Ocean Tsunami',
    tsunamiExampleDesc: lang === 'ar' ? 'أسفر عن مقتل 300 ألف شخص، وكان النصيب الأكبر من الضحايا في أندونيسيا.' : 'Resulted in 300,000 deaths, with the majority of victims in Indonesia.'
  };

  return (
    <div className="space-y-8">
      {/* Visual Header */}
      <div className="relative h-64 rounded-3xl overflow-hidden shadow-lg">
        <img 
          src="https://picsum.photos/seed/tsunami/1200/400" 
          alt="Earthquake Impact" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-8">
          <h3 className="text-white text-3xl font-bold">{t.title}</h3>
          <p className="text-slate-200 mt-2">{t.subtitle}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 flex gap-4">
          <div className="bg-red-100 p-4 rounded-2xl text-red-600 h-fit">
            <Building2 size={24} />
          </div>
          <div>
            <h5 className="font-bold text-lg mb-2">{t.infraTitle}</h5>
            <p className="text-slate-600 text-sm leading-relaxed">{t.infraDesc}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 flex gap-4">
          <div className="bg-orange-100 p-4 rounded-2xl text-orange-600 h-fit">
            <FlameKindling size={24} />
          </div>
          <div>
            <h5 className="font-bold text-lg mb-2">{t.fireTitle}</h5>
            <p className="text-slate-600 text-sm leading-relaxed">{t.fireDesc}</p>
          </div>
        </div>
      </div>

      {/* Tsunami Spotlight */}
      <div className="bg-blue-50 p-8 rounded-3xl border border-blue-100">
        <div className="flex items-center gap-3 mb-6">
          <Waves className="text-blue-600" size={32} />
          <h3 className="text-2xl font-bold text-blue-900">{t.tsunamiTitle}</h3>
        </div>
        <p className="text-blue-800 leading-relaxed mb-6 text-lg">
          {t.tsunamiBody}
        </p>
        <div className="bg-white p-6 rounded-2xl border border-blue-200 shadow-sm">
          <span className="text-sm text-blue-500 font-bold block mb-1">{t.tsunamiExampleLabel}</span>
          <h4 className="font-bold text-xl text-slate-800">{t.tsunamiExampleTitle}</h4>
          <p className="text-slate-600 mt-2">{t.tsunamiExampleDesc}</p>
        </div>
      </div>
    </div>
  );
};

export default Impact;
