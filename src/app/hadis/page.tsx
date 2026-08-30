"use client";

import { useState } from "react";
import { BookText, BookOpen, Search, X, CheckCircle2, Award, User, ChevronLeft, ChevronRight } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import hadisData from "@/data/hadislar.json";

export default function HadisPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBookModal, setSelectedBookModal] = useState<any | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 1;

  const kutubiSitta = [
    { id: "all", title: "Barcha Saralangan Hadislar", author: "Kutubi Sitta to'plami", count: `${hadisData.length} ta saralangan`, desc: "Dasturimizga kiritilgan barcha sahih va mo'tabar hadislar to'plami. Qidiruvsiz to'liq mutolaa qilish uchun kiring." },
    { id: "buxoriy", title: "Sahihi Buxoriy", author: "Imom Muhammad al-Buxoriy", count: "7,275 hadis", desc: "Qur'oni Karimdan keyingi eng ishonchli manba hisoblanuvchi hadislar to'plami." },
    { id: "muslim", title: "Sahihi Muslim", author: "Imom Muslim ibn Hajjoj", count: "9,200 hadis", desc: "Oltin silsilaga kiruvchi eng nufuzli va ishonchli hadis kitoblarining ikkinchisi." },
    { id: "termiziy", title: "Sunani Termiziy", author: "Imom Abu Iso at-Termiziy", count: "3,956 hadis", desc: "Fiqhiy va axloqiy hukmlarni o'zida jamlagan qimmatli hadislar to'plami." },
    { id: "abudovud", title: "Sunani Abu Dovud", author: "Imom Abu Dovud as-Sijistoniy", count: "4,800 hadis", desc: "Asosan fiqh va ahkomlarga taalluqli hadislarni jamlagan mashhur manba." },
    { id: "nasoiy", title: "Sunani Nasoiy", author: "Imom Ahmad an-Nasoiy", count: "5,270 hadis", desc: "Zaif hadislarni qat'iy ajratib, faqat ishonchlilarini saralagan to'plam." },
    { id: "ibnmoja", title: "Sunani Ibn Moja", author: "Imom Ibn Moja al-Qazviniy", count: "4,341 hadis", desc: "Kutubi Sittaning (Olti ishonchli kitobning) so'nggi mo'tabar kitobi." }
  ];

  const searchedHadiths = searchTerm.trim() ? hadisData.filter(h => {
    return h.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
           h.arabic.includes(searchTerm) ||
           h.narrator.toLowerCase().includes(searchTerm.toLowerCase()) ||
           h.chapter.toLowerCase().includes(searchTerm.toLowerCase()) ||
           (h.manba && h.manba.toLowerCase().includes(searchTerm.toLowerCase()));
  }) : [];

  const modalHadiths = selectedBookModal ? hadisData.filter(h => {
    if (selectedBookModal.id === "all") return true;
    return h.book === selectedBookModal.id;
  }) : [];

  const totalPages = Math.ceil(modalHadiths.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentHadiths = modalHadiths.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (newPage: number) => {
    if (newPage > 0 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const openBook = (book: any) => {
    setSelectedBookModal(book);
    setCurrentPage(1);
  };

  return (
    <main className="container mx-auto px-4 py-8 max-w-5xl relative">
      <div className="mb-10 text-center mt-6">
        <div className="w-20 h-20 bg-amber-100 dark:bg-amber-950/40 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-amber-200 dark:border-amber-800 shadow-sm">
          <BookText className="w-10 h-10 text-amber-700 dark:text-amber-400" />
        </div>
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-zinc-900 dark:text-zinc-50 mb-4">
          Kutubi Sitta Hadislari
        </h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto font-medium">
          Payg'ambarimiz (s.a.v) hadislarini izlang yoxud mutolaa qiling. Yoshi ulug'lar uchun maxsus yirik formatli kitob ko'rinishida ishlangan.
        </p>

        <div className="mt-8 relative max-w-xl mx-auto shadow-lg rounded-2xl">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-400 w-6 h-6" />
          <input 
            type="text" 
            placeholder="Mavzu, so'z yoki roviyni qidirish..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-14 pr-6 py-5 rounded-2xl border-2 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/20 text-lg transition-all"
          />
        </div>
      </div>

      {searchTerm.trim() ? (
        <div className="space-y-8 animate-in fade-in">
          <h3 className="font-bold text-xl text-zinc-700 dark:text-zinc-300 px-2 flex items-center gap-3">
            <Search className="w-6 h-6 text-amber-600" />
            Natijalar: {searchedHadiths.length} ta hadis topildi
          </h3>
          
          {searchedHadiths.length > 0 ? (
            searchedHadiths.map((hadith) => (
              <HadithCard key={hadith.id} hadith={hadith} />
            ))
          ) : (
            <div className="text-center py-20 bg-white dark:bg-zinc-900 rounded-3xl border border-dashed border-zinc-300 dark:border-zinc-700 shadow-sm">
              <BookOpen className="w-12 h-12 text-zinc-300 mx-auto mb-4" />
              <p className="text-xl font-medium text-zinc-500">"{searchTerm}" bo'yicha ma'lumot topilmadi.</p>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {kutubiSitta.map((book) => (
            <Card 
              key={book.id} 
              className={`flex flex-col border-2 hover:shadow-2xl transition-all bg-white dark:bg-zinc-900 overflow-hidden cursor-pointer group rounded-3xl ${
                book.id === 'all' 
                  ? 'border-amber-300 dark:border-amber-700 md:col-span-2 bg-gradient-to-br from-amber-50 to-white dark:from-amber-950/20 dark:to-zinc-900 transform md:scale-[1.02]' 
                  : 'border-zinc-100 dark:border-zinc-800 hover:border-amber-400 dark:hover:border-amber-600'
              }`}
              onClick={() => openBook(book)}
            >
              <CardHeader className={`pb-4 border-b ${
                book.id === 'all' 
                  ? 'bg-transparent border-amber-200 dark:border-amber-900/30' 
                  : 'bg-zinc-50 dark:bg-zinc-800/30 border-zinc-100 dark:border-zinc-800'
              }`}>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-2xl font-black text-amber-800 dark:text-amber-400 leading-tight mb-3 flex items-center gap-3">
                    <BookText className={`w-7 h-7 ${book.id === 'all' ? 'text-amber-600' : 'text-amber-500/50 group-hover:text-amber-500 transition-colors'}`} />
                    {book.title}
                  </CardTitle>
                  <span className="text-xs font-black bg-white dark:bg-zinc-950 text-zinc-600 dark:text-zinc-400 px-3 py-1.5 rounded-lg shadow-sm border border-zinc-100 dark:border-zinc-800">
                    {book.count}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-base font-bold text-zinc-700 dark:text-zinc-300 bg-black/5 dark:bg-white/5 w-fit px-3 py-1.5 rounded-lg">
                  <User className="w-4 h-4 text-amber-700 dark:text-amber-500" />
                  {book.author}
                </div>
              </CardHeader>
              <CardContent className="flex-1 pt-6">
                <p className="text-zinc-600 dark:text-zinc-400 text-base leading-relaxed mb-2 font-medium">{book.desc}</p>
              </CardContent>
              <CardFooter className="bg-zinc-50/50 dark:bg-zinc-950/50 pt-4">
                <Button className="w-full h-14 bg-amber-600 hover:bg-amber-700 text-white font-black text-lg rounded-xl flex items-center justify-center gap-3 shadow-md transition-all active:scale-95 group-hover:bg-amber-500">
                   <BookOpen className="w-5 h-5" /> Kitobni ochish
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      {/* FULL SCREEN BOOK READER */}
      {selectedBookModal && (
        <div className="fixed inset-0 z-[100] flex flex-col bg-[#faf8f5] dark:bg-[#0a0a0a] animate-in fade-in slide-in-from-bottom-4">
          
          {/* Header */}
          <div className="flex justify-between items-center p-4 sm:p-6 bg-white dark:bg-zinc-900 border-b-2 border-amber-200 dark:border-zinc-800 shadow-sm z-10 shrink-0">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-amber-100 dark:bg-amber-900/50 flex items-center justify-center border-2 border-amber-300 dark:border-amber-800">
                <BookText className="w-6 h-6 sm:w-8 sm:h-8 text-amber-700 dark:text-amber-400" />
              </div>
              <div>
                <h2 className="text-xl sm:text-3xl font-black text-zinc-900 dark:text-zinc-50">{selectedBookModal.title}</h2>
                <p className="text-sm sm:text-lg font-bold text-zinc-500 mt-1">{selectedBookModal.author}</p>
              </div>
            </div>
            
            <button 
              onClick={() => setSelectedBookModal(null)}
              className="flex items-center gap-2 bg-rose-100 hover:bg-rose-600 text-rose-700 hover:text-white dark:bg-rose-950/50 dark:hover:bg-rose-900 dark:text-rose-400 px-6 py-3 sm:px-8 sm:py-4 rounded-2xl font-black transition-all border-2 border-rose-200 dark:border-rose-900 active:scale-95 shadow-sm"
            >
              <X className="w-6 h-6 sm:w-7 sm:h-7" />
              <span className="hidden sm:inline text-xl">Chiqish</span>
            </button>
          </div>

          {/* Book Content Area */}
          <div className="flex-1 overflow-y-auto pb-40">
            <div className="max-w-5xl mx-auto p-4 sm:p-8 lg:p-12">
              <div className="text-center mb-10">
                <h3 className="font-arabic text-5xl sm:text-7xl text-amber-800/80 dark:text-amber-500/50 mb-6 leading-loose tracking-wide">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</h3>
                <div className="inline-block bg-white dark:bg-zinc-900 text-amber-800 dark:text-amber-300 px-6 py-2 rounded-full border-2 border-amber-200 dark:border-zinc-800 shadow-sm">
                  <p className="text-sm sm:text-base font-black uppercase tracking-widest">
                    Yirik shriftli mutolaa
                  </p>
                </div>
              </div>

              {currentHadiths.length > 0 ? (
                currentHadiths.map((hadith, index) => (
                  <div key={index} className="bg-white dark:bg-[#111111] p-8 sm:p-12 lg:p-16 rounded-[2.5rem] border-2 border-amber-100 dark:border-zinc-800 shadow-2xl relative">
                    
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-amber-600 text-white font-black text-xl sm:text-2xl px-8 py-2 rounded-full border-4 border-[#faf8f5] dark:border-[#0a0a0a] shadow-lg flex items-center gap-2">
                      <BookOpen className="w-6 h-6" /> {hadith.id}-hadis
                    </div>

                    {hadith.arabic && (
                      <>
                        <p className="font-arabic text-4xl sm:text-5xl lg:text-[4rem] text-right text-emerald-950 dark:text-emerald-400 leading-[2.2] sm:leading-[2.2] mb-12 mt-6 drop-shadow-sm" dir="rtl">
                          {hadith.arabic}
                        </p>
                        <hr className="my-10 border-t-4 border-dotted border-amber-200 dark:border-zinc-800" />
                      </>
                    )}
                    
                    <p className="text-3xl sm:text-4xl lg:text-5xl text-zinc-900 dark:text-zinc-100 leading-[1.8] font-bold tracking-tight text-justify">
                      {hadith.text}
                    </p>

                    {hadith.sharh && (
                      <div className="mt-14 p-8 sm:p-12 bg-indigo-50/80 dark:bg-indigo-950/20 border-l-8 border-indigo-600 rounded-3xl relative">
                        <div className="absolute -top-5 left-10 bg-indigo-600 text-white font-black text-lg px-6 py-2 rounded-full shadow-md">
                          Hanafiy Ulamolar Sharhi
                        </div>
                        <p className="text-2xl sm:text-3xl text-zinc-800 dark:text-zinc-300 leading-[1.8] font-semibold mt-4">
                          {hadith.sharh}
                        </p>
                      </div>
                    )}
                    
                    <div className="mt-16 pt-8 border-t-2 border-amber-100 dark:border-zinc-800 flex flex-col sm:flex-row gap-4 justify-between items-center">
                      <div className="flex items-center gap-3 text-xl font-bold text-amber-800 dark:text-amber-500 bg-amber-50 dark:bg-amber-950/40 px-6 py-4 rounded-2xl w-full sm:w-auto justify-center border border-amber-100 dark:border-amber-900/50">
                        <User className="w-7 h-7" /> Roviy: {hadith.narrator}
                      </div>
                      <div className="flex items-center gap-3 text-xl font-bold text-emerald-800 dark:text-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 px-6 py-4 rounded-2xl w-full sm:w-auto justify-center border border-emerald-100 dark:border-emerald-900/50">
                        <CheckCircle2 className="w-7 h-7" /> Manba: {hadith.manba || "Noma'lum"}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-32 bg-white dark:bg-zinc-900 rounded-[3rem] border border-zinc-200 dark:border-zinc-800 shadow-sm">
                  <BookOpen className="w-20 h-20 text-zinc-300 mx-auto mb-6" />
                  <p className="text-3xl text-zinc-500 font-bold">Ushbu kitobga oid hadislar tizimga to'liq kiritilmagan.</p>
                </div>
              )}
            </div>
          </div>

          {/* Fixed Bottom Navigation (Always Visible) */}
          {totalPages > 1 && (
            <div className="absolute bottom-0 left-0 right-0 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-xl border-t-2 border-amber-200 dark:border-zinc-800 p-4 sm:p-6 shadow-[0_-20px_50px_rgba(0,0,0,0.1)] z-20">
              <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
                
                <Button 
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="w-[120px] sm:w-[200px] h-16 sm:h-20 bg-zinc-100 hover:bg-zinc-200 text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800 font-black text-xl sm:text-2xl rounded-2xl sm:rounded-[1.5rem] gap-2 disabled:opacity-30 border-2 border-zinc-200 dark:border-zinc-800 shadow-sm transition-transform active:scale-95"
                >
                  <ChevronLeft className="w-8 h-8 sm:w-10 sm:h-10" /> <span className="hidden sm:inline">Oldingi</span>
                </Button>
                
                <div className="flex flex-col items-center bg-amber-50 dark:bg-amber-950/30 px-6 sm:px-12 py-3 rounded-3xl border-2 border-amber-200 dark:border-amber-900/50">
                  <div className="text-3xl sm:text-4xl font-black text-amber-700 dark:text-amber-500">
                    {currentPage}
                  </div>
                  <div className="text-xs sm:text-sm font-black text-amber-900/50 dark:text-amber-500/50 uppercase tracking-widest mt-1">
                    {totalPages} ta dan
                  </div>
                </div>
                
                <Button 
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="w-[120px] sm:w-[200px] h-16 sm:h-20 bg-amber-600 hover:bg-amber-700 text-white font-black text-xl sm:text-2xl rounded-2xl sm:rounded-[1.5rem] gap-2 disabled:opacity-30 shadow-xl shadow-amber-600/30 transition-transform active:scale-95"
                >
                  <span className="hidden sm:inline">Keyingi</span> <ChevronRight className="w-8 h-8 sm:w-10 sm:h-10" />
                </Button>

              </div>
            </div>
          )}

        </div>
      )}

    </main>
  );
}

function HadithCard({ hadith }: { hadith: any }) {
  return (
    <Card className="border-2 border-zinc-200 dark:border-zinc-800 hover:border-amber-400 dark:hover:border-amber-700 transition-all shadow-md bg-white dark:bg-zinc-900 overflow-hidden rounded-3xl">
      <CardHeader className="pb-4 bg-amber-50/50 dark:bg-amber-950/20 border-b-2 border-amber-100 dark:border-zinc-800 p-5 sm:p-6">
        <div className="flex flex-wrap justify-between items-center gap-3">
          <div className="flex items-center gap-3">
            <span className="bg-amber-600 text-white text-xs font-black px-4 py-1.5 rounded-xl shadow-sm uppercase tracking-wider">
              {hadith.bookName || "Hadis"}
            </span>
            <span className="text-sm font-bold text-zinc-600 dark:text-zinc-400">
              {hadith.chapter}
            </span>
          </div>
          <span className="text-xs font-black text-emerald-700 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950/60 px-4 py-1.5 rounded-full border border-emerald-200 dark:border-emerald-800 flex items-center gap-2 shadow-sm">
            <CheckCircle2 className="w-4 h-4" /> {hadith.grade}
          </span>
        </div>
      </CardHeader>

      <CardContent className="p-5 sm:p-8 space-y-6">
        {hadith.arabic && (
          <div className="p-6 bg-[#faf8f5] dark:bg-zinc-950 rounded-2xl border border-zinc-200 dark:border-zinc-800 text-right shadow-inner">
            <p className="font-arabic text-3xl sm:text-4xl text-emerald-950 dark:text-emerald-400 leading-loose" dir="rtl">
              {hadith.arabic}
            </p>
          </div>
        )}
        <div className="flex items-center gap-2 text-sm font-black text-amber-700 dark:text-amber-500 px-2 bg-amber-50 dark:bg-amber-950/30 w-fit py-2 px-4 rounded-xl border border-amber-100 dark:border-amber-900/50">
          <Award className="w-5 h-5" />
          <span>Sanad / Roviy: {hadith.narrator}</span>
        </div>
        <p className="text-zinc-900 dark:text-zinc-100 text-xl sm:text-2xl leading-relaxed font-bold px-2 text-justify">
          "{hadith.text}"
        </p>

        {hadith.sharh && (
          <div className="mt-6 p-6 bg-indigo-50/70 dark:bg-indigo-950/30 border-l-8 border-indigo-500 rounded-r-2xl">
            <span className="text-sm font-black text-indigo-700 dark:text-indigo-400 uppercase tracking-widest block mb-2">Hanafiy ustozlar sharhi:</span>
            <p className="text-lg text-zinc-800 dark:text-zinc-300 font-semibold leading-relaxed">
              {hadith.sharh}
            </p>
          </div>
        )}

        <div className="pt-6 border-t-2 border-zinc-100 dark:border-zinc-800 flex flex-wrap justify-between items-center gap-2 mt-4">
          <span className="font-bold text-zinc-500 dark:text-zinc-400 flex items-center gap-2 text-sm px-2">
            <BookOpen className="w-5 h-5 text-amber-600" />
            Aniq manba: <b className="text-zinc-800 dark:text-zinc-200 ml-1">{hadith.manba || hadith.source}</b>
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
