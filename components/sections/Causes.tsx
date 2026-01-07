
import React from 'react';
import { Layers, Flame, Zap, User } from 'lucide-react';
import { Language } from '../../types';

const Causes: React.FC<{ lang: Language }> = ({ lang }) => {
  const causes = [
    {
      title: lang === 'ar' ? "حركة الصفائح التكتونية" : "Plate Tectonics",
      desc: lang === 'ar' 
        ? "تعد المسبب الأول والأخطر، حيث تتصادم الصفائح أو تنزلق إحداها تحت الأخرى، مما يؤدي لموجات زلزالية ضخمة."
        : "The primary and most dangerous cause, where tectonic plates collide or slide under each other, causing massive seismic waves.",
      icon: <Layers className="text-blue-500" size={32} />,
      color: "bg-blue-50",
      border: "border-blue-100"
    },
    {
      title: lang === 'ar' ? "الانفجارات البركانية" : "Volcanic Eruptions",
      desc: lang === 'ar' 
        ? "تحدث نتيجة صعود الموادة المنصهرة (الماغمـا) من باطن الأرض، مسببة خلخلة في طبقات الصخور."
        : "Occur as molten material (magma) rises from the Earth's interior, causing shifts in rock layers.",
      icon: <Flame className="text-orange-500" size={32} />,
      color: "bg-orange-50",
      border: "border-orange-100"
    },
    {
      title: lang === 'ar' ? "الموجات الارتدادية" : "Aftershocks",
      desc: lang === 'ar' 
        ? "تحدث بعد الزلزال الرئيسي وتكون غير منتظمة، وقد تتسبب في كوارث تدميرية إضافية."
        : "Occur after the main earthquake, often irregular and potentially causing additional destruction.",
      icon: <Zap className="text-yellow-500" size={32} />,
      color: "bg-yellow-50",
      border: "border-yellow-100"
    },
    {
      title: lang === 'ar' ? "نشاط الإنسان" : "Human Activity",
      desc: lang === 'ar' 
        ? "التدخلات البشرية الكبيرة مثل التفجيرات النووية تحت الأرض التي تحفز حدوث الهزات."
        : "Major human interventions such as underground nuclear explosions that trigger seismic vibrations.",
      icon: <User className="text-purple-500" size={32} />,
      color: "bg-purple-50",
      border: "border-purple-100"
    }
  ];

  return (
    <div className="grid md:grid-cols-2 gap-6">
      {causes.map((cause, idx) => (
        <div key={idx} className={`${cause.color} ${cause.border} border p-8 rounded-3xl transition-all duration-300 hover:scale-[1.02] shadow-sm`}>
          <div className="bg-white w-16 h-16 rounded-2xl shadow-sm flex items-center justify-center mb-6">{cause.icon}</div>
          <h4 className="text-xl font-bold mb-3 text-slate-800">{cause.title}</h4>
          <p className="text-slate-600 leading-relaxed">{cause.desc}</p>
        </div>
      ))}
    </div>
  );
};

export default Causes;
