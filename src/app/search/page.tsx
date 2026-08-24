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
    (s.nameTransliterated || "").toLowerCase().includes(q) ||
    (s.nameMeaning || "").toLowerCase().includes(q) ||
    (s.nameArabic || "").includes(q)
  ).map(s => ({
    type: "quran",
    category: "Qur'on Surasi",
    title: `${s.number}. ${s.nameTransliterated} (${s.nameArabic})`,
    desc: `Ma'nosi: ${s.nameMeaning} • ${s.ayahsCount} oyat • ${s.revelationPlace === 'Meccan' ? 'Makkiy' : 'Madaniy'}`,
    link: `/quran/${s.number}`
  })) : [];

  // 2. Hadislar bo'yicha qidiruv (Xavfsiz va to'liq)
  const hadithResults = q ? hadisData.filter(h =>
    (h.text || "").toLowerCase().includes(q) ||
    (h.manba || "").toLowerCase().includes(q) ||
    (h.category || "").toLowerCase().includes(q) ||
    (h.chapter || "").toLowerCase().includes(q) ||
    (h.bookName || "").toLowerCase().includes(q)
  ).map(h => ({
    type: "hadith",
    category: h.bookName || "Sahih Hadis",
    title: h.manba,
    desc: `"${h.text}"`,
    link: `/hadis`
  })) : [];

  // 3. Ilmlar bo'yicha qidiruv
  const ilimResults = q ? ilimData.filter(i =>
    (i.title || "").toLowerCase().includes(q) ||
    (i.desc || "").toLowerCase().includes(q) ||
    (i.content || "").toLowerCase().includes(q)
  ).map(i => ({
    type: "ilim",
    category: "Islomiy Ilm",
    title: i.title,
    desc: i.desc,
    link: `/ilim`
  })) : [];

  // 4. Mo'jizalar bo'yicha qidiruv
  const mojizaResults = q ? mojizalarData.filter(m =>
    (m.title || "").toLowerCase().includes(q) ||
    (m.desc || "").toLowerCase().includes(q) ||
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
    (u.name || "").toLowerCase().includes(q) ||
    (u.bio || "").toLowerCase().includes(q) ||
    (u.region || "").toLowerCase().includes(q) ||
    (Array.isArray(u.books) && u.books.some(b => (b.title || "").toLowerCase().includes(q)))
  ).map(u => ({
    type: "ulamo",
    category: u.category || "Buyuk Alloma",
    title: u.name,
    desc: `${u.bio || ""}. Asarlari: ${Array.isArray(u.books) ? u.books.map(b => b.title).join(", ") : ""}`,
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

  const categories = [
    { id: "all", label: "Barchasi", count: allResults.length },
    { id: "quran", label: "Qur'on", count: surahResults.length },
    { id: "hadith", label: "Hadislar", count: hadithResults.length },
    { id: "ilim", label: "Ilm va Odob", count: ilimResults.length },
    { id: "mojiza", label: "Mo'jizalar", count: mojizaResults.length },
    { id: "ulamo", label: "Ulamolar", count: ulamoResults.length },
  ];

  return (
    <main className="container mx-auto px-4 py-8 max-w-4xl pb-24">
      {/* Sarlavha va Qidiruv Maydoni */}
      <div className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-zinc-50 mb-3 tracking-tight">
          Umumiy Qidiruv
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto mb-6">
          Qur'on suralari, sahih hadislar, fiqh, aqida, ilmiy mo'jizalar va allomalar merosini bir joydan izlang.
        </p>

        <div className="relative max-w-2xl mx-auto">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Kalit so'zni yozing (masalan: sabr, tahorat, niyat, Buxoriy, koinot, ona)..." 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm text-base font-medium"
          />
        </div>
      </div>

      {/* Kategoriyalar bo'yicha filter */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveFilter(cat.id)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeFilter === cat.id
                ? "bg-emerald-600 text-white shadow-md shadow-emerald-500/20 scale-105"
                : "bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            }`}
          >
            {cat.label} ({cat.count})
          </button>
        ))}
      </div>

      {/* Natijalar Ro'yxati */}
      <div className="space-y-4">
        {filteredResults.map((res, index) => (
          <Link key={index} href={res.link} className="block group">
            <div className="p-5 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 hover:border-emerald-500/50 hover:shadow-md transition-all">
              <div className="flex justify-between items-start mb-2">
                <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 uppercase tracking-wider">
                  {res.category}
                </span>
                <span className="text-zinc-400 group-hover:text-emerald-600 transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
              <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors mb-1">
                {res.title}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                {res.desc}
              </p>
            </div>
          </Link>
        ))}

        {filteredResults.length === 0 && (
          <div className="text-center py-16 bg-white dark:bg-zinc-900 rounded-3xl border border-dashed border-zinc-200 dark:border-zinc-800 p-6">
            <SearchIcon className="w-10 h-10 text-zinc-300 dark:text-zinc-700 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-zinc-700 dark:text-zinc-300 mb-1">Natija topilmadi</h3>
            <p className="text-sm text-zinc-500">"{query}" so'zi bo'yicha hech qanday ma'lumot chiqmadi. Boshqa so'z bilan izlab ko'ring.</p>
          </div>
        )}
      </div>
    </main>
  );
}
