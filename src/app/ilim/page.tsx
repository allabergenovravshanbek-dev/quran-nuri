"use client";
import { useState } from "react";
import { GraduationCap, Book, PenTool, Library, BookOpen, X, ChevronRight, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ilimData from "@/data/ilim.json";

export default function IlimPage() {
  const [activeTab, setActiveTab] = useState("aqida");
  const [selectedLesson, setSelectedLesson] = useState<any | null>(null);

  const categories = [
    { id: "aqida", label: "Aqida darslari", icon: <Book className="w-5 h-5" /> },
    { id: "fiqh", label: "Fiqh va Ibadat", icon: <PenTool className="w-5 h-5" /> },
    { id: "siyrat", label: "Siyrat (Tarix)", icon: <Library className="w-5 h-5" /> },
  ];

  const filteredData = ilimData.filter((item) => item.category === activeTab);

  return (
    <main className="container mx-auto px-4 py-12 max-w-5xl relative">
      <div className="text-center mb-10">
        <div className="w-16 h-16 bg-purple-50 dark:bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-4 border border-purple-100 dark:border-purple-800">
          <GraduationCap className="w-8 h-8 text-purple-600 dark:text-purple-400" />
        </div>
        <h1 className="text-4xl font-extrabold text-zinc-900 dark:text-zinc-50 mb-4">Islomiy Ilmlar</h1>
        <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
          Dinga doir barcha zaruriy ilmlarni to'g'ri va ishonchli manbalardan o'rganing. Kategoriyani tanlab o'zingizga kerakli darsliklarni mutolaa qiling.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveTab(cat.id)}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all ${
              activeTab === cat.id
                ? "bg-purple-600 text-white shadow-md shadow-purple-200 dark:shadow-purple-900"
                : "bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 hover:border-purple-300 dark:hover:border-purple-700"
            }`}
          >
            {cat.icon}
            {cat.label}
          </button>
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredData.map((item) => (
          <Card 
            key={item.id} 
            className="flex flex-col border-purple-100 dark:border-purple-900/50 shadow-sm hover:shadow-md hover:border-purple-300 dark:hover:border-purple-700 transition-all cursor-pointer group bg-white dark:bg-zinc-900"
            onClick={() => setSelectedLesson(item)}
          >
            <CardHeader className="pb-3 bg-purple-50/50 dark:bg-purple-900/10 border-b border-purple-50 dark:border-purple-900/20">
              <CardTitle className="text-lg font-bold text-zinc-800 dark:text-zinc-100 flex items-start gap-2 leading-tight">
                <BookOpen className="w-5 h-5 text-purple-500 shrink-0 mt-0.5" />
                {item.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4 flex-1">
              <p className="font-medium text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">{item.desc}</p>
            </CardContent>
            <CardFooter className="pt-0 pb-4">
              <div className="w-full flex items-center justify-between text-purple-600 dark:text-purple-400 font-bold text-sm group-hover:text-purple-700 dark:group-hover:text-purple-300">
                <span>To'liq o'qish</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
      
      {filteredData.length === 0 && (
        <div className="text-center text-zinc-500 dark:text-zinc-400 py-12 bg-white dark:bg-zinc-900 rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 mt-6">
          Tez orada ushbu bo'limga yangi darsliklar qo'shiladi...
        </div>
      )}

      {/* Lesson Reading Modal */}
      {selectedLesson && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-zinc-950 w-full max-w-2xl rounded-3xl shadow-2xl flex flex-col max-h-[85vh] overflow-hidden border border-zinc-200 dark:border-zinc-800 animate-in fade-in zoom-in-95 duration-200">
            <div className="p-4 md:p-6 border-b border-zinc-100 dark:border-zinc-800 flex justify-between items-center bg-purple-50 dark:bg-purple-900/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/50 rounded-full flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-50 leading-tight">
                  {selectedLesson.title}
                </h3>
              </div>
              <button onClick={() => setSelectedLesson(null)} className="p-2 bg-white dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-full transition-colors text-zinc-600 dark:text-zinc-300 shrink-0">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-white dark:bg-zinc-950">
              <div className="bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800 rounded-xl p-5 text-zinc-700 dark:text-zinc-300 font-medium italic border-l-4 border-l-purple-500">
                {selectedLesson.desc}
              </div>

              <div className="prose dark:prose-invert prose-purple max-w-none">
                <p className="text-zinc-800 dark:text-zinc-200 text-lg leading-relaxed font-medium">
                  {selectedLesson.content}
                </p>
              </div>
            </div>

            <div className="p-4 md:p-6 border-t border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 flex justify-end">
              <Button onClick={() => setSelectedLesson(null)} className="bg-purple-600 hover:bg-purple-700 text-white px-8 rounded-full font-bold">
                Tushunarli
              </Button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
