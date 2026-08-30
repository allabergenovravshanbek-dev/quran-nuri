"use client";
import { useState } from "react";
import Link from "next/link";
import { BookOpen, User, X, Search, BookText, ChevronRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import surahsData from "@/data/surahs.json";

export default function TafsirPage() {
  const [selectedTafsir, setSelectedTafsir] = useState<any | null>(null);
  const [selectedSurahIndex, setSelectedSurahIndex] = useState<number>(1);
  const [searchTerm, setSearchTerm] = useState("");

  const tafsirlar = [
    {
      id: 1,
      title: "Tafsiri Hilol",
      author: "Shayx Muhammad Sodiq Muhammad Yusuf",
      desc: "O'zbek tilidagi eng mukammal va keng tarqalgan 6 juzli tafsir kitobi. Sof Islom aqidasi va hanafiy mazhabi asosida yozilgan.",
      color: "text-emerald-600 dark:text-emerald-400",
      bg: "bg-emerald-50 dark:bg-emerald-950/30",
      border: "border-emerald-200 dark:border-emerald-800",
      sample: "«Tafsiri Hilol» asari zamonamizning ulug' allomasi Shayx Muhammad Sodiq Muhammad Yusuf hazratlarining shoh asarlaridan biri bo'lib, Qur'oni Karim oyatlarining asl ma'nolari, e'tiqodiy xulosalari va fiqhiy hukmlarini chuqur va xolis yoritib bergan."
    },
    {
      id: 2,
      title: "Qur'anı Kárim mánisleriniń awdarması",
      author: "Shamsuddin Bahauddinov",
      desc: "Qoraqalpoq tilidagi Qur'on ma'nolarining ishonchli va rasmiy tarjimasi hám tapsiri. Qoraqalpoq xalqi uchun bebaho manba.",
      color: "text-teal-600 dark:text-teal-400",
      bg: "bg-teal-50 dark:bg-teal-950/30",
      border: "border-teal-200 dark:border-teal-800",
      sample: "Qur'anı Kárim mánisleriniń qaraqalpaq tilindegi dáslepki tolıq hám rásmiy awdarması. Shamsuddin Bahauddinov tárepinen Qaraqalpaqstan musulmanları qazıyatı hám O'zbekistan musulmanları idarası tastıyıqlawı menen tayarlanǵan."
    },
    {
      id: 3,
      title: "Tafsiri Jalolayn",
      author: "Jaloliddin Mahalli va Jaloliddin Suyutiy",
      desc: "Islom olamida eng mashhur, qisqa va lo'nda qilib yozilgan klassik tafsirning o'zbekcha tarjimasi.",
      color: "text-amber-600 dark:text-amber-400",
      bg: "bg-amber-50 dark:bg-amber-950/30",
      border: "border-amber-200 dark:border-amber-800",
      sample: "Ikki buyuk Jaloliddin (Jaloliddin Mahalli va Jaloliddin Suyutiy) qalamiga mansub bu asar dunyo bo'yicha eng ko'p o'qiladigan va o'rganiladigan darslik tafsirdir."
    },
    {
      id: 4,
      title: "Tafsiri Ibn Kasir",
      author: "Hofiz Imodiddin Ibn Kasir",
      desc: "Qur'onni Qur'on va sahih Hadislar bilan sharhlash borasida Islom tarixidagi eng ishonchli va ulug' tafsirlardan biri.",
      color: "text-rose-600 dark:text-rose-400",
      bg: "bg-rose-50 dark:bg-rose-950/30",
      border: "border-rose-200 dark:border-rose-800",
      sample: "Qur'onni oyat va hadislar orqali tafsir qilish (Tafsir bil-ma'sur) maktabining cho'qqisi hisoblangan, 700 yildan beri butun Islom olamida asosiy manba bo'lib kelayotgan ulug' tafsir."
    },
    {
      id: 5,
      title: "Qur'oni Karim ma'nolarining tarjima va tafsiri",
      author: "Shayx Alouddin Mansur",
      desc: "O'zbek tiliga qilingan ilk zamonaviy tarjima va qisqacha tafsir. Tushunishga juda oson va ravon uslubda yozilgan.",
      color: "text-blue-600 dark:text-blue-400",
      bg: "bg-blue-50 dark:bg-blue-950/30",
      border: "border-blue-200 dark:border-blue-800",
      sample: "1991-yilda ilk bor chop etilgan va millionlab o'zbek xonadonlariga kirib borgan ushbu asar ma'nolarning lo'nda va sof o'zbek tilida berilganligi bilan ajralib turadi."
    },
    {
      id: 6,
      title: "Qur'oni Karim ma'nolarining tarjimasi",
      author: "Shayx Abdulaziz Mansur",
      desc: "Qur'on oyatlarining ma'nolarini o'zbek tilida so'zma-so'z va aniq yetkazib bergan ilmiy tarjima va qisqa izohlar.",
      color: "text-indigo-600 dark:text-indigo-400",
      bg: "bg-indigo-50 dark:bg-indigo-950/30",
      border: "border-indigo-200 dark:border-indigo-800",
      sample: "O'zbekiston Musulmonlari Idorasi fatvo hay'ati va mutaxassislari tomonidan yuqori baholangan, so'zma-so'z izohlar bilan boyitilgan zamonaviy akademik tarjima."
    },
    {
      id: 7,
      title: "Madorikut-Tanzil (Tafsiri Nasafiy)",
      author: "Abul Barakot an-Nasafiy",
      desc: "Movarounnahr va O'rta Osiyo madrasalarida asrlar davomida asosiy darslik sifatida o'qitib kelingan buyuk hanafiy tafsiri.",
      color: "text-cyan-600 dark:text-cyan-400",
      bg: "bg-cyan-50 dark:bg-cyan-950/30",
      border: "border-cyan-200 dark:border-cyan-800",
      sample: "Imom Nasafiy hazratlarining ushbu asari Hanafiy fiqhi va Moturidiya e'tiqodi asosida oyatlarni sharhlashda O'rta Osiyo ilmiy an'anasining durdonasidir."
    },
    {
      id: 8,
      title: "Tafsiri Irfon",
      author: "Usmonxon Alimov (Muftiy)",
      desc: "O'zbekiston musulmonlari idorasi sobiq raisi, muftiy Usmonxon Alimov qalamlariga mansub go'zal va ommabop tafsir.",
      color: "text-purple-600 dark:text-purple-400",
      bg: "bg-purple-50 dark:bg-purple-950/30",
      border: "border-purple-200 dark:border-purple-800",
      sample: "Har bir mo'min-musulmon uchun tushunarli, qalbga yaqin va ibratli hikmatlar bilan yo'g'rilgan keng qamrovli ko'p jildli tafsir to'plami."
    }
  ];

  const filteredTafsirlar = tafsirlar.filter(t => 
    t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.desc.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedSurah = surahsData.find(s => s.number === selectedSurahIndex) || surahsData[0];

  return (
    <main className="container mx-auto px-4 py-12 max-w-5xl relative">
      <div className="text-center mb-12">
        <div className="w-16 h-16 bg-indigo-50 dark:bg-indigo-950/40 rounded-full flex items-center justify-center mx-auto mb-4 border border-indigo-200 dark:border-indigo-800">
          <BookOpen className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-zinc-900 dark:text-zinc-50 mb-3 tracking-tight">Tafsir va Tarjimalar</h1>
        <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto font-medium">
          Qur'oni Karim oyatlarining ma'nolarini ulamolar va rasmiy tarjimalar orqali maxsus qulaylashtirilgan yirik formatda mutolaa qiling.
        </p>

        <div className="mt-8 relative max-w-md mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Tafsir kitobi yoki muallifini izlash..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredTafsirlar.map((tafsir) => (
          <Card 
            key={tafsir.id} 
            className={`flex flex-col border ${tafsir.border} hover:shadow-lg transition-all bg-white dark:bg-zinc-900 overflow-hidden cursor-pointer`}
            onClick={() => setSelectedTafsir(tafsir)}
          >
            <CardHeader className={`pb-3 ${tafsir.bg}`}>
              <CardTitle className={`text-xl font-bold ${tafsir.color} leading-tight mb-2`}>
                {tafsir.title}
              </CardTitle>
              <div className="flex items-center gap-2 text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                <User className="w-4 h-4 opacity-70" />
                {tafsir.author}
              </div>
            </CardHeader>
            <CardContent className="flex-1 pt-4">
              <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed mb-4">{tafsir.desc}</p>
            </CardContent>
            <CardFooter>
              <Button 
                className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl gap-2 shadow-sm"
              >
                <BookOpen className="w-4 h-4" /> Kitob ichiga kirish
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* 1) Sura va Oyatlar bo'yicha interaktiv o'qish Modali (Yirik interfeys bilan) */}
      {selectedTafsir && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-zinc-950/80 backdrop-blur-md animate-in fade-in">
          <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-3xl max-w-4xl w-full max-h-[95vh] flex flex-col shadow-2xl overflow-hidden">
            
            {/* Modal Sarlavhasi */}
            <div className="flex justify-between items-center p-5 border-b border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-indigo-950/60 flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                  <h3 className="font-extrabold text-xl text-zinc-900 dark:text-zinc-50">{selectedTafsir.title}</h3>
                  <p className="text-sm font-semibold text-zinc-500 dark:text-zinc-400">{selectedTafsir.author}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setSelectedTafsir(null)}
                  className="p-3 bg-zinc-200 hover:bg-zinc-300 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-300 rounded-xl transition-colors font-bold flex items-center gap-2"
                >
                  <X className="w-5 h-5" /> <span className="hidden sm:inline">Yopish</span>
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-8 bg-zinc-50/50 dark:bg-zinc-950/50">
              
              <div className="p-6 bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/40 rounded-2xl text-center">
                <span className="text-[13px] font-black text-indigo-700 dark:text-indigo-400 uppercase tracking-widest block mb-3">Tafsir haqida qisqacha:</span>
                <p className="text-base sm:text-lg text-zinc-800 dark:text-zinc-200 leading-relaxed font-semibold">
                  {selectedTafsir.sample}
                </p>
              </div>

              <div className="p-6 bg-white dark:bg-zinc-900 rounded-3xl border-2 border-indigo-100 dark:border-zinc-800 shadow-sm">
                <label className="text-sm font-black text-zinc-500 uppercase tracking-widest block mb-4">
                  1. Mutolaani boshlash uchun surani tanlang:
                </label>
                <div className="relative">
                  <select
                    value={selectedSurahIndex}
                    onChange={(e) => setSelectedSurahIndex(Number(e.target.value))}
                    className="w-full appearance-none bg-indigo-50/50 dark:bg-zinc-950 border-2 border-indigo-300 dark:border-indigo-800/60 rounded-2xl px-6 py-4 pr-12 text-zinc-900 dark:text-zinc-100 font-extrabold text-lg sm:text-xl outline-none cursor-pointer focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 transition-all shadow-sm"
                  >
                    {surahsData.map((s) => (
                      <option key={s.number} value={s.number}>
                        {s.number}. {s.nameTransliterated} surasi ({s.nameMeaning})
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none bg-indigo-100 dark:bg-indigo-900/50 p-1.5 rounded-lg">
                    <ChevronRight className="w-6 h-6 text-indigo-600 dark:text-indigo-400 rotate-90" />
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8 bg-white dark:bg-zinc-900 border-2 border-zinc-100 dark:border-zinc-800 rounded-[2rem] space-y-6 shadow-md text-center">
                <div>
                  <h4 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-zinc-100 mb-2">
                    {selectedSurah.number}. {selectedSurah.nameTransliterated} surasi tafsiri
                  </h4>
                  <span className="font-arabic text-3xl sm:text-4xl text-indigo-600 dark:text-indigo-400 block mt-4 mb-4">
                    {selectedSurah.nameArabic}
                  </span>
                  <p className="text-sm font-bold text-zinc-500 bg-zinc-100 dark:bg-zinc-800 inline-block px-4 py-1.5 rounded-full">
                    {selectedSurah.nameMeaning} • {selectedSurah.ayahsCount} oyat
                  </p>
                </div>
                
                <div className="prose dark:prose-invert max-w-none text-zinc-700 dark:text-zinc-300 text-lg leading-relaxed pt-2 text-justify">
                  <p className="font-medium"><b>Bismillahir Rohmanir Rohiym.</b> Ushbu muborak sura {selectedSurah.revelationPlace === 'Meccan' ? 'Makkai Mukarramada' : 'Madinai Munavvarada'} nozil bo'lgan bo'lib, jami {selectedSurah.ayahsCount} oyatni o'z ichiga oladi.</p>
                </div>
                
                <div className="pt-8">
                  <label className="text-sm font-black text-zinc-500 uppercase tracking-widest block mb-4">
                    2. Maxsus mutolaa rejimiga o'tish:
                  </label>
                  <Link href={`/quran/${selectedSurah.number}`} className="block w-full">
                    <Button className="w-full h-16 sm:h-20 bg-emerald-600 hover:bg-emerald-700 text-white text-xl sm:text-2xl font-black rounded-[1.5rem] gap-3 shadow-xl shadow-emerald-500/20 transition-transform active:scale-95">
                      <BookOpen className="w-7 h-7" /> {selectedSurah.nameTransliterated} surasini to'liq o'qish
                    </Button>
                  </Link>
                  <p className="text-center text-sm sm:text-base text-zinc-500 mt-4 font-semibold px-4">
                    Tugmani bosib har bir oyatning arabcha matnini, o'zbekcha tarjimasini va batafsil <b>tafsirini</b> maxsus yirik harflarda bemalol o'qishingiz mumkin.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

    </main>
  );
}
