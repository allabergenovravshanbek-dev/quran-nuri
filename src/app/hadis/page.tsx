"use client";

import { useState } from "react";
import { BookText, BookOpen, Search, X, Download, ExternalLink, Filter, Layers, CheckCircle2, Award, Sparkles } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import hadisData from "@/data/hadislar.json";

export default function HadisPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBook, setSelectedBook] = useState<string>("all");

  const kutubiSitta = [
    { id: "all", title: "Barcha Hadislar", author: "Kutubi Sitta to'plami", count: `${hadisData.length} ta saralangan`, desc: "Barcha sahih va mo'tabar hadislar to'plami." },
    { id: "buxoriy", title: "Sahihi Buxoriy", author: "Imom Muhammad al-Buxoriy", count: "7,275 hadis", desc: "Qur'oni Karimdan keyingi eng ishonchli manba hisoblanuvchi hadislar to'plami.", link: "https://n.ziyouz.com/books/islomiy/Sahihi_Buxoriy.pdf" },
    { id: "muslim", title: "Sahihi Muslim", author: "Imom Muslim ibn Hajjoj", count: "9,200 hadis", desc: "Oltin silsilaga kiruvchi eng nufuzli va ishonchli hadis kitoblarining ikkinchisi.", link: "https://n.ziyouz.com/books/islomiy/Sahihi_Muslim.pdf" },
    { id: "termiziy", title: "Sunani Termiziy", author: "Imom Abu Iso at-Termiziy", count: "3,956 hadis", desc: "Fiqhiy va axloqiy hukmlarni o'zida jamlagan qimmatli hadislar to'plami.", link: "https://n.ziyouz.com/books/islomiy/Sunani_Termiziy.pdf" },
    { id: "abudovud", title: "Sunani Abu Dovud", author: "Imom Abu Dovud as-Sijistoniy", count: "4,800 hadis", desc: "Asosan fiqh va ahkomlarga taalluqli hadislarni jamlagan mashhur manba.", link: "https://n.ziyouz.com/books/islomiy/Sunani_Abu_Dovud.pdf" },
    { id: "nasoiy", title: "Sunani Nasoiy", author: "Imom Ahmad an-Nasoiy", count: "5,270 hadis", desc: "Zaif hadislarni qat'iy ajratib, faqat ishonchlilarini saralagan to'plam.", link: "https://n.ziyouz.com/books/islomiy/Sunani_Nasoiy.pdf" },
    { id: "ibnmoja", title: "Sunani Ibn Moja", author: "Imom Ibn Moja al-Qazviniy", count: "4,341 hadis", desc: "Kutubi Sittaning (Olti ishonchli kitobning) so'nggi mo'tabar kitobi.", link: "https://n.ziyouz.com/books/islomiy/Sunani_Ibn_Moja.pdf" }
  ];

  const filteredHadiths = hadisData.filter(h => {
    const matchesSearch = h.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          h.arabic.includes(searchTerm) ||
                          h.narrator.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          h.chapter.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          h.manba.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBook = selectedBook === "all" || h.book === selectedBook;
    return matchesSearch && matchesBook;
  });

  return (
    <main className="container mx-auto px-4 py-8 max-w-5xl">
      {/* Sarlavha */}
      <div className="mb-10 text-center mt-6">
        <div className="w-16 h-16 bg-amber-50 dark:bg-amber-950/40 rounded-full flex items-center justify-center mx-auto mb-4 border border-amber-200 dark:border-amber-800">
          <BookText className="w-8 h-8 text-amber-600 dark:text-amber-400" />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 mb-3">
          Kutubi Sitta — Sahih Hadislar
        </h1>
        <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto font-medium">
          Payg'ambarimiz Muhammad (sallallohu alayhi vasallam) ning muborak hadislarini arabcha asl matni, sahih sanadi va o'zbekcha ma'nolari bilan mutolaa qiling.
        </p>

        {/* Qidiruv qatori */}
        <div className="mt-8 relative max-w-md mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Mavzu, so'z yoki roviyni qidirish (masalan: niyat, ilm, ota-ona)..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-sm text-sm"
          />
        </div>
      </div>

      {/* 6 ta To'plam Tablari (Kutubi Sitta Tanlash) */}
      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {kutubiSitta.map((item) => (
          <button
            key={item.id}
            onClick={() => setSelectedBook(item.id)}
            className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-extrabold transition-all shadow-sm ${
              selectedBook === item.id
                ? "bg-amber-600 text-white shadow-amber-200 dark:shadow-amber-950 scale-105"
                : "bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 hover:border-amber-400"
            }`}
          >
            {item.title}
          </button>
        ))}
      </div>

      {/* Tanlangan Hadislar Ro'yxati (To'liq Arabcha va O'zbekcha) */}
      <div className="space-y-6">
        <div className="flex justify-between items-center px-2">
          <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
            Topilgan hadislar soni: {filteredHadiths.length} ta
          </span>
          {selectedBook !== "all" && (
            <span className="text-xs font-bold text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 px-3 py-1 rounded-full border border-amber-200 dark:border-amber-800">
              {kutubiSitta.find(k => k.id === selectedBook)?.author}
            </span>
          )}
        </div>

        {filteredHadiths.map((hadith) => (
          <Card 
            key={hadith.id} 
            className="border-zinc-200 dark:border-zinc-800 hover:border-amber-300 dark:hover:border-amber-700 transition-all shadow-sm hover:shadow-md bg-white dark:bg-zinc-900 overflow-hidden"
          >
            {/* Hadis Sarlavhasi (Kitob, Bob va Darajasi) */}
            <CardHeader className="pb-3 bg-amber-50/50 dark:bg-amber-950/20 border-b border-amber-100/50 dark:border-zinc-800">
              <div className="flex flex-wrap justify-between items-center gap-2">
                <div className="flex items-center gap-2">
                  <span className="bg-amber-600 text-white text-[11px] font-extrabold px-2.5 py-0.5 rounded-md">
                    {hadith.bookName}
                  </span>
                  <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">
                    {hadith.chapter}
                  </span>
                </div>
                
                <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> {hadith.grade}
                </span>
              </div>
            </CardHeader>

            <CardContent className="pt-6 space-y-5">
              {/* Arabcha Asl Matni */}
              {hadith.arabic && (
                <div className="p-4 bg-zinc-50 dark:bg-zinc-800/40 rounded-2xl border border-zinc-100 dark:border-zinc-800 text-right">
                  <p className="font-arabic text-2xl sm:text-3xl text-emerald-950 dark:text-emerald-300 leading-loose" dir="rtl">
                    {hadith.arabic}
                  </p>
                </div>
              )}

              {/* Roviy (Sahoba) nomi */}
              <div className="flex items-center gap-2 text-xs font-bold text-amber-800 dark:text-amber-400">
                <Award className="w-4 h-4" />
                <span>Sanad / Roviy: {hadith.narrator}</span>
              </div>

              {/* O'zbekcha Tarjimasi */}
              <p className="text-zinc-800 dark:text-zinc-200 text-base sm:text-lg leading-relaxed font-medium">
                "{hadith.text}"
              </p>

              {/* Aniq Manba va Raqami */}
              <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex flex-wrap justify-between items-center gap-2 text-xs">
                <span className="font-bold text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-amber-600" />
                  Aniq manba: <b className="text-zinc-800 dark:text-zinc-200">{hadith.manba}</b>
                </span>
              </div>
            </CardContent>
          </Card>
        ))}

        {filteredHadiths.length === 0 && (
          <div className="text-center py-16 text-zinc-500 dark:text-zinc-400 bg-white dark:bg-zinc-900 rounded-3xl border border-dashed border-zinc-200 dark:border-zinc-800">
            "{searchTerm}" bo'yicha hadis topilmadi. Boshqa so'z bilan qidirib ko'ring.
          </div>
        )}
      </div>

      {/* Kutubi Sitta To'liq PDF Asarlari Bo'limi */}
      <div className="mt-16 pt-10 border-t border-zinc-200 dark:border-zinc-800">
        <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-6 flex items-center gap-2">
          <BookText className="w-6 h-6 text-amber-600" />
          Kutubi Sitta To'liq Elektron Kitoblari (PDF)
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {kutubiSitta.filter(k => k.id !== 'all').map((book) => (
            <div key={book.id} className="p-5 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col justify-between space-y-4">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-base text-zinc-900 dark:text-zinc-100">{book.title}</h4>
                  <span className="text-[10px] font-bold bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 px-2 py-0.5 rounded">
                    {book.count}
                  </span>
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">{book.author}</p>
                <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-2 line-clamp-2">{book.desc}</p>
              </div>

              <div className="flex gap-2 pt-2">
                <a href={book.link} target="_blank" rel="noreferrer" className="flex-1">
                  <Button className="w-full bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold gap-1.5">
                    <ExternalLink className="w-3.5 h-3.5" /> PDFni ochish
                  </Button>
                </a>
                <a href={book.link} download className="shrink-0">
                  <Button variant="outline" size="icon" title="Yuklab olish" className="border-zinc-200 dark:border-zinc-700">
                    <Download className="w-3.5 h-3.5" />
                  </Button>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
