"use client";
import { useState, useRef, useEffect } from "react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { 
  Play, 
  Pause, 
  BookOpen, 
  ArrowLeft, 
  Headphones, 
  Loader2, 
  Eye, 
  EyeOff, 
  RotateCcw, 
  Sparkles, 
  Volume2, 
  BookText, 
  CheckCircle2, 
  Info,
  Layers,
  Flame,
  ChevronRight,
  Share2
} from "lucide-react";
import Link from "next/link";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getAyahTafsir, surahMetaDatabase } from "@/data/tafsir_data";

export default function SurahReader() {
  const params = useParams();
  const id = params?.id ? String(params.id) : "1";
  
  const [playingAyah, setPlayingAyah] = useState<number | null>(null); 
  const [selectedQari, setSelectedQari] = useState<string>("ar.alafasy");
  const [ayahs, setAyahs] = useState<any[]>([]);
  const [surahName, setSurahName] = useState("Yuklanmoqda...");
  const [surahArabicName, setSurahArabicName] = useState("");
  const [surahInfo, setSurahInfo] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  
  // Yodlash (Hifz) Rejimi holatlari
  const [isHifzMode, setIsHifzMode] = useState<boolean>(false);
  const [hifzType, setHifzType] = useState<'hide-arabic' | 'hide-translation' | 'hide-both'>('hide-arabic');
  const [revealedAyahs, setRevealedAyahs] = useState<Record<number, boolean>>({});
  const [repeatCount, setRepeatCount] = useState<number>(1);
  const [currentRepeat, setCurrentRepeat] = useState<number>(1);
  
  // Tafsir modali uchun tanlangan oyat
  const [selectedAyahForTafsir, setSelectedAyahForTafsir] = useState<any | null>(null);
  const [selectedAyahForHadith, setSelectedAyahForHadith] = useState<any | null>(null);

  // Audio boshqaruvi
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [audioProgress, setAudioProgress] = useState<number>(0);
  const [audioDuration, setAudioDuration] = useState<number>(0);
  const [audioCurrentTime, setAudioCurrentTime] = useState<number>(0);

  // Qorilar ro'yxati (Aniq va to'g'ri ismlar bilan)
  const qaris = [
    { id: "ar.alafasy", name: "Mishari Rashid Al-Afasiy" },
    { id: "ar.abdurrahmaansudais", name: "Abdurahmon As-Sudays (Haram imomi)" },
    { id: "ar.abdulsamad", name: "Abdulbasit Abdussamad (Misr)" },
    { id: "ar.mahermuaiqly", name: "Maher Al-Muayqliy (Makka imomi)" },
    { id: "ar.hudhaify", name: "Ali Al-Huzayfiy (Madina imomi)" },
    { id: "ar.muhammadayyoub", name: "Muhammad Ayyub (Madina)" },
    { id: "ar.minshawi", name: "Muhammad Siddiq Al-Minshaviy" },
    { id: "ar.shaatree", name: "Abu Bakr Ash-Shatriy" },
    { id: "ar.saoodshuraym", name: "Saud Ash-Shuraym" }
  ];

  // Sura va Oyatlar ma'lumotlarini yuklash
  useEffect(() => {
    async function fetchSurah() {
      if (!id) return;
      setIsLoading(true);
      try {
        // Arabcha matn
        const resAr = await fetch(`https://api.alquran.cloud/v1/surah/${id}`);
        const dataAr = await resAr.json();
        
        // O'zbekcha tarjima (Shayx Muhammad Sodiq Muhammad Yusuf)
        const resUz = await fetch(`https://api.alquran.cloud/v1/surah/${id}/uz.sodik`);
        const dataUz = await resUz.json();
        
        if (dataAr.data && dataUz.data && Array.isArray(dataAr.data.ayahs)) {
          setSurahName(dataAr.data.englishName);
          setSurahArabicName(dataAr.data.name);
          setSurahInfo(`${dataAr.data.englishNameTranslation} • ${dataAr.data.numberOfAyahs} oyat • ${dataAr.data.revelationType === 'Meccan' ? 'Makkiy' : 'Madaniy'}`);
          
          const formattedAyahs = dataAr.data.ayahs.map((ayah: any, index: number) => ({
            id: ayah.number, // Global oyat raqami (Audio CDN uchun)
            number: ayah.numberInSurah, // Suradagi raqami
            arabic: ayah.text,
            translation: dataUz.data.ayahs[index]?.text || "Tarjima yuklanmadi"
          }));
          
          setAyahs(formattedAyahs);
        } else {
          setSurahName("Xatolik");
          setSurahInfo("Ma'lumot topilmadi");
        }
      } catch (error) {
        console.error("Sura yuklashda xatolik:", error);
        setSurahName("Aloqa xatoligi");
      } finally {
        setIsLoading(false);
      }
    }
    fetchSurah();
  }, [id]);

  const ayahsRef = useRef<any[]>([]);
  useEffect(() => { ayahsRef.current = ayahs; }, [ayahs]);

  const qariRef = useRef<string>(selectedQari);
  useEffect(() => { qariRef.current = selectedQari; }, [selectedQari]);

  const repeatCountRef = useRef<number>(repeatCount);
  useEffect(() => { repeatCountRef.current = repeatCount; }, [repeatCount]);

  const currentRepeatRef = useRef<number>(currentRepeat);
  useEffect(() => { currentRepeatRef.current = currentRepeat; }, [currentRepeat]);

  // Audio ijrosi va ketma-ket o'qish (Auto-scroll & Loop qo'llab-quvvatlanadi)
  const playAudio = (ayahId: number) => {
    if (audioRef.current) {
      audioRef.current.pause();
    }

    const newAudio = new Audio(`https://cdn.islamic.network/quran/audio/128/${qariRef.current}/${ayahId}.mp3`);
    
    newAudio.ontimeupdate = () => {
      if (newAudio.duration) {
        setAudioProgress((newAudio.currentTime / newAudio.duration) * 100);
        setAudioCurrentTime(newAudio.currentTime);
        setAudioDuration(newAudio.duration);
      }
    };

    newAudio.play().catch(e => console.log("Audio o'qishda xatolik:", e));
    audioRef.current = newAudio;
    setPlayingAyah(ayahId);

    // O'qilayotgan qismga silliq scroll qilish
    const activeElem = document.getElementById(`ayah-card-${ayahId}`);
    if (activeElem) {
      activeElem.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    
    newAudio.onended = () => {
      // Repeat / Loop tekshiruvi
      if (currentRepeatRef.current < repeatCountRef.current) {
        setCurrentRepeat(prev => prev + 1);
        playAudio(ayahId); // Shu oyatni qayta o'qish
        return;
      }

      // Keyingi takrorlanishlar uchun hisoblagichni tiklash
      setCurrentRepeat(1);

      // Ketma-ket keyingi oyatga o'tish
      const currentIndex = ayahsRef.current.findIndex(a => a.id === ayahId);
      if (currentIndex !== -1 && currentIndex < ayahsRef.current.length - 1) {
        const nextAyahId = ayahsRef.current[currentIndex + 1].id;
        playAudio(nextAyahId);
      } else {
        setPlayingAyah(null); // Sura yakunlandi
      }
    };
  };

  const togglePlay = (ayahId: number) => {
    if (playingAyah === ayahId) {
      audioRef.current?.pause();
      setPlayingAyah(null);
    } else {
      setCurrentRepeat(1);
      playAudio(ayahId);
    }
  };

  // Component yopilganda audioni to'xtatish
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  // Yodlash rejimida ma'lum oyatni ochish/ko'rish (Toggle reveal)
  const toggleRevealAyah = (ayahId: number) => {
    setRevealedAyahs(prev => ({
      ...prev,
      [ayahId]: !prev[ayahId]
    }));
  };

  // Barchasini ochish / yashirish
  const toggleAllHifz = (reveal: boolean) => {
    const updated: Record<number, boolean> = {};
    ayahs.forEach(a => { updated[a.id] = reveal; });
    setRevealedAyahs(updated);
  };

  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return "00:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const surahNum = parseInt(id) || 1;
  const surahMeta = surahMetaDatabase[surahNum];

  return (
    <main className="container mx-auto px-4 py-8 max-w-4xl pb-48">
      {/* Yuqori navigatsiya */}
      <div className="flex justify-between items-center mb-6">
        <Link href="/quran" className="inline-flex items-center text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-4 py-2 rounded-full shadow-sm transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Suralar ro'yxatiga qaytish
        </Link>
        <span className="text-xs font-bold text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded-full">
          {surahNum}-sura / 114
        </span>
      </div>
      
      {/* Sura Sarlavhasi (Bismillah bilan) va Hifz Paneli */}
      <div className="text-center mb-8 bg-gradient-to-b from-emerald-50 via-white to-white dark:from-emerald-950/40 dark:via-zinc-900 dark:to-zinc-900 py-10 px-6 rounded-3xl border border-emerald-200 dark:border-emerald-900 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-emerald-400 via-teal-500 to-emerald-600"></div>
        
        {/* Yuqori o'ng burchakdagi qulayliklar */}
        <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2 mb-4 sm:mb-0 sm:absolute sm:top-5 sm:right-5">
          {/* Yodlash (Hifz) Rejimi Tugmasi */}
          <button 
            onClick={() => setIsHifzMode(!isHifzMode)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all shadow-sm ${
              isHifzMode 
                ? "bg-purple-600 text-white shadow-purple-200 dark:shadow-purple-900 scale-105" 
                : "bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700 hover:border-purple-300"
            }`}
          >
            {isHifzMode ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4 text-purple-600" />}
            <span>{isHifzMode ? "Yodlash rejimi: YONIQ" : "Yodlash rejimi"}</span>
          </button>
        </div>

        <div className="mt-2">
          <span className="text-3xl sm:text-4xl font-arabic text-emerald-800 dark:text-emerald-400 block mb-2">{surahArabicName}</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-zinc-50 mb-2 tracking-tight">{surahName}</h1>
          <p className="text-zinc-500 dark:text-zinc-400 mb-6 font-medium uppercase tracking-wider text-xs">{surahInfo}</p>
        </div>

        {/* Bismillah (Tavba surasidan tashqari) */}
        {surahNum !== 9 && (
          <h2 className="text-3xl sm:text-4xl font-arabic text-emerald-900 dark:text-emerald-300 leading-loose">
            بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
          </h2>
        )}
      </div>

      {/* Yodlash (Hifz) Boshqaruv Paneli (Agar yoqilgan bo'lsa) */}
      {isHifzMode && (
        <div className="mb-8 p-5 bg-purple-50 dark:bg-purple-950/40 border-2 border-purple-200 dark:border-purple-800 rounded-3xl animate-in fade-in slide-in-from-top-4 duration-300 shadow-sm">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-600 text-white rounded-2xl flex items-center justify-center font-bold">
                <Flame className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-zinc-900 dark:text-zinc-100 text-base">Yodlash va O'zini Tekshirish Rejimi</h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400">Yashirilgan matn ustiga bosib ko'rishingiz va o'zingizni tekshirishingiz mumkin.</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select 
                value={hifzType}
                onChange={(e: any) => setHifzType(e.target.value)}
                className="bg-white dark:bg-zinc-900 text-xs font-bold text-zinc-800 dark:text-zinc-200 border border-purple-200 dark:border-purple-700 rounded-xl px-3 py-2 outline-none cursor-pointer"
              >
                <option value="hide-arabic">Arabchasini yashirish</option>
                <option value="hide-translation">Tarjimasini yashirish</option>
                <option value="hide-both">Ikkalasini ham yashirish</option>
              </select>

              <Button 
                variant="outline" 
                size="sm"
                onClick={() => toggleAllHifz(true)}
                className="text-xs font-bold bg-white dark:bg-zinc-900 border-purple-200 text-purple-700 dark:text-purple-300 hover:bg-purple-100"
              >
                <Eye className="w-3.5 h-3.5 mr-1" /> Hammasini ochish
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => toggleAllHifz(false)}
                className="text-xs font-bold bg-white dark:bg-zinc-900 border-purple-200 text-purple-700 dark:text-purple-300 hover:bg-purple-100"
              >
                <EyeOff className="w-3.5 h-3.5 mr-1" /> Hammasini berkitish
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* OYATLAR RO'YXATI */}
      <div className="space-y-6">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 text-emerald-600 dark:text-emerald-400">
            <Loader2 className="w-12 h-12 animate-spin mb-4" />
            <p className="font-bold text-lg">Muborak oyatlar yuklanmoqda...</p>
          </div>
        ) : (
          ayahs.map((ayah) => {
            const isPlaying = playingAyah === ayah.id;
            const isRevealed = revealedAyahs[ayah.id] || false;

            // Hifz rejimida xiralashtirish (blur) logikasi
            const blurArabic = isHifzMode && !isRevealed && (hifzType === 'hide-arabic' || hifzType === 'hide-both');
            const blurTranslation = isHifzMode && !isRevealed && (hifzType === 'hide-translation' || hifzType === 'hide-both');

            return (
              <div 
                key={ayah.id} 
                id={`ayah-card-${ayah.id}`}
                className={`p-6 md:p-8 rounded-3xl transition-all duration-500 border relative ${
                  isPlaying 
                    ? 'bg-emerald-50/90 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-500 shadow-[0_10px_35px_rgba(16,185,129,0.22)] scale-[1.015] ring-2 ring-emerald-400/50' 
                    : 'bg-white dark:bg-zinc-900 border-zinc-200/80 dark:border-zinc-800 hover:border-emerald-300 dark:hover:border-emerald-700 shadow-sm'
                }`}
              >
                {/* Ijro etilayotgan qatordagi indikator badge */}
                {isPlaying && (
                  <div className="absolute -top-3 left-6 bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-[11px] font-extrabold px-3 py-0.5 rounded-full shadow-md flex items-center gap-1.5 uppercase tracking-wider animate-pulse">
                    <Headphones className="w-3 h-3" /> Hozir o'qilmoqda ({ayah.number}-oyat)
                  </div>
                )}

                {/* Arabcha matn va Oyat raqami */}
                <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-8 mt-1">
                  <div className={`w-11 h-11 shrink-0 rounded-2xl flex items-center justify-center font-extrabold text-sm shadow-sm transition-colors ${
                    isPlaying 
                      ? 'bg-emerald-600 text-white shadow-emerald-200 dark:shadow-emerald-900' 
                      : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700'
                  }`}>
                    {ayah.number}
                  </div>
                  
                  <div 
                    onClick={() => isHifzMode && toggleRevealAyah(ayah.id)}
                    className={`text-3xl md:text-5xl leading-[2.0] md:leading-[2.2] font-arabic text-right w-full transition-all select-none ${
                      isPlaying ? 'text-emerald-950 dark:text-emerald-200 font-bold' : 'text-zinc-900 dark:text-zinc-100'
                    } ${blurArabic ? 'filter blur-md opacity-40 cursor-pointer hover:opacity-70' : ''}`} 
                    dir="rtl"
                  >
                    {ayah.arabic}
                  </div>
                </div>

                {blurArabic && (
                  <div className="text-center -mt-4 mb-4">
                    <button 
                      onClick={() => toggleRevealAyah(ayah.id)}
                      className="text-xs font-bold text-purple-700 dark:text-purple-400 bg-purple-100 dark:bg-purple-900/40 hover:bg-purple-200 px-3 py-1 rounded-full transition-colors inline-flex items-center gap-1"
                    >
                      <Eye className="w-3.5 h-3.5" /> Arabcha matnni ochish
                    </button>
                  </div>
                )}
                
                {/* O'zbekcha Tarjima */}
                <div className="mb-6">
                  <div 
                    onClick={() => isHifzMode && toggleRevealAyah(ayah.id)}
                    className={`text-lg md:text-xl text-zinc-700 dark:text-zinc-300 leading-relaxed font-medium transition-all ${
                      blurTranslation ? 'filter blur-md opacity-40 cursor-pointer hover:opacity-70 select-none' : ''
                    }`}
                  >
                    {ayah.translation}
                  </div>
                  {blurTranslation && (
                    <div className="text-left mt-2">
                      <button 
                        onClick={() => toggleRevealAyah(ayah.id)}
                        className="text-xs font-bold text-purple-700 dark:text-purple-400 bg-purple-100 dark:bg-purple-900/40 hover:bg-purple-200 px-3 py-1 rounded-full transition-colors inline-flex items-center gap-1"
                      >
                        <Eye className="w-3.5 h-3.5" /> Tarjimani ochish
                      </button>
                    </div>
                  )}
                </div>
                
                {/* Pastki Harakatlar Paneli (Tafsir, Hadis, Tinglash) */}
                <div className="flex flex-wrap gap-3 items-center justify-between border-t border-zinc-100 dark:border-zinc-800 pt-4 mt-2">
                  <div className="flex flex-wrap gap-2">
                    
                    {/* TAFSIR TUGMASI (To'liq ishlaydigan) */}
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => setSelectedAyahForTafsir(ayah)}
                          className="font-bold text-xs gap-1.5 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 dark:hover:bg-emerald-900/50"
                        >
                          <BookOpen className="w-4 h-4 text-emerald-600" /> Tafsir o'qish
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-3xl max-h-[85vh] flex flex-col p-0 overflow-hidden bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800">
                        <DialogHeader className="p-6 pb-4 border-b border-zinc-100 dark:border-zinc-800 bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/40 dark:to-zinc-900">
                          <DialogTitle className="text-2xl font-extrabold flex items-center justify-between text-zinc-900 dark:text-zinc-50">
                            <span>{surahName} tafsiri</span>
                            <span className="text-emerald-600 dark:text-emerald-400 font-arabic text-3xl">{ayah.number}-oyat</span>
                          </DialogTitle>
                          <DialogDescription className="text-zinc-600 dark:text-zinc-400">
                            Shayx Muhammad Sodiq Muhammad Yusuf (Tafsiri Hilol) va ishonchli manbalar asosida
                          </DialogDescription>
                        </DialogHeader>
                        
                        {(() => {
                          const tafsir = getAyahTafsir(surahNum, ayah.number, ayah.arabic, ayah.translation, surahName);
                          return (
                            <div className="flex-1 overflow-y-auto p-6 space-y-6">
                              {/* Arabcha va Tarjima Bloki */}
                              <div className="p-5 bg-zinc-50 dark:bg-zinc-900/60 rounded-2xl border border-zinc-200 dark:border-zinc-800">
                                <p className="font-arabic text-3xl text-right mb-4 text-emerald-900 dark:text-emerald-300 leading-loose" dir="rtl">{ayah.arabic}</p>
                                <hr className="my-3 border-zinc-200 dark:border-zinc-700" />
                                <p className="text-zinc-800 dark:text-zinc-200 text-lg font-medium leading-relaxed">{ayah.translation}</p>
                              </div>

                              {/* Tafsir Tablari */}
                              <Tabs defaultValue="hilol" className="w-full">
                                <TabsList className="grid grid-cols-3 bg-zinc-100 dark:bg-zinc-800 p-1 rounded-xl">
                                  <TabsTrigger value="hilol" className="font-bold text-xs sm:text-sm">Tafsiri Hilol</TabsTrigger>
                                  <TabsTrigger value="mansur" className="font-bold text-xs sm:text-sm">Alouddin Mansur</TabsTrigger>
                                  <TabsTrigger value="ibnkasir" className="font-bold text-xs sm:text-sm">Ibn Kasir</TabsTrigger>
                                </TabsList>

                                <TabsContent value="hilol" className="mt-4 space-y-4">
                                  <div className="p-4 bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/60 rounded-xl text-zinc-800 dark:text-zinc-200 text-base leading-relaxed">
                                    <div className="flex items-center gap-2 font-bold text-emerald-700 dark:text-emerald-400 mb-2">
                                      <BookOpen className="w-4 h-4" /> Shayx Muhammad Sodiq Muhammad Yusuf
                                    </div>
                                    <p>{tafsir.hilolTafsir}</p>
                                  </div>
                                  {tafsir.sababiNuzul && (
                                    <div className="p-4 bg-blue-50/60 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800/60 rounded-xl text-zinc-700 dark:text-zinc-300 text-sm">
                                      <span className="font-bold text-blue-700 dark:text-blue-400 block mb-1">📖 Nozil bo'lish sababi (Sababi nuzul):</span>
                                      {tafsir.sababiNuzul}
                                    </div>
                                  )}
                                </TabsContent>

                                <TabsContent value="mansur" className="mt-4">
                                  <div className="p-4 bg-teal-50/60 dark:bg-teal-950/20 border border-teal-200 dark:border-teal-800/60 rounded-xl text-zinc-800 dark:text-zinc-200 text-base leading-relaxed">
                                    <div className="flex items-center gap-2 font-bold text-teal-700 dark:text-teal-400 mb-2">
                                      <BookText className="w-4 h-4" /> Shayx Alouddin Mansur tafsiri
                                    </div>
                                    <p>{tafsir.mansurTafsir}</p>
                                  </div>
                                </TabsContent>

                                <TabsContent value="ibnkasir" className="mt-4">
                                  <div className="p-4 bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/60 rounded-xl text-zinc-800 dark:text-zinc-200 text-base leading-relaxed">
                                    <div className="flex items-center gap-2 font-bold text-amber-700 dark:text-amber-400 mb-2">
                                      <BookOpen className="w-4 h-4" /> Hofiz Imom Ibn Kasir tafsiri
                                    </div>
                                    <p>{tafsir.ibnKasirTafsir}</p>
                                  </div>
                                </TabsContent>
                              </Tabs>
                            </div>
                          );
                        })()}
                      </DialogContent>
                    </Dialog>

                    {/* HADISLAR TUGMASI */}
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="font-bold text-xs gap-1.5 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-900/50"
                        >
                          <BookText className="w-4 h-4 text-blue-600" /> Hadislar
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl max-h-[80vh] flex flex-col p-0 overflow-hidden bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800">
                        <DialogHeader className="p-6 pb-4 border-b border-zinc-100 dark:border-zinc-800 bg-blue-50/60 dark:bg-blue-950/40">
                          <DialogTitle className="text-xl font-bold flex items-center gap-2 text-zinc-900 dark:text-zinc-100">
                            {surahName} surasiga oid Hadislar
                          </DialogTitle>
                          <DialogDescription className="text-zinc-600 dark:text-zinc-400">
                            Sahihi Buxoriy, Sahihi Muslim va Sunani Termiziy manbalari
                          </DialogDescription>
                        </DialogHeader>
                        
                        {(() => {
                          const tafsir = getAyahTafsir(surahNum, ayah.number, ayah.arabic, ayah.translation, surahName);
                          return (
                            <div className="flex-1 overflow-y-auto p-6 space-y-4">
                              {tafsir.hadislar?.map((h, hIdx) => (
                                <div key={hIdx} className="p-5 bg-zinc-50 dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-2">
                                  <p className="text-zinc-800 dark:text-zinc-200 font-medium text-base leading-relaxed">
                                    "{h.text}"
                                  </p>
                                  <div className="flex justify-end">
                                    <span className="text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-3 py-1 rounded-full border border-blue-200 dark:border-blue-800">
                                      {h.manba}
                                    </span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          );
                        })()}
                      </DialogContent>
                    </Dialog>
                  </div>
                  
                  {/* Tinglash / To'xtatish Tugmasi */}
                  <Button 
                    variant={isPlaying ? "default" : "secondary"}
                    size="sm" 
                    className={`gap-2 font-bold px-4 transition-all ${
                      isPlaying 
                        ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-200 dark:shadow-emerald-950' 
                        : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                    }`}
                    onClick={() => togglePlay(ayah.id)}
                  >
                    {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                    {isPlaying ? "To'xtatish" : "Tinglash"}
                  </Button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Sticky Global Audio Player (Mukammallashtirilgan Audio Bar) */}
      <div className="fixed bottom-0 left-0 w-full bg-white/95 dark:bg-zinc-950/95 backdrop-blur-xl border-t border-zinc-200 dark:border-zinc-800 p-3 md:p-4 shadow-[0_-10px_40px_rgba(0,0,0,0.12)] z-50 transition-colors">
         <div className="container max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
            
            {/* Chap tomon: Qori va Oyat ma'lumoti */}
            <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-start">
               <div className="flex items-center gap-3">
                 <div className={`w-11 h-11 rounded-full flex items-center justify-center relative shrink-0 transition-colors ${
                   playingAyah ? 'bg-emerald-600 text-white' : 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400'
                 }`}>
                   <Headphones className="w-5 h-5 relative z-10" />
                   {playingAyah && <div className="absolute inset-0 bg-emerald-400 rounded-full animate-ping opacity-30"></div>}
                 </div>
                 <div className="flex flex-col">
                   <select 
                     className="bg-white dark:bg-zinc-900 border border-emerald-300 dark:border-emerald-800 shadow-sm rounded-lg px-2.5 py-1.5 font-bold text-zinc-900 dark:text-zinc-100 text-xs sm:text-sm outline-none cursor-pointer hover:bg-emerald-50 dark:hover:bg-zinc-800 transition-colors w-full max-w-[210px] sm:max-w-xs"
                     value={selectedQari}
                     onChange={(e) => {
                       setSelectedQari(e.target.value);
                       if (playingAyah) {
                         audioRef.current?.pause();
                         setPlayingAyah(null);
                       }
                     }}
                   >
                     {qaris.map(q => (
                       <option key={q.id} value={q.id}>{q.name}</option>
                     ))}
                   </select>
                   <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold mt-0.5">
                     {surahName} • {playingAyah ? `${ayahs.find(a => a.id === playingAyah)?.number || 1}-oyat` : 'Ijroga tayyor'}
                     {repeatCount > 1 && ` (Qaytarish: ${currentRepeat}/${repeatCount})`}
                   </p>
                 </div>
               </div>
               
               {/* Mobile Play Tugmasi */}
               <Button 
                 variant="default" 
                 size="icon" 
                 className="md:hidden rounded-full w-11 h-11 bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shrink-0"
                 onClick={() => {
                   if (playingAyah) togglePlay(playingAyah);
                   else togglePlay(ayahs[0]?.id || 1);
                 }}
               >
                 {playingAyah ? <Pause className="w-5 h-5 fill-current"/> : <Play className="w-5 h-5 fill-current ml-0.5"/>}
               </Button>
            </div>
            
            {/* O'ng tomon: Boshqaruv elementlari (Hifz Loop va Audio Progress) */}
            <div className="hidden md:flex items-center gap-4 shrink-0">
               {/* Hifz Takrorlash (Loop) sozlamasi */}
               <div className="flex items-center gap-1.5 bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-800">
                 <RotateCcw className="w-3.5 h-3.5 text-zinc-500" />
                 <span className="text-xs font-bold text-zinc-600 dark:text-zinc-300">Takror:</span>
                 <select 
                   value={repeatCount}
                   onChange={(e) => setRepeatCount(Number(e.target.value))}
                   className="bg-transparent text-xs font-extrabold text-emerald-600 dark:text-emerald-400 outline-none cursor-pointer"
                 >
                   <option value={1}>1x</option>
                   <option value={3}>3x</option>
                   <option value={5}>5x</option>
                   <option value={10}>10x</option>
                 </select>
               </div>
               
               {/* Audio progress bar */}
               <div className="flex items-center gap-2">
                 <span className="text-[11px] font-bold text-zinc-400 w-10 text-right">{formatTime(audioCurrentTime)}</span>
                 <div className="w-36 h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden relative">
                   <div 
                     className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-150"
                     style={{ width: `${audioProgress}%` }}
                   ></div>
                 </div>
                 <span className="text-[11px] font-bold text-zinc-400 w-10">{formatTime(audioDuration)}</span>
               </div>

               {/* Asosiy Play Tugmasi */}
               <Button 
                 variant="default" 
                 size="icon" 
                 className="rounded-full w-12 h-12 bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-200 dark:shadow-emerald-950 transition-transform active:scale-95"
                 onClick={() => {
                   if (playingAyah) togglePlay(playingAyah);
                   else togglePlay(ayahs[0]?.id || 1);
                 }}
               >
                 {playingAyah ? <Pause className="w-5 h-5 fill-current"/> : <Play className="w-5 h-5 fill-current ml-0.5"/>}
               </Button>
            </div>
         </div>
      </div>
    </main>
  );
}
