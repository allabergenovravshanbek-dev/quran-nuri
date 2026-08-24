"use client";
import { useState } from "react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, BookOpen, Download, UserRound, MapPin, X, ExternalLink } from "lucide-react";
import Link from "next/link";
import ulamalar from "@/data/ulamalar.json";

export default function ScholarDetailPage() {
  const params = useParams();
  const id = params?.id ? String(params.id) : "";
  const [selectedPdf, setSelectedPdf] = useState<string | null>(null);
  
  const ulamo = ulamalar.find((u) => u.id === id);

  if (!ulamo) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <h1 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100">Ulamo topilmadi</h1>
        <Link href="/ulamalar" className="text-emerald-600 hover:underline mt-4">Ortga qaytish</Link>
      </div>
    );
  }

  return (
    <main className="container mx-auto px-4 py-8 max-w-5xl">
      <Link href="/ulamalar" className="inline-flex items-center text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors mb-8 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-4 py-2 rounded-full shadow-sm">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Ulamolar ro'yxatiga qaytish
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* CHAP TOMON: Ulamo Profili */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 shadow-sm text-center">
            <div className="w-24 h-24 bg-emerald-50 dark:bg-emerald-950/40 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-emerald-100 dark:border-emerald-800">
              <UserRound className="w-10 h-10 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">{ulamo.name}</h1>
            <span className="inline-block bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-[11px] uppercase tracking-wider font-bold px-3 py-1 rounded-md border border-emerald-200 dark:border-emerald-800 mb-4">
              {ulamo.category}
            </span>
            
            <Separator className="my-4 dark:border-zinc-800" />
            
            <div className="space-y-4 text-sm text-zinc-600 dark:text-zinc-400 text-left">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-zinc-400 shrink-0" />
                <div>
                  <p className="font-semibold text-zinc-900 dark:text-zinc-100">Hudud / Vatan</p>
                  <p>{ulamo.region}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-3 flex items-center gap-2">
              Tarjimayi holi
            </h3>
            <p className="text-zinc-600 dark:text-zinc-300 text-sm leading-relaxed whitespace-pre-line">
              {ulamo.bio}
            </p>
          </div>
        </div>

        {/* O'NG TOMON: Kitoblar Kutubxonasi */}
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3 mb-6 bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
            <div className="p-2 bg-emerald-100 dark:bg-emerald-950/50 rounded-xl">
              <BookOpen className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-zinc-900 dark:text-zinc-100">Kutubxona</h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Asarlarini elektron shaklda o'qing yoki yuklab oling</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ulamo.books.map((book: any, idx: number) => (
              <Card key={idx} className="flex flex-col border-zinc-200 dark:border-zinc-800 hover:border-emerald-300 dark:hover:border-emerald-700 transition-all shadow-sm hover:shadow-md bg-white dark:bg-zinc-900">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg font-bold text-zinc-900 dark:text-zinc-100 leading-tight">
                    {book.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-3">{book.desc}</p>
                </CardContent>
                <CardFooter className="bg-zinc-50/80 dark:bg-zinc-800/50 pt-3 pb-3 border-t border-zinc-100 dark:border-zinc-800 rounded-b-xl flex gap-2">
                  <Button 
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm gap-2"
                    onClick={() => setSelectedPdf(book.link)}
                  >
                    <BookOpen className="w-4 h-4" />
                    Mutolaa qilish
                  </Button>
                  <a href={book.link} target="_blank" rel="noreferrer">
                    <Button variant="outline" size="icon" title="PDF yuklab olish" className="shrink-0 border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:text-emerald-700">
                      <Download className="w-4 h-4" />
                    </Button>
                  </a>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* PDF O'quvchi Oyna */}
      {selectedPdf && (
        <div className="fixed inset-0 z-50 flex flex-col bg-zinc-950/90 backdrop-blur-sm animate-in fade-in">
          <div className="flex justify-between items-center p-4 bg-zinc-900 text-white border-b border-zinc-800 shadow-lg">
            <div className="flex items-center gap-3">
              <BookOpen className="w-5 h-5 text-emerald-500" />
              <h3 className="font-bold text-lg">Kitob Mutolaasi</h3>
            </div>
            <div className="flex items-center gap-2">
              <a href={selectedPdf} target="_blank" rel="noreferrer" className="text-xs bg-zinc-800 hover:bg-zinc-700 px-3 py-1.5 rounded-lg flex items-center gap-1">
                <ExternalLink className="w-3.5 h-3.5" /> Yangi oynada ochish
              </a>
              <button 
                onClick={() => setSelectedPdf(null)}
                className="bg-zinc-800 hover:bg-rose-600 p-2 rounded-full transition-colors flex items-center gap-2"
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
