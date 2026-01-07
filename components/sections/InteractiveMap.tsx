
import React, { useState } from 'react';
import { Target } from 'lucide-react';
import { Language } from '../../types';

interface Belt {
  id: string;
  name: { ar: string, en: string };
  location: { ar: string, en: string };
  percentage: { ar: string, en: string };
  description: { ar: string, en: string };
  color: string;
  coordinates: string;
}

const beltsData: Belt[] = [
  {
    id: 'ring-of-fire',
    name: { ar: 'حزام حلقة النار', en: 'Ring of Fire' },
    location: { ar: 'حول المحيط الهادئ', en: 'Around the Pacific Ocean' },
    percentage: { ar: '68%', en: '68%' },
    description: { 
      ar: 'يعد أنشط أحزمة الزلازل في العالم، حيث يضم غالبية البراكين والنشاط الزلزالي المستمر.',
      en: 'The most active seismic belt globally, containing the majority of the world\'s volcanoes and continuous seismic activity.'
    },
    color: '#ef4444',
    coordinates: 'M 100 200 L 150 150 L 200 250 L 180 350 L 120 300 Z'
  },
  {
    id: 'alpide',
    name: { ar: 'حزام الالتواءات الألبي', en: 'Alpide Belt' },
    location: { ar: 'من جبل طارق إلى جنوب شرق آسيا', en: 'From Gibraltar to SE Asia' },
    percentage: { ar: '15-20%', en: '15-20%' },
    description: {
      ar: 'يمر بجبال الألب، طوروس، زاغروس، والهيمالايا. منطقة تصادم قاري نشطة.',
      en: 'Passes through the Alps, Taurus, Zagros, and Himalayas. A highly active continental collision zone.'
    },
    color: '#f59e0b',
    coordinates: 'M 400 250 L 500 220 L 600 240 L 700 280' 
  },
  {
    id: 'african-asian',
    name: { ar: 'الحزام الأفريقي الآسيوي', en: 'African-Asian Rift' },
    location: { ar: 'البحر الميت، الأغوار، أريحا، طبريا', en: 'Dead Sea, Jordan Rift Valley' },
    percentage: { ar: 'نشاط إقليمي عالي', en: 'High Regional Activity' },
    description: {
      ar: 'مرتبط بالانكسار الآسيوي الأفريقي، وهو المسؤول عن النشاط الزلزالي في فلسطين.',
      en: 'Linked to the Syrian-African Rift, responsible for the seismic activity in Palestine.'
    },
    color: '#10b981',
    coordinates: 'M 450 260 L 460 320'
  },
  {
    id: 'atlantic',
    name: { ar: 'حزام وسط المحيط الأطلسي', en: 'Mid-Atlantic Ridge' },
    location: { ar: 'من شمال المحيط الأطلسي إلى جنوبه', en: 'From North to South Atlantic' },
    percentage: { ar: 'نشاط مستمر', en: 'Continuous Activity' },
    description: {
      ar: 'يمتد في قاع المحيط ناتجاً عن تباعد الصفائح التكتونية.',
      en: 'Extends along the ocean floor, resulting from the divergence of tectonic plates.'
    },
    color: '#3b82f6',
    coordinates: 'M 350 100 L 320 200 L 360 300 L 330 450'
  }
];

const InteractiveMap: React.FC<{ lang: Language }> = ({ lang }) => {
  const [selectedBelt, setSelectedBelt] = useState(beltsData[0]);

  return (
    <div className="space-y-6">
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-slate-900 rounded-3xl p-6 shadow-inner relative min-h-[400px] flex items-center justify-center overflow-hidden">
          <div className="absolute top-4 left-4 flex gap-2">
            <span className="bg-white/10 text-white/50 text-xs px-2 py-1 rounded">{lang === 'ar' ? 'خريطة تفاعلية' : 'Interactive Map'}</span>
          </div>
          
          <svg viewBox="0 0 800 500" className="w-full h-full">
            <path d="M50,150 Q200,50 350,150 T650,150" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
            <path d="M100,300 Q250,400 400,300 T700,300" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
            {beltsData.map((belt) => (
              <path key={belt.id} d={belt.coordinates} fill="none" stroke={belt.color} strokeWidth={selectedBelt.id === belt.id ? "8" : "4"} strokeLinecap="round" className="cursor-pointer transition-all duration-300 hover:stroke-[10px]" onClick={() => setSelectedBelt(belt)} filter={selectedBelt.id === belt.id ? "url(#glow)" : ""} />
            ))}
            <defs><filter id="glow"><feGaussianBlur stdDeviation="2.5" result="coloredBlur"/><feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
          </svg>
          
          <div className="absolute bottom-6 left-6 right-6 flex flex-wrap gap-4 justify-center">
            {beltsData.map((belt) => (
              <button key={belt.id} onClick={() => setSelectedBelt(belt)} className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${selectedBelt.id === belt.id ? 'bg-white text-slate-900 scale-110 shadow-lg' : 'bg-white/10 text-white'}`} style={{ borderRight: lang === 'ar' ? `4px solid ${belt.color}` : 'none', borderLeft: lang === 'en' ? `4px solid ${belt.color}` : 'none' }}>
                {belt.name[lang]}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg" style={{ backgroundColor: selectedBelt.color }}><Target size={24} /></div>
            <div>
              <h3 className="font-bold text-xl text-slate-800">{selectedBelt.name[lang]}</h3>
              <p className="text-slate-500 text-xs">{selectedBelt.location[lang]}</p>
            </div>
          </div>
          <div className="space-y-6 flex-1">
            <div className="bg-slate-50 p-4 rounded-2xl">
              <span className="text-xs text-slate-400 block mb-1">{lang === 'ar' ? 'أهمية الحزام:' : 'Importance:'}</span>
              <p className="text-slate-700 text-sm leading-relaxed">{selectedBelt.description[lang]}</p>
            </div>
            <div className="flex gap-4">
              <div className="flex-1 bg-amber-50 p-3 rounded-2xl border border-amber-100">
                <span className="text-[10px] text-amber-600 font-bold block">{lang === 'ar' ? 'النسبة/القوة' : 'Ratio/Power'}</span>
                <span className="text-lg font-black text-amber-800">{selectedBelt.percentage[lang]}</span>
              </div>
              <div className="flex-1 bg-slate-50 p-3 rounded-2xl border border-slate-100">
                <span className="text-[10px] text-slate-400 block">{lang === 'ar' ? 'مرتبط بـ' : 'Linked to'}</span>
                <span className="text-sm font-bold text-slate-700">{lang === 'ar' ? 'تكتونية الصفائح' : 'Plate Tectonics'}</span>
              </div>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-slate-100 text-[10px] text-slate-400 italic">
            {lang === 'ar' ? '* انقر على الخطوط الملونة في الخريطة للتبديل.' : '* Click colored lines on the map to switch.'}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveMap;
