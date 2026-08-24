"use client";
import { useState } from "react";
import { Calculator, Sparkles, Scale, Search, Percent, Hash, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import mojizalarData from "@/data/mojizalar.json";
import Link from "next/link";

export default function MatematikaPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const mathItems = mojizalarData.filter(item => item.category === "math");

  const filtered = mathItems.filter(item => 
    item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.desc.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.arabic.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main className="container mx-auto px-4 py-12 max-w-5xl">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="w-16 h-16 bg-rose-50 dark:bg-rose-950/40 rounded-full flex items-center justify-center mx-auto mb-4 border border-rose-200 dark:border-rose-800">
          <Calculator className="w-8 h-8 text-rose-600 dark:text-rose-400" />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-zinc-900 dark:text-zinc-50 mb-3 tracking-tight">
          Qur'on Matematikasi va Raqamlar Muvozanati
        </h1>
        <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto font-medium">
          23 yil davomida turli sharoitlarda bo'lib-bo'lib nozil bo'lgan Qur'onda so'zlarning o'zaro tengligi va aniq mutanosibligi inson omili bilan yozilmaganligining yorqin matematik isbotidir.
        </p>

        {/* Qidiruv */}
        <div className="mt-8 relative max-w-md mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="So'z yoki tushunchani qidirish (masalan: Dunyo, Kun, Dengiz)..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-rose-500 shadow-sm text-sm"
          />
        </div>
      </div>

      {/* Asosiy Statistika Kartochkalari */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-rose-100 dark:bg-rose-950/50 flex items-center justify-center text-rose-600 dark:text-rose-400 font-extrabold text-lg">
            365
          </div>
          <div>
            <h4 className="font-bold text-zinc-900 dark:text-zinc-100 text-sm">"Yavm" (Kun)</h4>
            <p className="text-xs text-zinc-500">Yil kunlari soniga teng</p>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-950/50 flex items-center justify-center text-blue-600 dark:text-blue-400 font-extrabold text-lg">
            71.1%
          </div>
          <div>
            <h4 className="font-bold text-zinc-900 dark:text-zinc-100 text-sm">Dengiz va Quruqlik</h4>
            <p className="text-xs text-zinc-500">32 ta dengiz / 13 ta quruqlik</p>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-950/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400 font-extrabold text-lg">
            115
          </div>
          <div>
            <h4 className="font-bold text-zinc-900 dark:text-zinc-100 text-sm">Dunyo va Oxirat</h4>
            <p className="text-xs text-zinc-500">Mutlaq teng nisbatda (115=115)</p>
          </div>
        </div>
      </div>

      {/* Matematik Tengliklar Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((item) => (
          <Card 
            key={item.id} 
            className="border-rose-100 dark:border-zinc-800 hover:border-rose-300 dark:hover:border-rose-700 transition-all shadow-sm bg-white dark:bg-zinc-900 overflow-hidden group"
          >
            <CardHeader className="pb-3 bg-rose-50/50 dark:bg-rose-950/20 border-b border-rose-100/60 dark:border-zinc-800">
              <div className="flex justify-between items-start gap-3">
                <CardTitle className="text-lg font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <Scale className="w-5 h-5 text-rose-500 shrink-0" />
                  {item.title}
                </CardTitle>
              </div>
              <div className="mt-2 text-xs font-bold text-rose-700 dark:text-rose-400 font-mono bg-white dark:bg-zinc-900 px-3 py-1.5 rounded-lg border border-rose-200 dark:border-rose-900 inline-block">
                {item.arabic}
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-zinc-600 dark:text-zinc-300 text-sm leading-relaxed">{item.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-zinc-500 dark:text-zinc-400 bg-white dark:bg-zinc-900 rounded-3xl border border-dashed border-zinc-200 dark:border-zinc-800">
          "{searchTerm}" bo'yicha ma'lumot topilmadi.
        </div>
      )}

      {/* Ilmiy Mo'jizalarga O'tish Blok */}
      <div className="mt-12 p-8 bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-950/30 dark:to-indigo-950/30 rounded-3xl border border-purple-200 dark:border-purple-800 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">Qur'ondagi Ilmiy Mo'jizalar bilan ham tanishing</h3>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm">Koinotning kengayishi, embrion bosqichlari, dengiz to'siqlari va barmoq izlari haqida ilmiy dalillar.</p>
        </div>
        <Link 
          href="/mojizalar"
          className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-bold px-6 py-3 rounded-full text-sm shrink-0 shadow-md transition-transform active:scale-95"
        >
          <span>Ilmiy Mo'jizalar</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </main>
  );
}
