
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Globe, Target } from 'lucide-react';

const Distribution: React.FC = () => {
  const data = [
    { name: 'حزام حلقة النار', value: 68, color: '#ea580c' },
    { name: 'أحزمة أخرى', value: 32, color: '#94a3b8' },
  ];

  const belts = [
    { name: "حزام حلقة النار", detail: "حول المحيط الهادئ، يسجل 68% من زلازل العالم." },
    { name: "حزام الالتواءات الألبي", detail: "يمتد من جبل طارق مروراً بجبال الألب والهيمالايا." },
    { name: "حزام الأخدود الأفريقي والآسيوي", detail: "يرتبط بانهدام البحر الميت وبحيرة طبريا." },
    { name: "حزام وسط المحيط الأطلسي", detail: "يمتد من الشمال إلى الجنوب في قاع المحيط." }
  ];

  return (
    <div className="space-y-8">
      <div className="grid md:grid-cols-3 gap-8">
        {/* Statistics Chart */}
        <div className="md:col-span-1 bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <h4 className="font-bold text-center mb-4">تركيز الزلازل العالمي</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <p className="text-xs text-center text-slate-400 mt-2">يعتبر حزام حلقة النار المنطقة الأكثر نشاطاً في العالم.</p>
        </div>

        {/* Belts List */}
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center gap-2 text-slate-800 font-bold text-xl mb-4">
            <Globe className="text-amber-600" />
            الأحزمة الزلزالية الرئيسية
          </div>
          <div className="grid gap-4">
            {belts.map((belt, idx) => (
              <div key={idx} className="bg-slate-50 p-5 rounded-2xl border-r-4 border-amber-500 flex items-start gap-4">
                <div className="bg-amber-100 p-2 rounded-lg text-amber-600">
                  <Target size={20} />
                </div>
                <div>
                  <h5 className="font-bold text-slate-800">{belt.name}</h5>
                  <p className="text-slate-600 text-sm mt-1">{belt.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-blue-900 text-white p-8 rounded-3xl relative overflow-hidden">
        <div className="relative z-10">
          <h4 className="text-2xl font-bold mb-4">لماذا هذه المناطق؟</h4>
          <p className="text-blue-100 leading-relaxed max-w-2xl">
            يرتبط وجود الزلازل بضعف القشرة الأرضية حيث تتواجد الفواصل والصدوع بين الصفائح التكتونية. كلما زاد الضغط على هذه الصدوع، زاد احتمال حدوث الهزات الأرضية.
          </p>
        </div>
        <div className="absolute -right-20 -bottom-20 opacity-20 transform rotate-12">
          <Globe size={300} />
        </div>
      </div>
    </div>
  );
};

export default Distribution;
