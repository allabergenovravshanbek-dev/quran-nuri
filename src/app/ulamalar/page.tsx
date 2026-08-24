"use client";
import { useState } from "react";
import { MapPin, BookOpen, Search, UserRound } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import ulamalar from "@/data/ulamalar.json";

export default function UlamalarPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredUlamolar = ulamalar.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.bio.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.region.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.books.some(b => b.title.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <main className="container mx-auto px-4 py-8 max-w-5xl relative">
      <div className="mb-12 text-center mt-6">
        <div className="w-16 h-16 bg-teal-50 dark:bg-teal-950/40 rounded-full flex items-center justify-center mx-auto mb-4 border border-teal-200 dark:border-teal-800">
          <UserRound className="w-8 h-8 text-teal-600 dark:text-teal-400" />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 mb-3">
          O'rta Osiyo va Islom Ulamolari
        </h1>
        <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto font-medium">
          Buyuk ajdodlarimiz, muhaddislar va allomalarning hayoti hamda ularning yozgan bebaho asarlari bilan tanishing.
        </p>
        
        <div className="mt-8 relative max-w-md mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Olim nomi, hudud yoki asarni qidirish..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredUlamolar.map((ulamo) => (
          <Card key={ulamo.id} className="flex flex-col border-zinc-200 dark:border-zinc-800 hover:border-emerald-400 dark:hover:border-emerald-600 hover:shadow-lg transition-all bg-white dark:bg-zinc-900">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start gap-4 flex-wrap md:flex-nowrap">
                <CardTitle className="text-xl font-bold text-zinc-900 dark:text-zinc-100 leading-tight">
                  {ulamo.name}
                </CardTitle>
                <span className="bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 text-[11px] uppercase tracking-wider font-extrabold px-2.5 py-1 rounded-md border border-emerald-200 dark:border-emerald-800 whitespace-nowrap">
                  {ulamo.category}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 mt-2 font-semibold">
                <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                <span>{ulamo.region}</span>
              </div>
            </CardHeader>
            
            <CardContent className="flex-1 text-zinc-600 dark:text-zinc-300 text-sm leading-relaxed">
              <p>{ulamo.bio}</p>
            </CardContent>
            
            <CardFooter className="bg-zinc-50/80 dark:bg-zinc-800/50 pt-3 pb-3 border-t border-zinc-100 dark:border-zinc-800 rounded-b-xl flex justify-between items-center">
              <div className="text-xs text-zinc-500 dark:text-zinc-400 font-bold bg-white dark:bg-zinc-900 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700">
                📚 {ulamo.booksCount}
              </div>
              <Link href={`/ulamalar/${ulamo.id}`}>
                <Button 
                  variant="default" 
                  size="sm"
                  className="gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm"
                >
                  <BookOpen className="w-4 h-4" />
                  Batafsil mutolaa
                </Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>

      {filteredUlamolar.length === 0 && (
        <div className="text-center py-16 text-zinc-500 dark:text-zinc-400 bg-white dark:bg-zinc-900 rounded-3xl border border-dashed border-zinc-200 dark:border-zinc-800">
          "{searchTerm}" bo'yicha hech qanday alloma topilmadi.
        </div>
      )}
    </main>
  );
}
