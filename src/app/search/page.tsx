"use client";
import { useState } from "react";
import { Book, BookText, Search as SearchIcon, GraduationCap, Sparkles, UserRound, ArrowRight, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import surahsData from "@/data/surahs.json";
import hadisData from "@/data/hadislar.json";
import mojizalarData from "@/data/mojizalar.json";
import ilimData from "@/data/ilim.json";
import ulamalarData from "@/data/ulamalar.json";

export default function SearchPage() {
  const [query, setQuery] = useState("sabr");
  const [activeFilter, setActiveFilter] = useState("all");

  const q = query.trim().toLowerCase();

  // 1. Suralar bo'yicha qidiruv
  const surahResults = q ? surahsData.filter(s => 
    s.nameTransliterated.toLowerCase().includes(q) ||
    s.nameMeaning.toLowerCase().includes(q) ||
    s.nameArabic.includes(q)
  ).map(s => ({
    type: "quran",
    category: "Qur'on Surasi",
    title: `${s.number}. ${s.nameTransliterated} (${s.nameArabic})`,
    desc: `Ma'nosi: ${s.nameMeaning} • ${s.ayahsCount} oyat • ${s.revelationPlace === 'Meccan' ? 'Makkiy' : 'Madaniy'}`,
    link: `/quran/${s.number}`
  })) : [];

  // 2. Hadislar bo'yicha qidiruv
  const hadithResults = q ? hadisData.filter(h =>
    h.text.toLowerCase().includes(q) ||
    h.manba.toLowerCase().includes(q) ||
    h.category.toLowerCase().includes(q)
  ).map(h => ({
    type: "hadith",
    category: "Sahih Hadis",
    title: h.manba,
    desc: `"${h.text}"`,
    link: `/hadis`
  })) : [];

  // 3. Ilmlar bo'yicha qidiruv
  const ilimResults = q ? ilimData.filter(i =>
    i.title.toLowerCase().includes(q) ||
    i.desc.toLowerCase().includes(q) ||
    i.content.toLowerCase().includes(q)
  ).map(i => ({
    type: "ilim",
    category: "Islomiy Ilm",
    title: i.title,
    desc: i.desc,
    link: `/ilim`
  })) : [];

  // 4. Mo'jizalar bo'yicha qidiruv
  const mojizaResults = q ? mojizalarData.filter(m =>
    m.title.toLowerCase().includes(q) ||
    m.desc.toLowerCase().includes(q) ||
    (m.surah && m.surah.toLowerCase().includes(q))
  ).map(m => ({
    type: "mojiza",
    category: m.category === 'science' ? "Ilmiy Mo'jiza" : "Matematik Muvozanat",
    title: m.title,
    desc: m.desc,
    link: m.category === 'science' ? `/mojizalar` : `/matematika`
  })) : [];

  // 5. Ulamolar bo'yicha qidiruv
  const ulamoResults = q ? ulamalarData.filter(u =>
    u.name.toLowerCase().includes(q) ||
    u.bio.toLowerCase().includes(q) ||
    u.region.toLowerCase().includes(q) ||
    u.books.some(b => b.title.toLowerCase().includes(q))
  ).map(u => ({
    type: "ulamo",
    category: "Ulamo / Alloma",
    title: u.name,
    desc: u.bio,
    link: `/ulamalar/${u.id}`
  })) : [];

  const allResults = [
    ...surahResults,
    ...hadithResults,
    ...ilimResults,
    ...mojizaResults,
    ...ulamoResults
  ];

  const filteredResults = activeFilter === "all" 
    ? allResults 
    : allResults.filter(r => r.type === activeFilter);

  return (
    <main className="container mx-auto px-4 py-12 max-w-4xl">
      {/* Qidiruv Qutisi */}
      <div className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-zinc-50 mb-6 tracking-tight">
          Universal Qidiruv Tizimi
        </h1>
        <div className="relative max-w-2xl mx-auto">
          <SearchIcon className="absolute left-5 top-1/2 -translate-y-1/2 text-emerald-600 dark:text-emerald-400 w-6 h-6" />
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Oyat, sura, hadis, alloma yoki mavzu yozing (masalan: niyat, sabr, Buxoriy)..." 
            className="w-full pl-14 pr-12 py-4 rounded-full border-2 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 focus:border-emerald-500 focus:ring-0 text-base sm:text-lg shadow-sm outline-none transition-colors"
          />
        </div>
        
        {/* Filtrlar */}
        <div className="flex flex-wrap justify-center gap-2 mt-6">
          <button 
            onClick={() => setActiveFilter("all")} 
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
              activeFilter === "all" ? "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 shadow-sm" : "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50"
            }`}
          >
            Hammasi ({allResults.length})
          </button>
          <button 
            onClick={() => setActiveFilter("quran")} 
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
              activeFilter === "quran" ? "bg-emerald-600 text-white shadow-sm" : "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50"
            }`}
          >
            Qur'on ({surahResults.length})
          </button>
          <button 
            onClick={() => setActiveFilter("hadith")} 
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
              activeFilter === "hadith" ? "bg-amber-600 text-white shadow-sm" : "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50"
            }`}
          >
            Hadislar ({hadithResults.length})
          </button>
          <button 
            onClick={() => setActiveFilter("ilim")} 
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
              activeFilter === "ilim" ? "bg-purple-600 text-white shadow-sm" : "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50"
            }`}
          >
            Ilmlar ({ilimResults.length})
          </button>
          <button 
            onClick={() => setActiveFilter("ulamo")} 
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
              activeFilter === "ulamo" ? "bg-teal-600 text-white shadow-sm" : "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50"
            }`}
          >
            Ulamolar ({ulamoResults.length})
          </button>
          <button 
            onClick={() => setActiveFilter("mojiza")} 
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
              activeFilter === "mojiza" ? "bg-rose-600 text-white shadow-sm" : "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50"
            }`}
          >
            Mo'jizalar ({mojizaResults.length})
          </button>
        </div>
      </div>

      {/* Qidiruv Natijalari */}
      <div className="space-y-4">
        {q && (
          <p className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2 ml-1">
            "{query}" bo'yicha {filteredResults.length} ta natija topildi:
          </p>
        )}

        {filteredResults.map((res, idx) => (
          <Link href={res.link} key={idx} className="block group">
            <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 hover:border-emerald-400 dark:hover:border-emerald-600 hover:shadow-md transition-all">
              <div className="flex justify-between items-start gap-3 mb-2">
                <span className={`text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-md ${
                  res.type === 'quran' ? 'bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300' :
                  res.type === 'hadith' ? 'bg-amber-100 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300' :
                  res.type === 'ulamo' ? 'bg-teal-100 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300' :
                  res.type === 'mojiza' ? 'bg-rose-100 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300' :
                  'bg-purple-100 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300'
                }`}>
                  {res.category}
                </span>
                <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all" />
              </div>
              <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-1.5 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                {res.title}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-2">
                {res.desc}
              </p>
            </div>
          </Link>
        ))}

        {filteredResults.length === 0 && (
          <div className="text-center py-16 text-zinc-500 dark:text-zinc-400 bg-white dark:bg-zinc-900 rounded-3xl border border-dashed border-zinc-200 dark:border-zinc-800">
            Hech qanday natija topilmadi. Boshqa so'z bilan qidirib ko'ring.
          </div>
        )}
      </div>
    </main>
  );
}
