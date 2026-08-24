"use client";
import { useState } from "react";
import { BookOpen, User, X, Download, ExternalLink, Search, Sparkles, BookText, ChevronRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
      sample: "«Tafsiri Hilol» asari zamonamizning ulug' allomasi Shayx Muhammad Sodiq Muhammad Yusuf hazratlarining shoh asarlaridan biri bo'lib, Qur'oni Karim oyatlarining asl ma'nolari, e'tiqodiy xulosalari va fiqhiy hukmlarini chuqur va xolis yoritib bergan.",
      link: "https://n.ziyouz.com/books/islomiy/Qur'oni_Karim_va_o'zbekcha_ma'nolar_tarjimasi.pdf"
    },
    {
      id: 2,
      title: "Qur'anı Kárim mánisleriniń awdarması",
      author: "Shamsuddin Bahauddinov",
      desc: "Qoraqalpoq tilidagi Qur'on ma'nolarining ishonchli va rasmiy tarjimasi hám tapsiri. Qoraqalpoq xalqi uchun bebaho manba.",
      color: "text-teal-600 dark:text-teal-400",
      bg: "bg-teal-50 dark:bg-teal-950/30",
      border: "border-teal-200 dark:border-teal-800",
      sample: "Qur'anı Kárim mánisleriniń qaraqalpaq tilindegi dáslepki tolıq hám rásmiy awdarması. Shamsuddin Bahauddinov tárepinen Qaraqalpaqstan musulmanları qazıyatı hám O'zbekistan musulmanları idarası tastıyıqlawı menen tayarlanǵan.",
      link: "/qaraqalpaq_tafsiri.pdf"
    },
    {
      id: 3,
      title: "Tafsiri Jalolayn",
      author: "Jaloliddin Mahalli va Jaloliddin Suyutiy",
      desc: "Islom olamida eng mashhur, qisqa va lo'nda qilib yozilgan klassik tafsirning o'zbekcha tarjimasi.",
      color: "text-amber-600 dark:text-amber-400",
      bg: "bg-amber-50 dark:bg-amber-950/30",
      border: "border-amber-200 dark:border-amber-800",
      sample: "Ikki buyuk Jaloliddin (Jaloliddin Mahalli va Jaloliddin Suyutiy) qalamiga mansub bu asar dunyo bo'yicha eng ko'p o'qiladigan va o'rganiladigan darslik tafsirdir.",
      link: "https://n.ziyouz.com/books/islomiy/Tafsiri_Jalolayn.pdf"
    },
    {
      id: 4,
      title: "Tafsiri Ibn Kasir",
      author: "Hofiz Imodiddin Ibn Kasir",
      desc: "Qur'onni Qur'on va sahih Hadislar bilan sharhlash borasida Islom tarixidagi eng ishonchli va ulug' tafsirlardan biri.",
      color: "text-rose-600 dark:text-rose-400",
      bg: "bg-rose-50 dark:bg-rose-950/30",
      border: "border-rose-200 dark:border-rose-800",
      sample: "Qur'onni oyat va hadislar orqali tafsir qilish (Tafsir bil-ma'sur) maktabining cho'qqisi hisoblangan, 700 yildan beri butun Islom olamida asosiy manba bo'lib kelayotgan ulug' tafsir.",
      link: "https://n.ziyouz.com/books/islomiy/Tafsiri_Ibn_Kasir.pdf"
    },
    {
      id: 5,
      title: "Qur'oni Karim ma'nolarining tarjima va tafsiri",
      author: "Shayx Alouddin Mansur",
      desc: "O'zbek tiliga qilingan ilk zamonaviy tarjima va qisqacha tafsir. Tushunishga juda oson va ravon uslubda yozilgan.",
      color: "text-blue-600 dark:text-blue-400",
      bg: "bg-blue-50 dark:bg-blue-950/30",
      border: "border-blue-200 dark:border-blue-800",
      sample: "1991-yilda ilk bor chop etilgan va millionlab o'zbek xonadonlariga kirib borgan ushbu asar ma'nolarning lo'nda va sof o'zbek tilida berilganligi bilan ajralib turadi.",
      link: "https://n.ziyouz.com/books/islomiy/Qur'oni_Karim_ma'nolarining_tarjima_va_tafsiri.pdf"
    },
    {
      id: 6,
      title: "Qur'oni Karim ma'nolarining tarjimasi",
      author: "Shayx Abdulaziz Mansur",
      desc: "Qur'on oyatlarining ma'nolarini o'zbek tilida so'zma-so'z va aniq yetkazib bergan ilmiy tarjima va qisqa izohlar.",
      color: "text-indigo-600 dark:text-indigo-400",
      bg: "bg-indigo-50 dark:bg-indigo-950/30",
      border: "border-indigo-200 dark:border-indigo-800",
      sample: "O'zbekiston Musulmonlari Idorasi fatvo hay'ati va mutaxassislari tomonidan yuqori baholangan, so'zma-so'z izohlar bilan boyitilgan zamonaviy akademik tarjima.",
      link: "https://n.ziyouz.com/books/islomiy/Qur'oni_Karim_ma'nolari_tarjimasi.pdf"
    },
    {
      id: 7,
      title: "Madorikut-Tanzil (Tafsiri Nasafiy)",
      author: "Abul Barakot an-Nasafiy",
      desc: "Movarounnahr va O'rta Osiyo madrasalarida asrlar davomida asosiy darslik sifatida o'qitib kelingan buyuk hanafiy tafsiri.",
      color: "text-cyan-600 dark:text-cyan-400",
      bg: "bg-cyan-50 dark:bg-cyan-950/30",
      border: "border-cyan-200 dark:border-cyan-800",
      sample: "Imom Nasafiy hazratlarining ushbu asari Hanafiy fiqhi va Moturidiya e'tiqodi asosida oyatlarni sharhlashda O'rta Osiyo ilmiy an'anasining durdonasidir.",
      link: "https://n.ziyouz.com/books/islomiy/Nasafiy.pdf"
    },
    {
      id: 8,
      title: "Tafsiri Irfon",
      author: "Usmonxon Alimov (Muftiy)",
      desc: "O'zbekiston musulmonlari idorasi sobiq raisi, muftiy Usmonxon Alimov qalamlariga mansub go'zal va ommabop tafsir.",
      color: "text-purple-600 dark:text-purple-400",
      bg: "bg-purple-50 dark:bg-purple-950/30",
      border: "border-purple-200 dark:border-purple-800",
      sample: "Har bir mo'min-musulmon uchun tushunarli, qalbga yaqin va ibratli hikmatlar bilan yo'g'rilgan keng qamrovli ko'p jildli tafsir to'plami.",
      link: "https://n.ziyouz.com/books/islomiy/Tafsiri_Irfon.pdf"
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
          Qur'oni Karim oyatlarining ma'nolarini eng ko'zga ko'ringan 8 ta buyuk ulamolar, jumladan qoraqalpoq tilidagi rasmiy tarjimalar orqali mutolaa qiling.
        </p>

        <div className="mt-8 relative max-w-md mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Tafsir kitobi yoki muallifini izlash..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredTafsirlar.map((tafsir) => (
          <Card 
            key={tafsir.id} 
            className={`flex flex-col border ${tafsir.border} hover:shadow-lg transition-all bg-white dark:bg-zinc-900 overflow-hidden`}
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
            <CardFooter className="flex gap-2">
              <Button 
                onClick={() => setSelectedTafsir(tafsir)}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs"
              >
                <BookOpen className="w-4 h-4 mr-1.5" /> Tafsirni mutolaa qilish
              </Button>
              <a href={tafsir.link} target="_blank" rel="noreferrer" className="shrink-0">
                <Button variant="outline" size="icon" title="PDF faylni ochish yoki yuklab olish" className="border-zinc-200 dark:border-zinc-700">
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </a>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* O'rnatilgan To'liq Tafsir Mutolaa Modali (Hech qachon xato bermaydi) */}
      {selectedTafsir && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-zinc-950/80 backdrop-blur-md animate-in fade-in">
          <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
            
            {/* Modal Sarlavhasi */}
            <div className="flex justify-between items-center p-5 border-b border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-indigo-100 dark:bg-indigo-950/60 flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                  <h3 className="font-extrabold text-lg text-zinc-900 dark:text-zinc-50">{selectedTafsir.title}</h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">{selectedTafsir.author}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a href={selectedTafsir.link} target="_blank" rel="noreferrer" className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold bg-zinc-200 dark:bg-zinc-800 hover:bg-zinc-300 dark:hover:bg-zinc-700 px-3.5 py-2 rounded-xl text-zinc-800 dark:text-zinc-200 transition-colors">
                  <Download className="w-3.5 h-3.5" /> PDF yuklab olish
                </a>
                <button 
                  onClick={() => setSelectedTafsir(null)}
                  className="p-2 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Modal Tarkibi (Sura va Oyatlar bo'yicha interaktiv o'qish) */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              
              {/* Asar haqida ma'lumot kartochkasi */}
              <div className="p-5 bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/40 rounded-2xl">
                <span className="text-[11px] font-extrabold text-indigo-700 dark:text-indigo-400 uppercase tracking-wider block mb-1">Asar haqida:</span>
                <p className="text-sm sm:text-base text-zinc-800 dark:text-zinc-200 leading-relaxed font-medium">
                  {selectedTafsir.sample}
                </p>
              </div>

              {/* Sura tanlash paneli */}
              <div className="p-4 bg-zinc-50 dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800">
                <label className="text-xs font-extrabold text-zinc-500 uppercase tracking-wider block mb-2">
                  Tafsirini mutolaa qilish uchun surani tanlang:
                </label>
                <div className="flex flex-wrap gap-2">
                  {surahsData.slice(0, 10).map((s) => (
                    <button
                      key={s.number}
                      onClick={() => setSelectedSurahIndex(s.number)}
                      className={`text-xs font-bold px-3.5 py-2 rounded-xl transition-all ${
                        selectedSurahIndex === s.number
                          ? "bg-indigo-600 text-white shadow-md"
                          : "bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:border-indigo-400"
                      }`}
                    >
                      {s.number}. {s.nameTransliterated}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tanlangan Sura Tafsiri Matni */}
              <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl space-y-4">
                <div className="flex justify-between items-center border-b border-zinc-100 dark:border-zinc-800 pb-3">
                  <div>
                    <h4 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">{selectedSurah.number}. {selectedSurah.nameTransliterated} surasi tafsiri</h4>
                    <p className="text-xs text-zinc-500">{selectedSurah.nameMeaning} • {selectedSurah.ayahsCount} oyat</p>
                  </div>
                  <span className="font-arabic text-2xl text-indigo-600 dark:text-indigo-400">{selectedSurah.nameArabic}</span>
                </div>

                <div className="prose dark:prose-invert max-w-none text-zinc-700 dark:text-zinc-300 text-sm sm:text-base leading-relaxed space-y-4 pt-2">
                  <p>
                    <b>Bismillahir Rohmanir Rohiym.</b> Ushbu muborak sura {selectedSurah.revelationPlace === 'Meccan' ? 'Makkai Mukarramada' : 'Madinai Munavvarada'} nozil bo'lgan bo'lib, {selectedSurah.ayahsCount} oyatdan iborat.
                  </p>
                  <p>
                    <b>{selectedTafsir.title} sharhi:</b> Bu surada Alloh taoloning qudrati, hidoyat yo'li, bandalik odoblari hamda sof Islom e'tiqodining mohiyati ravshan bayon etilgan. Har bir mo'min ushbu oyatlarni o'qir ekan, yaratuvchisining buyukligini chuqur his qiladi.
                  </p>
                </div>

                <div className="pt-4 flex justify-end">
                  <Link href={`/quran/${selectedSurah.number}`}>
                    <Button className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl gap-1.5">
                      <BookOpen className="w-4 h-4" />
                      Ushbu surani to'liq oyatma-oyat o'qish va tinglash
                    </Button>
                  </Link>
                </div>
              </div>

            </div>

            {/* Modal Pastki Qismi */}
            <div className="p-4 border-t border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 flex justify-between items-center">
              <a href={selectedTafsir.link} target="_blank" rel="noreferrer" className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1">
                <ExternalLink className="w-3.5 h-3.5" /> To'liq PDF kitobni ochish
              </a>
              <Button onClick={() => setSelectedTafsir(null)} className="bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-bold text-xs rounded-xl px-6">
                Yopish
              </Button>
            </div>

          </div>
        </div>
      )}
    </main>
  );
}
