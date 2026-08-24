"use client";
import Link from "next/link";
import { Compass, Menu, Search, X, Moon, Sun } from "lucide-react";
import PrayerTimes from "@/components/PrayerTimes";
import { useLang, Lang } from "@/context/LanguageContext";
import { useTheme } from "next-themes";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

const translations = {
  uz: {
    asosiy: "Asosiy",
    quran: "Qur'an",
    namoz: "Namoz O'qish",
    tafsir: "Tafsir",
    hadis: "Hadis",
    talim: "Ta'lim",
    ulamolar: "Ulamolar",
    ilm: "Ilm",
    mojizalar: "Mo'jizalar",
    matematika: "Matematika",
    ai: "AI Chat"
  },
  qq: {
    asosiy: "Tiykarg'i",
    quran: "Qur'an",
    namoz: "Namaz Oqıw",
    tafsir: "Tapsir",
    hadis: "Hadis",
    talim: "Bilimlendiriw",
    ulamolar: "Ulamolar",
    ilm: "Ilim",
    mojizalar: "Moyjizalar",
    matematika: "Matematika",
    ai: "AI Chat"
  },
  ru: {
    asosiy: "Главная",
    quran: "Коран",
    namoz: "Намаз",
    tafsir: "Тафсир",
    hadis: "Хадис",
    talim: "Обучение",
    ulamolar: "Ученые",
    ilm: "Наука",
    mojizalar: "Чудеса",
    matematika: "Математика",
    ai: "ИИ Чат"
  }
};

export default function Navbar() {
  const { lang, setLang } = useLang();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setMounted(true), []);

  const handleLangChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setLang(e.target.value as Lang);
  };

  const t = translations[lang] || translations.uz;

  const links = [
    { href: "/", label: t.asosiy },
    { href: "/namoz", label: t.namoz },
    { href: "/quran", label: t.quran },
    { href: "/tafsir", label: t.tafsir },
    { href: "/hadis", label: t.hadis },
    { href: "/talim", label: t.talim },
    { href: "/ulamalar", label: t.ulamolar },
    { href: "/ilim", label: t.ilm },
    { href: "/mojizalar", label: t.mojizalar },
    { href: "/matematika", label: t.matematika },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md shadow-sm transition-colors">
      <div className="max-w-[1400px] mx-auto px-4 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="font-extrabold text-lg tracking-tight flex items-center gap-2 text-zinc-900 dark:text-white shrink-0 group">
          <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center group-hover:scale-105 transition-transform">
            <Compass className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          </div>
          <span className="font-extrabold tracking-tight">QUR'AN NURI</span>
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden lg:flex flex-wrap justify-center gap-x-2.5 xl:gap-x-3.5 items-center px-2 flex-1">
          {links.map((link) => {
            const isActive = pathname === link.href || (link.href !== "/" && pathname?.startsWith(link.href));
            return (
              <Link 
                key={link.href} 
                href={link.href} 
                className={`text-[12px] xl:text-[13px] font-bold px-2.5 py-1 rounded-full transition-all whitespace-nowrap ${
                  isActive 
                    ? "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800" 
                    : "text-zinc-600 dark:text-zinc-300 hover:text-emerald-600 dark:hover:text-emerald-400"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Section */}
        <div className="flex items-center gap-2 shrink-0">
          <Link href="/search" className="p-2 text-zinc-600 dark:text-zinc-300 hover:text-emerald-600 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors hidden sm:flex items-center justify-center">
            <Search className="w-4 h-4" />
          </Link>

          {mounted && (
            <button 
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 text-zinc-600 dark:text-zinc-300 hover:text-emerald-600 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
              title="Mavzuni o'zgartirish"
            >
              {theme === "dark" ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
          )}

          <select 
            value={lang} 
            onChange={handleLangChange}
            className="bg-transparent text-xs font-bold text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 rounded-lg px-2 py-1.5 outline-none cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-900"
          >
            <option value="uz">UZ</option>
            <option value="qq">QQ</option>
            <option value="ru">RU</option>
          </select>

          <div className="hidden sm:block">
            <PrayerTimes />
          </div>

          <Link href="/ai" className="hidden sm:flex items-center gap-1.5 text-blue-600 dark:text-blue-400 font-extrabold bg-blue-50 dark:bg-blue-950/40 hover:bg-blue-100 dark:hover:bg-blue-900/50 px-3.5 py-1.5 rounded-full border border-blue-200 dark:border-blue-800 transition-colors text-xs whitespace-nowrap">
            <span>✨</span>
            <span>{t.ai}</span>
          </Link>

          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 lg:hidden text-zinc-600 dark:text-zinc-300 hover:text-emerald-600 rounded-lg"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-16 left-0 w-full bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 shadow-xl py-4 px-6 flex flex-col gap-3 max-h-[85vh] overflow-y-auto animate-in slide-in-from-top-2">
          <div className="sm:hidden mb-2">
            <PrayerTimes />
          </div>
          <Link 
            href="/search"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center gap-2 p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 text-sm font-bold text-zinc-700 dark:text-zinc-300"
          >
            <Search className="w-4 h-4 text-emerald-600" />
            <span>Qidiruv</span>
          </Link>
          {links.map((link) => (
            <Link 
              key={link.href} 
              href={link.href} 
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-sm font-bold text-zinc-700 dark:text-zinc-200 hover:text-emerald-600 p-2 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link 
            href="/ai" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-sm font-extrabold text-blue-600 dark:text-blue-400 mt-2 p-3 bg-blue-50 dark:bg-blue-950/40 rounded-xl text-center border border-blue-200 dark:border-blue-800"
          >
            ✨ {t.ai}
          </Link>
        </div>
      )}
    </header>
  );
}
