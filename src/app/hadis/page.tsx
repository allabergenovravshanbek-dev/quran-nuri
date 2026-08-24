"use client";

import { useState } from "react";
import { BookText, BookOpen, Search, X, Download, ExternalLink, Filter, Layers } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import hadisData from "@/data/hadislar.json";

export default function HadisPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedPdf, setSelectedPdf] = useState<string | null>(null);

  const kutubiSitta = [
    { id: "buxoriy", title: "Sahihi Buxoriy", author: "Imom Muhammad al-Buxoriy", count: "7,275 hadis", desc: "Qur'oni Karimdan keyingi eng ishonchli manba hisoblanuvchi hadislar to'plami.", link: "https://n.ziyouz.com/books/islomiy/Sahihi_Buxoriy.pdf" },
    { id: "muslim", title: "Sahihi Muslim", author: "Imom Muslim ibn Hajjoj", count: "9,200 hadis", desc: "Oltin silsilaga kiruvchi eng nufuzli va ishonchli hadis kitoblarining ikkinchisi.", link: "https://n.ziyouz.com/books/islomiy/Sahihi_Muslim.pdf" },
    { id: "termiziy", title: "Sunani Termiziy", author: "Imom Abu Iso at-Termiziy", count: "3,956 hadis", desc: "Fiqhiy va axloqiy hukmlarni o'zida jamlagan qimmatli hadislar to'plami.", link: "https://n.ziyouz.com/books/islomiy/Sunani_Termiziy.pdf" },
    { id: "abudovud", title: "Sunani Abu Dovud", author: "Imom Abu Dovud as-Sijistoniy", count: "4,800 hadis", desc: "Asosan fiqh va ahkomlarga taalluqli hadislarni jamlagan mashhur manba.", link: "https://n.ziyouz.com/books/islomiy/Sunani_Abu_Dovud.pdf" },
    { id: "nasoiy", title: "Sunani Nasoiy", author: "Imom Ahmad an-Nasoiy", count: "5,270 hadis", desc: "Zaif hadislarni qat'iy ajratib, faqat ishonchlilarini saralagan to'plam.", link: "https://n.ziyouz.com/books/islomiy/Sunani_Nasoiy.pdf" },
    { id: "ibnmoja", title: "Sunani Ibn Moja", author: "Imom Ibn Moja al-Qazviniy", count: "4,341 hadis", desc: "Kutubi Sittaning (Olti ishonchli kitobning) so'nggi mo'tabar kitobi.", link: "https://n.ziyouz.com/books/islomiy/Sunani_Ibn_Moja.pdf" }
  ];

  const filteredHadiths = hadisData.filter(h => {
    const matchesSearch = h.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          h.manba.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = activeCategory === "all" || h.category === activeCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <main className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="mb-12 text-center mt-6">
        <div className="w-16 h-16 bg-amber-50 dark:bg-amber-950/40 rounded-full flex items-center justify-center mx-auto mb-4 border border-amber-200 dark:border-amber-800">
          <BookText className="w-8 h-8 text-amber-600 dark:text-amber-400" />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 mb-4">
          Hadis Ilmi va Kutubi Sitta
        </h1>
        <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto font-medium">
          Payg'ambarimiz Muhammad (sallallohu alayhi vasallam) ning muborak hadislarini o'rganing va 6 ta ishonchli hadis to'plami bilan tanishing.
        </p>
      </div>

      {/* 6 ta Asosiy Hadis To'plami */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-6 flex items-center gap-2">
          <BookText className="w-6 h-6 text-emerald-600" /> 
          Kutubi Sitta (Olti Sahih To'plam)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {kutubiSitta.map((item) => (
            <Card key={item.id} className="flex flex-col border-zinc-200 dark:border-zinc-800 hover:border-emerald-300 dark:hover:border-emerald-700 transition-all hover:shadow-md bg-white dark:bg-zinc-900">
              <CardHeader className="pb-3 bg-zinc-50/50 dark:bg-zinc-800/50 border-b border-zinc-100 dark:border-zinc-800">
                <div className="flex justify-between items-start">
                  <div className="w-12 h-12 bg-white dark:bg-zinc-800 rounded-2xl border border-zinc-200 dark:border-zinc-700 flex items-center justify-center mb-4 shadow-sm">
                    <BookText className="w-6 h-6 text-emerald-600 dark:text-emerald-500" />
                  </div>
                  <span className="bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 text-[10px] uppercase font-bold px-2.5 py-1 rounded-md">{item.count}</span>
                </div>
                <CardTitle className="text-xl font-bold text-zinc-900 dark:text-zinc-100">{item.title}</CardTitle>
                <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 mt-1">{item.author}</p>
              </CardHeader>
              <CardContent className="pt-4 flex-1">
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{item.desc}</p>
              </CardContent>
              <CardFooter className="pt-0 pb-4 flex gap-2">
                <Button 
                  onClick={() => setSelectedPdf(item.link)}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs"
                >
                  Mutolaa qilish
                </Button>
                <a href={item.link} target="_blank" rel="noreferrer" className="shrink-0">
                  <Button variant="outline" size="icon" title="To'g'ridan-to'g'ri yuklab olish" className="border-zinc-200 dark:border-zinc-700">
                    <Download className="w-4 h-4" />
                  </Button>
                </a>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>

      {/* Tanlangan Sahih Hadislar Qidiruv va Ro'yxati */}
      <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              Tanlangan Sahih Hadislar
            </h2>
            <p className="text-sm text-zinc-500 mt-1">Ishonchli manbalardan saralangan {hadisData.length} ta muhim hadis</p>
          </div>
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Mavzu yoki matn bo'yicha izlash..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm text-zinc-900 dark:text-zinc-100"
            />
          </div>
        </div>

        <div className="space-y-4">
          {filteredHadiths.map((hadith) => (
            <div key={hadith.num} className="border-b border-zinc-100 dark:border-zinc-800 pb-5 last:border-0 hover:bg-zinc-50 dark:hover:bg-zinc-800/40 p-4 rounded-2xl transition-colors">
              <div className="flex items-baseline gap-3 mb-3">
                <span className="text-emerald-600 dark:text-emerald-400 font-extrabold text-base shrink-0">{hadith.num}.</span>
                <p className="text-zinc-800 dark:text-zinc-200 text-base sm:text-lg leading-relaxed font-medium">
                  "{hadith.text}"
                </p>
              </div>
              <div className="pl-6 flex justify-end">
                <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 inline-flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
                  {hadith.manba}
                </span>
              </div>
            </div>
          ))}
          {filteredHadiths.length === 0 && (
            <div className="text-center py-12 text-zinc-500">
              "{searchTerm}" bo'yicha hadis topilmadi.
            </div>
          )}
        </div>
      </div>

      {/* PDF O'quvchi Oyna */}
      {selectedPdf && (
        <div className="fixed inset-0 z-50 flex flex-col bg-zinc-950/90 backdrop-blur-sm animate-in fade-in">
          <div className="flex justify-between items-center p-4 bg-zinc-900 text-white border-b border-zinc-800 shadow-lg">
            <div className="flex items-center gap-3">
              <BookText className="w-5 h-5 text-emerald-500" />
              <h3 className="font-bold text-lg">Hadis Kitobi Mutolaasi</h3>
            </div>
            <div className="flex items-center gap-2">
              <a href={selectedPdf} target="_blank" rel="noreferrer" className="text-xs bg-zinc-800 hover:bg-zinc-700 px-3 py-1.5 rounded-lg flex items-center gap-1">
                <ExternalLink className="w-3.5 h-3.5" /> Yangi oynada ochish
              </a>
              <button 
                onClick={() => setSelectedPdf(null)}
                className="bg-zinc-800 hover:bg-rose-600 p-2 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="flex-1 w-full h-full bg-zinc-100 p-2 md:p-6">
            <iframe 
              src={selectedPdf.startsWith('http') ? `https://docs.google.com/viewer?url=${encodeURIComponent(selectedPdf)}&embedded=true` : selectedPdf} 
              className="w-full h-full rounded-lg shadow-2xl border border-zinc-300"
              title="PDF Reader"
            />
          </div>
        </div>
      )}
    </main>
  );
}
