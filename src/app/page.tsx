"use client";
import Link from "next/link";
import { BookOpen, Search, Sparkles, BookText, GraduationCap, Library, Compass, Calculator, UserRound, ArrowRight } from "lucide-react";
import { useLang } from "@/context/LanguageContext";

const translations = {
  uz: {
    title: "Qur'on Nuri",
    subtitle: "Qur'oni Karim, Tafsir, Hadis va zamonaviy ilm-fanni jamlagan yagona islomiy ekotizim",
    quran: "Suralar va Oyatlar",
    quranDesc: "114 ta sura, audio tilovat va Tafsiri Hilol",
    namoz: "Men ham namoz o'qiyman",
    namozDesc: "5 vaqt namoz rakatlari jadvali va barcha duolar",
    tafsir: "Tafsir va Tarjimalar",
    tafsirDesc: "Tafsiri Hilol, Jalolayn va Ibn Kasir asarlari",
    hadis: "Kutubi Sitta Hadislari",
    hadisDesc: "Sahihi Buxoriy va sahih hadislar to'plami",
    talim: "Qur'on Ta'limi va Tajvid",
    talimDesc: "Arab alifbosi (28 harf) va tajvid qoidalari",
    ulamolar: "Ulamolar Kutubxonasi",
    ulamolarDesc: "Imom Buxoriy, Termiziy va allomalar asarlari",
    mojizalar: "Qur'on Mo'jizalari",
    mojizalarDesc: "Tasdiqlangan ilmiy faktlar va kashfiyotlar",
    matematika: "Qur'on Matematikasi",
    matematikaDesc: "Hayratlanarli so'zlar muvozanati va tengliklar"
  },
  qq: {
    title: "Qur'an Nuri",
    subtitle: "Qur'an, Tapsir, Hadis hám zamanagóy ilim-pándi birlestirgen islomiy ekotizim",
    quran: "Súreler hám Ayatlar",
    quranDesc: "114 súre, audio tıńlaw hám tapsirler",
    namoz: "Men de namaz oqıyman",
    namozDesc: "5 waqıt namaz kestesi hám barlıq duwalar",
    tafsir: "Tapsir hám Awdarmalar",
    tafsirDesc: "Qaraqalpaqsha tapsir hám ulamalar miynetleri",
    hadis: "Hádister Toplamı",
    hadisDesc: "Kutubi Sitta hám isenimli hádister",
    talim: "Bilimlendiriw hám Tajvid",
    talimDesc: "Arab alifbası hám durıs oqıw qaǵıydaları",
    ulamolar: "Ulamolar Kitapxanası",
    ulamolarDesc: "Ulamolardıń ómirbayanı hám elektron kitapları",
    mojizalar: "Qur'an Mójizaları",
    mojizalarDesc: "Ilimiy dáliller hám tabıslar",
    matematika: "Qur'an Matematikası",
    matematikaDesc: "Sanlı teńlikler hám muwazanatlar"
  },
  ru: {
    title: "Куран Нури",
    subtitle: "Единая цифровая экосистема: Священный Коран, Тафсир, Хадисы и Наука",
    quran: "Суры и Аяты",
    quranDesc: "114 сур, аудио чтение и тафсиры",
    namoz: "Обучение Намазу",
    namozDesc: "Таблица 5 намазов и все молитвы (дуа)",
    tafsir: "Тафсир и Переводы",
    tafsirDesc: "Тафсир Хилол, Ибн Касир и классика",
    hadis: "Сборник Хадисов",
    hadisDesc: "Достоверные хадисы Сахих аль-Бухари",
    talim: "Обучение и Таджвид",
    talimDesc: "Арабский алфавит (28 букв) и правила",
    ulamolar: "Библиотека Ученых",
    ulamolarDesc: "Труды Имама Бухари, Термизи и ученых",
    mojizalar: "Чудеса Корана",
    mojizalarDesc: "Научные подтверждения и открытия",
    matematika: "Математика Корана",
    matematikaDesc: "Поразительные числовые балансы"
  }
};

