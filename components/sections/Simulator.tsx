
import React, { useState } from 'react';
import { Play, RotateCcw, ShieldCheck, AlertCircle } from 'lucide-react';
import { Language } from '../../types';

const Simulator: React.FC<{ lang: Language }> = ({ lang }) => {
  const [magnitude, setMagnitude] = useState(1);
  const [isShaking, setIsShaking] = useState(false);

  const getMagnitudeInfo = (m: number) => {
    if (m < 3) return { 
      label: lang === 'ar' ? "ضعيف جداً" : "Very Weak", 
      desc: lang === 'ar' ? "لا يشعر به إلا قليل من الناس." : "Felt by very few people.", 
      color: "bg-green-500", 
      effect: lang === 'ar' ? "لا يوجد أضرار" : "No Damage" 
    };
    if (m < 5) return { 
      label: lang === 'ar' ? "متوسط" : "Moderate", 
      desc: lang === 'ar' ? "يشعر به الجميع، كسر النوافذ، سقوط الأشياء." : "Felt by everyone, window breakage, objects fall.", 
      color: "bg-yellow-500", 
      effect: lang === 'ar' ? "أضرار طفيفة" : "Minor Damage" 
    };
    if (m < 7) return { 
      label: lang === 'ar' ? "قوي" : "Strong", 
      desc: lang === 'ar' ? "أضرار كبيرة في المباني الضعيفة، تشقق الأرض." : "Major damage to weak structures, ground cracks.", 
      color: "bg-orange-600", 
      effect: lang === 'ar' ? "أضرار هيكلية" : "Structural Damage" 
    };
    return { 
      label: lang === 'ar' ? "مدمر" : "Destructive", 
      desc: lang === 'ar' ? "انهيار كامل للمباني، كوارث واسعة النطاق." : "Complete collapse of buildings, widespread disaster.", 
      color: "bg-red-600", 
      effect: lang === 'ar' ? "تدمير شامل" : "Total Destruction" 
    };
  };

  const info = getMagnitudeInfo(magnitude);
  const startSimulation = () => {
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="bg-slate-200 h-80 rounded-3xl relative overflow-hidden flex flex-col items-center justify-end p-8 border-4 border-white shadow-xl">
          <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
          <div className={`transition-transform duration-75 flex gap-4 ${isShaking ? 'animate-bounce' : ''}`} style={{ 
            animationDuration: isShaking ? `${0.2 - (magnitude * 0.015)}s` : '0s',
            transform: isShaking ? `translateX(${(Math.random() - 0.5) * magnitude * 5}px)` : 'none'
          }}>
            <div className={`w-16 h-20 bg-amber-600 rounded-t-lg relative ${magnitude > 7 && isShaking ? 'rotate-12 translate-y-4' : ''}`}>
               <div className="absolute top-2 left-2 w-4 h-4 bg-amber-200"></div>
               <div className="absolute top-2 right-2 w-4 h-4 bg-amber-200"></div>
            </div>
            <div className={`w-20 h-32 bg-slate-700 rounded-t-lg relative ${magnitude > 5 && isShaking ? '-rotate-6 translate-x-2' : ''}`}>
               <div className="absolute top-4 left-4 w-4 h-4 bg-blue-200"></div>
               <div className="absolute top-10 left-4 w-4 h-4 bg-blue-200"></div>
            </div>
            <div className={`w-12 h-16 bg-red-800 rounded-t-lg relative ${magnitude > 8 && isShaking ? 'scale-y-50 translate-y-8 opacity-50' : ''}`}></div>
          </div>
          <div className="w-full h-4 bg-slate-800 rounded-full mt-2"></div>
          <p className="mt-4 text-xs font-bold text-slate-500 uppercase tracking-widest">{lang === 'ar' ? 'ساحة الاختبار الافتراضية' : 'Virtual Test Zone'}</p>
          {isShaking && (
            <div className="absolute inset-0 flex items-center justify-center bg-red-600/20 backdrop-blur-[1px]">
               <div className="bg-white px-4 py-2 rounded-full shadow-2xl animate-pulse font-black text-red-600">
                 {lang === 'ar' ? 'جاري المحاكاة...' : 'Simulating...'}
               </div>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <h4 className="font-bold text-slate-800 mb-6 flex justify-between items-center">
              {lang === 'ar' ? 'مقياس ريختر' : 'Richter Scale'}
              <span className={`px-3 py-1 rounded-full text-white text-xs ${info.color}`}>{info.label}</span>
            </h4>
            <input type="range" min="1" max="10" step="0.1" value={magnitude} onChange={(e) => setMagnitude(parseFloat(e.target.value))} className="w-full h-3 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-amber-600 mb-4" />
            <div className="flex justify-between text-[10px] text-slate-400 font-bold px-1"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span><span>10</span></div>
            <div className="mt-8 p-4 bg-slate-50 rounded-2xl border border-slate-100">
               <div className="flex items-center gap-2 text-amber-600 font-bold mb-1"><AlertCircle size={16} /><span>{lang === 'ar' ? 'التأثير المتوقع:' : 'Expected Impact:'}</span></div>
               <p className="text-slate-600 text-sm">{info.desc}</p>
               <div className="mt-3 flex items-center gap-2"><span className="text-[10px] font-bold text-slate-400">{lang === 'ar' ? 'حالة المباني:' : 'Building Status:'}</span><span className="text-xs font-bold text-red-600">{info.effect}</span></div>
            </div>
          </div>
          <button onClick={startSimulation} disabled={isShaking} className="w-full bg-amber-600 hover:bg-amber-700 disabled:bg-slate-300 text-white font-bold py-4 rounded-2xl shadow-lg flex items-center justify-center gap-3 transition-all active:scale-95">
            {isShaking ? <RotateCcw className="animate-spin" /> : <Play />}
            {lang === 'ar' ? `تشغيل المحاكاة (ريختر ${magnitude})` : `Run Simulation (Richter ${magnitude})`}
          </button>
        </div>
      </div>

      <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100 flex items-start gap-4">
        <ShieldCheck className="text-blue-600 shrink-0" size={24} />
        <div>
          <h5 className="font-bold text-blue-900">{lang === 'ar' ? 'تذكير تربوي:' : 'Educational Reminder:'}</h5>
          <p className="text-blue-800 text-sm leading-relaxed">
            {lang === 'ar' 
              ? 'مقياس ريختر هو مقياس لوغاريتمي، مما يعني أن درجة 5 أقوى بـ 10 أضعاف من درجة 4 في سعة الموجات، وبحوالي 32 ضعفاً في الطاقة المنبعثة!'
              : 'The Richter Scale is logarithmic, meaning a magnitude 5 is 10 times stronger in amplitude than a magnitude 4, and about 32 times more energy is released!'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Simulator;
