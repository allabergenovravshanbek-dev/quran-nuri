"use client";
import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { Search, BookOpen, Sparkles } from "lucide-react";
import surahsData from "@/data/surahs.json";

export default function QuranIndex() {
  const [search, setSearch] = useState("");

  const filteredSurahs = surahsData.filter((s) => 
    s.nameTransliterated.toLowerCase().includes(search.toLowerCase()) ||
    s.nameMeaning.toLowerCase().includes(search.toLowerCase()) ||
    s.nameArabic.includes(search) ||
    String(s.number).includes(search)
  );

  return (
    <main className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="mb-10 text-center">
        <div className="w-16 h-16 bg-emerald-50 dark:bg-emerald-950/40 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-200 dark:border-emerald-800">
          <BookOpen className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-zinc-900 dark:text-zinc-50 mb-3 tracking-tight">Qur'oni Karim</h1>
        <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto font-medium">
          114 ta sura, Shayx Muhammad Sodiq Muhammad Yusuf tarjimalari va audio tilovatlar to'plami.
        </p>

        {/* Suralarni qidirish maydoni */}
        <div className="mt-8 relative max-w-md mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Sura nomi, ma'nosi yoki raqami (masalan: Yosin, 36)..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm text-sm"
          />
        </div>
      </div>
      
      {/* Suralar ro'yxati Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredSurahs.map((s) => (
          <Link href={`/quran/${s.number}`} key={s.number}>
            <Card className="hover:border-emerald-400 dark:hover:border-emerald-500 hover:shadow-lg transition-all cursor-pointer h-full border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 group">
              <CardHeader className="flex flex-row justify-between items-start pb-2 gap-4">
                <div className="w-10 h-10 shrink-0 bg-emerald-50 dark:bg-emerald-950/40 group-hover:bg-emerald-600 group-hover:text-white rounded-xl flex items-center justify-center font-extrabold text-sm text-emerald-700 dark:text-emerald-400 transition-colors">
                  {s.number}
                </div>
                <div className="text-2xl font-arabic text-zinc-800 dark:text-zinc-200 text-right leading-none">
                  {s.nameArabic}
                </div>
              </CardHeader>
              <CardContent className="pt-2">
                <CardTitle className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-1 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  {s.nameTransliterated}
                </CardTitle>
                <div className="flex justify-between items-center text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                  <span className="truncate mr-2">{s.nameMeaning}</span>
                  <span className="shrink-0 bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded text-[11px]">
                    {s.ayahsCount} oyat • {s.revelationPlace === 'Meccan' ? 'Makkiy' : 'Madaniy'}
                  </span>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {filteredSurahs.length === 0 && (
        <div className="text-center py-16 text-zinc-500 dark:text-zinc-400 bg-white dark:bg-zinc-900 rounded-3xl border border-dashed border-zinc-200 dark:border-zinc-800">
          "{search}" bo'yicha hech qanday sura topilmadi.
        </div>
      )}
    </main>
  );
}