export default function Home() {
  const { lang } = useLang();
  const t = translations[lang] || translations.uz;

  return (
    <main className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden bg-white dark:bg-zinc-950 transition-colors">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-50 via-white to-white dark:from-emerald-950/20 dark:via-zinc-950 dark:to-zinc-950"></div>
      
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-emerald-400/15 dark:bg-emerald-500/10 blur-[130px] rounded-full pointer-events-none"></div>

      <div className="w-full max-w-5xl space-y-12 text-center relative z-10 py-10">
        
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs sm:text-sm font-bold mb-3 shadow-sm">
            <Sparkles className="w-4 h-4 text-emerald-600" /> Bismillahir Rohmanir Rohiym
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 drop-shadow-sm">
            {t.title}
          </h1>
          <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto font-medium leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Kategoriyalar Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
          
          {/* Qur'on */}
          <Link href="/quran" className="group p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/70 backdrop-blur-sm hover:border-emerald-400 dark:hover:border-emerald-600 hover:shadow-xl hover:shadow-emerald-100/30 dark:hover:shadow-emerald-950/30 transition-all duration-300 relative overflow-hidden">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <BookOpen className="w-6 h-6 text-emerald-700 dark:text-emerald-400" />
            </div>
            <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-1.5">{t.quran}</h3>
            <p className="text-zinc-500 dark:text-zinc-400 font-medium text-sm leading-relaxed">{t.quranDesc}</p>
          </Link>

          {/* Namoz */}
          <Link href="/namoz" className="group p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/70 backdrop-blur-sm hover:border-blue-400 dark:hover:border-blue-600 hover:shadow-xl hover:shadow-blue-100/30 dark:hover:shadow-blue-950/30 transition-all duration-300 relative overflow-hidden">
            <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-950/60 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <BookText className="w-6 h-6 text-blue-700 dark:text-blue-400" />
            </div>
            <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-1.5">{t.namoz}</h3>
            <p className="text-zinc-500 dark:text-zinc-400 font-medium text-sm leading-relaxed">{t.namozDesc}</p>
          </Link>

          {/* Tafsir */}
          <Link href="/tafsir" className="group p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/70 backdrop-blur-sm hover:border-indigo-400 dark:hover:border-indigo-600 hover:shadow-xl hover:shadow-indigo-100/30 dark:hover:shadow-indigo-950/30 transition-all duration-300 relative overflow-hidden">
            <div className="w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-indigo-950/60 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <Search className="w-6 h-6 text-indigo-700 dark:text-indigo-400" />
            </div>
            <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-1.5">{t.tafsir}</h3>
            <p className="text-zinc-500 dark:text-zinc-400 font-medium text-sm leading-relaxed">{t.tafsirDesc}</p>
          </Link>

          {/* Hadis */}
          <Link href="/hadis" className="group p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/70 backdrop-blur-sm hover:border-amber-400 dark:hover:border-amber-600 hover:shadow-xl hover:shadow-amber-100/30 dark:hover:shadow-amber-950/30 transition-all duration-300 relative overflow-hidden">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950/60 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <Library className="w-6 h-6 text-amber-700 dark:text-amber-400" />
            </div>
            <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-1.5">{t.hadis}</h3>
            <p className="text-zinc-500 dark:text-zinc-400 font-medium text-sm leading-relaxed">{t.hadisDesc}</p>
          </Link>

          {/* Ta'lim va Tajvid */}
          <Link href="/talim" className="group p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/70 backdrop-blur-sm hover:border-rose-400 dark:hover:border-rose-600 hover:shadow-xl hover:shadow-rose-100/30 dark:hover:shadow-rose-950/30 transition-all duration-300 relative overflow-hidden">
            <div className="w-12 h-12 rounded-2xl bg-rose-100 dark:bg-rose-950/60 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <GraduationCap className="w-6 h-6 text-rose-700 dark:text-rose-400" />
            </div>
            <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-1.5">{t.talim}</h3>
            <p className="text-zinc-500 dark:text-zinc-400 font-medium text-sm leading-relaxed">{t.talimDesc}</p>
          </Link>

          {/* Ulamolar */}
          <Link href="/ulamalar" className="group p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/70 backdrop-blur-sm hover:border-teal-400 dark:hover:border-teal-600 hover:shadow-xl hover:shadow-teal-100/30 dark:hover:shadow-teal-950/30 transition-all duration-300 relative overflow-hidden">
            <div className="w-12 h-12 rounded-2xl bg-teal-100 dark:bg-teal-950/60 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <UserRound className="w-6 h-6 text-teal-700 dark:text-teal-400" />
            </div>
            <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-1.5">{t.ulamolar}</h3>
            <p className="text-zinc-500 dark:text-zinc-400 font-medium text-sm leading-relaxed">{t.ulamolarDesc}</p>
          </Link>

          {/* Mo'jizalar */}
          <Link href="/mojizalar" className="group p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/70 backdrop-blur-sm hover:border-purple-400 dark:hover:border-purple-600 hover:shadow-xl hover:shadow-purple-100/30 dark:hover:shadow-purple-950/30 transition-all duration-300 relative overflow-hidden">
            <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-950/60 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <Sparkles className="w-6 h-6 text-purple-700 dark:text-purple-400" />
            </div>
            <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-1.5">{t.mojizalar}</h3>
            <p className="text-zinc-500 dark:text-zinc-400 font-medium text-sm leading-relaxed">{t.mojizalarDesc}</p>
          </Link>

          {/* Matematika */}
          <Link href="/matematika" className="group p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/70 backdrop-blur-sm hover:border-rose-400 dark:hover:border-rose-600 hover:shadow-xl hover:shadow-rose-100/30 dark:hover:shadow-rose-950/30 transition-all duration-300 relative overflow-hidden">
            <div className="w-12 h-12 rounded-2xl bg-rose-100 dark:bg-rose-950/60 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <Calculator className="w-6 h-6 text-rose-700 dark:text-rose-400" />
            </div>
            <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-1.5">{t.matematika}</h3>
            <p className="text-zinc-500 dark:text-zinc-400 font-medium text-sm leading-relaxed">{t.matematikaDesc}</p>
          </Link>

          {/* Qibla Finder */}
          <Link href="https://qiblafinder.withgoogle.com/" target="_blank" className="group p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/70 backdrop-blur-sm hover:border-sky-400 dark:hover:border-sky-600 hover:shadow-xl hover:shadow-sky-100/30 dark:hover:shadow-sky-950/30 transition-all duration-300 relative overflow-hidden">
            <div className="w-12 h-12 rounded-2xl bg-sky-100 dark:bg-sky-950/60 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <Compass className="w-6 h-6 text-sky-700 dark:text-sky-400" />
            </div>
            <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-1.5">Qibla Kompasi</h3>
            <p className="text-zinc-500 dark:text-zinc-400 font-medium text-sm leading-relaxed">Lokatsiya orqali Qibla yo'nalishini aniq topish</p>
          </Link>

        </div>
      </div>
    </main>
  );
}
