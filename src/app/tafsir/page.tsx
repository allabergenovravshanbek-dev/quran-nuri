"use client";
import { useState } from "react";
import { BookOpen, User, X, Download, ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function TafsirPage() {
  const [selectedTafsir, setSelectedTafsir] = useState<string | null>(null);

  const tafsirlar = [
    {
      id: 1,
      title: "Tafsiri Hilol",
      author: "Shayx Muhammad Sodiq Muhammad Yusuf",
      desc: "O'zbek tilidagi eng mukammal va keng tarqalgan 6 juzli tafsir kitobi. Sof Islom aqidasi va hanafiy mazhabi asosida yozilgan.",
      color: "text-emerald-600 dark:text-emerald-400",
      bg: "bg-emerald-50 dark:bg-emerald-950/30",
      border: "border-emerald-200 dark:border-emerald-800",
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
      link: "https://n.ziyouz.com/books/islomiy/Tafsiri_Irfon.pdf"
    }
  ];

  return (
    <main className="container mx-auto px-4 py-12 max-w-5xl relative">
      <div className="text-center mb-12">
        <div className="w-16 h-16 bg-indigo-50 dark:bg-indigo-950/40 rounded-full flex items-center justify-center mx-auto mb-4 border border-indigo-200 dark:border-indigo-800">
          <BookOpen className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-zinc-900 dark:text-zinc-50 mb-4 tracking-tight">Tafsir va Tarjimalar</h1>
        <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto font-medium">
          Qur'oni Karim oyatlarining ma'nolarini eng ko'zga ko'ringan 8 ta buyuk ulamolar, jumladan qoraqalpoq tilidagi rasmiy tarjimalar orqali mutolaa qiling.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tafsirlar.map((tafsir) => (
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
                onClick={() => setSelectedTafsir(tafsir.link)}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs"
              >
                Tafsirni o&apos;qish
              </Button>
              <a href={tafsir.link} target="_blank" rel="noreferrer" className="shrink-0">
                <Button variant="outline" size="icon" title="Yangi oynada ochish" className="border-zinc-200 dark:border-zinc-700">
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </a>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* PDF O'quvchi Oyna */}
      {selectedTafsir && (
        <div className="fixed inset-0 z-50 flex flex-col bg-zinc-950/90 backdrop-blur-sm animate-in fade-in">
          <div className="flex justify-between items-center p-4 bg-zinc-900 text-white border-b border-zinc-800 shadow-lg">
            <div className="flex items-center gap-3">
              <BookOpen className="w-5 h-5 text-indigo-500" />
              <h3 className="font-bold text-lg">Tafsir Mutolaasi</h3>
            </div>
            <div className="flex items-center gap-2">
              <a href={selectedTafsir} target="_blank" rel="noreferrer" className="text-xs bg-zinc-800 hover:bg-zinc-700 px-3 py-1.5 rounded-lg flex items-center gap-1">
                <ExternalLink className="w-3.5 h-3.5" /> Yangi oynada ochish
              </a>
              <button 
                onClick={() => setSelectedTafsir(null)}
                className="bg-zinc-800 hover:bg-rose-600 p-2 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="flex-1 w-full h-full bg-zinc-100 p-2 md:p-6">
            <iframe 
              src={selectedTafsir.startsWith('http') ? `https://docs.google.com/viewer?url=${encodeURIComponent(selectedTafsir)}&embedded=true` : selectedTafsir} 
              className="w-full h-full rounded-lg shadow-2xl border border-zinc-300"
              title="PDF Reader"
            />
          </div>
        </div>
      )}
    </main>
  );
}
