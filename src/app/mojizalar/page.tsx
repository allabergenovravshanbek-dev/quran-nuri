"use client";

import { useState } from "react";
import { Sparkles, Atom, Calculator, Search, BookOpen, Layers } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import mojizalarData from "@/data/mojizalar.json";
import { Button } from "@/components/ui/button";

export default function MojizalarPage() {
  const [activeTab, setActiveTab] = useState<'all' | 'science' | 'math'>('all');
  const [searchTerm, setSearchTerm] = useState("");

  const filteredData = mojizalarData.filter((item: any) => {
    const matchesTab = activeTab === 'all' || item.category === activeTab;
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.desc.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (item.surah && item.surah.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesTab && matchesSearch;
  });

  return (
    <main className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="text-center mb-10">
        <div className="w-16 h-16 bg-purple-50 dark:bg-purple-950/40 rounded-full flex items-center justify-center mx-auto mb-4 border border-purple-200 dark:border-purple-800">
          <Sparkles className="w-8 h-8 text-purple-600 dark:text-purple-400" />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-zinc-900 dark:text-zinc-50 mb-3 tracking-tight">
          Qur'oni Karim Mo'jizalari
        </h1>
        <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto font-medium">
          Qur'oni Karim 1400 yil oldin nozil bo'lgan bo'lsa-da, bugungi kunning eng so'nggi ilmiy kashfiyotlari va matematik aniqliklarini o'zida mujassam etgan.
        </p>

        {/* Qidiruv */}
        <div className="mt-8 relative max-w-md mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Mo'jiza yoki mavzuni qidirish (masalan: Temir, Dengiz, Koinot)..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-sm text-sm"
          />
        </div>
      </div>

      {/* Tablar */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        <Button 
          variant={activeTab === 'all' ? 'default' : 'outline'}
          className={activeTab === 'all' ? 'bg-purple-600 hover:bg-purple-700 text-white rounded-full font-bold px-6' : 'rounded-full text-zinc-600 dark:text-zinc-300'}
          onClick={() => setActiveTab('all')}
          size="lg"
        >
          <Layers className="w-4 h-4 mr-2" /> Barchasi ({mojizalarData.length})
        </Button>
        <Button 
          variant={activeTab === 'science' ? 'default' : 'outline'}
          className={activeTab === 'science' ? 'bg-emerald-600 hover:bg-emerald-700 text-white rounded-full font-bold px-6' : 'rounded-full text-zinc-600 dark:text-zinc-300'}
          onClick={() => setActiveTab('science')}
          size="lg"
        >
          <Atom className="w-4 h-4 mr-2" /> Ilmiy Mo'jizalar (15)
        </Button>
        <Button 
          variant={activeTab === 'math' ? 'default' : 'outline'}
          className={activeTab === 'math' ? 'bg-rose-600 hover:bg-rose-700 text-white rounded-full font-bold px-6' : 'rounded-full text-zinc-600 dark:text-zinc-300'}
          onClick={() => setActiveTab('math')}
          size="lg"
        >
          <Calculator className="w-4 h-4 mr-2" /> Matematik Mo'jizalar (9)
        </Button>
      </div>

      {/* Mo'jizalar Ro'yxati */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredData.map((item: any) => {
          const isSci = item.category === 'science';
          return (
            <Card 
              key={item.id} 
              className={
                isSci 
                ? "border-emerald-100 hover:border-emerald-300 dark:border-zinc-800 dark:hover:border-emerald-700 transition-all shadow-sm hover:shadow-md bg-white dark:bg-zinc-900 overflow-hidden" 
                : "border-rose-100 hover:border-rose-300 dark:border-zinc-800 dark:hover:border-rose-700 transition-all shadow-sm hover:shadow-md bg-white dark:bg-zinc-900 overflow-hidden"
              }
            >
              <CardHeader className={isSci ? "pb-3 bg-emerald-50/50 dark:bg-emerald-950/20 border-b border-emerald-100/50 dark:border-zinc-800" : "pb-3 bg-rose-50/50 dark:bg-rose-950/20 border-b border-rose-100/50 dark:border-zinc-800"}>
                <div className="flex justify-between items-start gap-2 mb-1">
                  <span className={`text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-md ${
                    isSci 
                      ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300' 
                      : 'bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-300'
                  }`}>
                    {isSci ? 'Ilmiy Mo\'jiza' : 'Matematik Muvozanat'}
                  </span>
                  {item.surah && (
                    <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                      {item.surah}
                    </span>
                  )}
                </div>
                <CardTitle className="text-lg font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2 mt-1">
                  {isSci ? (
                    <Atom className="w-5 h-5 text-emerald-500 shrink-0" />
                  ) : (
                    <Calculator className="w-5 h-5 text-rose-500 shrink-0" />
                  )}
                  {item.title}
                </CardTitle>
                {item.arabic && (
                  <div className="mt-2 text-right">
                    <span className="font-arabic text-xl text-emerald-800 dark:text-emerald-400 leading-relaxed block" dir="rtl">
                      {item.arabic}
                    </span>
                  </div>
                )}
              </CardHeader>
              <CardContent className="pt-4">
                <p className="text-zinc-600 dark:text-zinc-300 text-sm leading-relaxed">{item.desc}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredData.length === 0 && (
        <div className="text-center py-16 text-zinc-500 dark:text-zinc-400 bg-white dark:bg-zinc-900 rounded-3xl border border-dashed border-zinc-200 dark:border-zinc-800">
          "{searchTerm}" bo'yicha hech qanday mo'jiza topilmadi.
        </div>
      )}
    </main>
  );
}
