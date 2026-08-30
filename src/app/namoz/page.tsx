"use client";
import { useState, useEffect } from "react";
import { useLang } from "@/context/LanguageContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Droplets, BookOpen, Clock, Heart, CalendarDays, ImageIcon, ChevronLeft, ChevronRight } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function NamozPage() {
  const { lang } = useLang();
  const [activeSlide, setActiveSlide] = useState(0);

  // 5 vaqt namoz rakatlari jadvali
  const prayerSchedule = [
    { name: "Bomdod", sunnat1: "2 rakat", farz: "2 rakat", sunnat2: "-", vitr: "-", total: "4 rakat", desc: "Tong otgandan to quyosh chiqqunga qadar" },
    { name: "Peshin", sunnat1: "4 rakat", farz: "4 rakat", sunnat2: "2 rakat", vitr: "-", total: "10 rakat", desc: "Quyosh qiyomdan og'gandan to narsalarning soyasi o'z bo'yiga teng bo'lguncha" },
    { name: "Asr", sunnat1: "-", farz: "4 rakat", sunnat2: "-", vitr: "-", total: "4 rakat", desc: "Quyosh botishiga 40 daqiqa qolguncha" },
    { name: "Shom", sunnat1: "-", farz: "3 rakat", sunnat2: "2 rakat", vitr: "-", total: "5 rakat", desc: "Quyosh botgandan to qorong'ulik tushguncha" },
    { name: "Xufton", sunnat1: "4 rakat (mustahab)", farz: "4 rakat", sunnat2: "2 rakat", vitr: "3 rakat (vojib)", total: "13 rakat", desc: "Qorong'ulik tushgandan to tong otguncha" }
  ];

  const hijriMonths = [
    { 
      name: "Umumiy Hijriy Yil Taqvimi", 
      desc: "Islomiy yildagi 12 oy va muhim sanalar. Hijriy yil qamariy (oy) taqvimiga asoslangan bo'lib, har yili 10-11 kun erta keladi.", 
      color: "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 border-indigo-200 dark:border-indigo-800" 
    },
    { 
      name: "Ramazon Oyi Taqvimi", 
      desc: "Ro'za tutish, saxarlik va iftorlik vaqtlari. Taroveh namozlari.", 
      color: "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800" 
    },
    { 
      name: "Muborak Oylar va Kunlar", 
      desc: "Muharram (Ashuro), Rabiulavval (Mavlid), Zulhijja (Qurbon hayiti, Arafat) kabi maxsus ibodat kunlari.", 
      color: "bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 border-purple-200 dark:border-purple-800" 
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % hijriMonths.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [hijriMonths.length]);

  const nextSlide = () => setActiveSlide((prev) => (prev + 1) % hijriMonths.length);
  const prevSlide = () => setActiveSlide((prev) => (prev - 1 + hijriMonths.length) % hijriMonths.length);

  const namozTartibi = [
    {
      title: "1. Qiyom (Tik turish)",
      image: "/images/namoz/namoz_qiyom_1787170252487.jpg",
      duoName: "Sano duosi",
      arabic: "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَى جَدُّكَ وَلاَ إِلَهَ غَيْرُكَ",
      trans: "Subhaanakallohumma va bihamdika...",
      desc: "Niyat qilib, 'Allohu Akbar' deb namozga kiriladi. Qo'llar bog'lanib, Sano duosi, Fotiha surasi va zam sura o'qiladi."
    },
    {
      title: "2. Ruku (Egilish)",
      image: "/images/namoz/namoz_ruku_1787170274218.jpg",
      duoName: "Ruku tasbehi (3 marta)",
      arabic: "سُبْحَانَ رَبِّيَ الْعَظِيمِ",
      trans: "Subhaana Rabbiyal 'Aziym",
      desc: "'Allohu Akbar' deb rukuga egilinadi. Tizzalar bukmasdan ushlanadi, bel tekis tutib 3 marta tasbeh aytiladi."
    },
    {
      title: "3. Sajda",
      image: "/images/namoz/namoz_sajda_1787170294936.jpg",
      duoName: "Sajda tasbehi (3 marta)",
      arabic: "سُبْحَانَ رَبِّيَ الأَعْلَى",
      trans: "Subhaana Rabbiyal A'laa",
      desc: "Peshona, burun, ikki qo'l, ikki tizza va oyoq barmoqlari yerga tegib turadi. 3 marta tasbeh aytiladi."
    },
    {
      title: "4. Qa'da (O'tirish)",
      image: "/images/namoz/namoz_qada_fixed.jpg",
      duoName: "Tashahhud va Salovot",
      arabic: "التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ...",
      trans: "Attahiyaatu lillaahi...",
      desc: "Ikkinchi yoki oxirgi rakatda o'tiriladi. Attahiyyat, Salovot va Robbana duolari o'qiladi."
    },
    {
      title: "5. Salom",
      image: "/images/namoz/namoz_salom_1787170381725.jpg",
      duoName: "Salom lafzi",
      arabic: "السَّلاَمُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ",
      trans: "Assalaamu 'alaykum va rohmatulloh",
      desc: "Avval o'ng yelkaga, so'ng chap yelkaga qarab salom beriladi va namoz yakunlanadi."
    }
  ];

  // Namoz Duolari va Suralari (Tartib tabida kórsetiledi)
  const namozDuolari = [
    {
      name: "Sano duosi (Subhanaka)",
      arabic: "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَى جَدُّكَ وَلاَ إِلَهَ غَيْرُكَ",
      trans: "Subhaanakallohumma va bihamdika va tabaarokasmuka va ta'aala jadduka va laa ilaaha g'oyruk.",
      meaning: "Allohim! Senga hamd aytib, Seni barcha nuqsonlardan poklayman. Isming muborak, azamating yuksakdir va Sendan o'zga hech bir iloh yo'qdir."
    },
    {
      name: "Attahiyyat (Tashahhud)",
      arabic: "التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ السَّلاَمُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ السَّلاَمُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ أَشْهَدُ أَنْ لاَ إِلَهَ إِلاَّ اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
      trans: "Attahiyaatu lillaahi vas-solavaatu vat-toyyibaat. Assalaamu 'alayka ayyuhan-nabiyyu va rohmatulloohi va barokaatuh. Assalaamu 'alaynaa va 'alaa 'ibaadillaahis-soolihiyn. Ashhadu allaa ilaaha illalloohu va ashhadu anna Muhammadan 'abduhu va rosuuluh.",
      meaning: "Barcha moliyaviy, badaniy va qalbiy ibodatlar faqat Alloh uchundir. Ey Nabiy! Sizga salom, Allohning rahmati va barakalari bo'lsin. Bizga va Allohning solih bandalariga ham salom bo'lsin. Guvohlik beramanki, Allohdan o'zga iloh yo'q va yana guvohlik beramanki, Muhammad Uning bandasi va elchisidir."
    },
    {
      name: "Salovotlar (Allohumma solli va barik)",
      arabic: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ. اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ",
      trans: "Alloohumma solli 'alaa Muhammadin va 'alaa aali Muhammad, kamaa sollayta 'alaa Ibroohiima va 'alaa aali Ibroohiim, innaka Hamiidum-Majiid. Alloohumma baarik 'alaa Muhammadin va 'alaa aali Muhammad, kamaa baarokta 'alaa Ibroohiima va 'alaa aali Ibroohiim, innaka Hamiidum-Majiid.",
      meaning: "Allohim! Ibrohim va uning oilasiga rahmat qilganingdek, Muhammad va u zotning oilasiga ham rahmat ayla. Albatta, Sen maqtovga loyiq, buyuk Zotsan. Allohim! Ibrohim va uning oilasiga baraka berganingdek, Muhammad va u zotning oilasiga ham baraka ato et."
    },
    {
      name: "Robbana atina duosi",
      arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
      trans: "Robbanaa aatinaa fid-dunyaa hasanatan va fil aaxiroti hasanatan va qinaa 'azaaban-naar.",
      meaning: "Ey Robbimiz! Bizga bu dunyoda ham yaxshilik ato et, oxiratda ham yaxshilik ato et va bizni do'zax azobidan asragin."
    },
    {
      name: "Qunut duosi (Vitr namozida o'qiladi)",
      arabic: "اللَّهُمَّ إِنَّا نَسْتَعِينُكَ وَنَسْتَغْفِرُكَ وَنَسْتَهْدِيكَ وَنُؤْمِنُ بِكَ وَنَتُوبُ إِلَيْكَ وَنَتَوَكَّلُ عَلَيْكَ وَنُثْنِي عَلَيْكَ الْخَيْرَ كُلَّهُ نَشْكُرُكَ وَلاَ نَكْفُرُكَ وَنَخْلَعُ وَنَتْرُكُ مَنْ يَفْجُرُكَ. اللَّهُمَّ إِيَّاكَ نَعْبُدُ وَلَكَ نُصَلِّي وَنَسْجُدُ وَإِلَيْكَ نَسْعَى وَنَحْفِدُ نَرْجُو رَحْمَتَكَ وَنَخْشَى عَذَابَكَ إِنَّ عَذَابَكَ بِالْكُفَّارِ مُلْحَقٌ",
      trans: "Alloohumma innaa nasta'iinuka va nastag'firuka va nastahdiika va nu'minu bika va natuubu ilayka va natavakvalu 'alayka va nusnii 'alaykal xoyro kullah, nashkuruka va laa nakfuruk, va naxla'u va natruku may-yafjuruk. Alloohumma iyyaaka na'budu va laka nusollii va nasjudu va ilayka nas'aa va nahfid, narjuu rohmataka va naxshaa 'azaabak, inna 'azaabaka bil kuffaari mulhaq.",
      meaning: "Allohim! Albatta, biz Sendan yordam so'raymiz, Sendan mag'firat tilaymiz..."
    }
  ];

  // Tahorat olish bosqichlari
  const tahoratSteps = [
    { title: "1. Niyat va Bismillah", desc: "Tahorat olishga niyat qilinadi va 'Bismillahir Rohmanir Rohiym' deyiladi." },
    { title: "2. Qo'llarni yuvish", desc: "Qo'llar bandigacha (bilakkacha) barmoqlar orasini ishqalab 3 marta yuviladi." },
    { title: "3. Og'iz va burunni chayish", desc: "O'ng qo'lda og'izga 3 marta suv olib chayiladi. So'ng burunga 3 marta suv tortib, chap qo'l bilan qoqiladi." },
    { title: "4. Yuzni to'liq yuvish", desc: "Soch chiqqan joydan iyak ostigacha, quloqlar orasigacha yuz 3 marta to'liq yuviladi (Farz)." },
    { title: "5. Qo'llarni tirsakkacha yuvish", desc: "Avval o'ng, so'ng chap qo'l tirsaklari bilan qo'shib 3 marta yuviladi (Farz)." },
    { title: "6. Bosh, quloq va bo'yinga mash tortish", desc: "Ho'l qo'llar bilan boshning to'rtdan biriga mash tortiladi (Farz), ko'rsatkich barmoqlar bilan quloq ichi, bosh barmoq bilan orqasi, qo'l orqasi bilan bo'yin silanadi." },
    { title: "7. Oyoqlarni to'piqlari bilan yuvish", desc: "Avval o'ng, so'ng chap oyoq to'piqlari bilan qo'shib, barmoqlar orasini ishqalab 3 marta yuviladi (Farz)." }
  ];

  return (
    <main className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="text-center mb-10">
        <div className="w-16 h-16 bg-blue-50 dark:bg-blue-950/40 rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-200 dark:border-blue-800">
          <BookOpen className="w-8 h-8 text-blue-600 dark:text-blue-400" />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-zinc-900 dark:text-zinc-50 mb-3 tracking-tight">
          Men Ham Namoz O'qiyman
        </h1>
        <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto font-medium">
          Yangi boshlovchilar va o'rganuvchilar uchun tahorat olish, 5 vaqt namoz rakatlari va barcha namoz duolari bo'yicha to'liq qo'llanma.
        </p>
      </div>

      <Tabs defaultValue="namoz-vaqtlari" className="w-full">
        <div className="flex justify-center mb-10">
          <TabsList className="bg-zinc-100 dark:bg-zinc-800 p-1.5 rounded-2xl flex-wrap justify-center h-auto">
            <TabsTrigger value="namoz-vaqtlari" className="font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl">
              <Clock className="w-4 h-4 mr-2" /> 5 Vaqt Namoz Jadvali
            </TabsTrigger>
            <TabsTrigger value="tartib" className="font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl">
              <ImageIcon className="w-4 h-4 mr-2" /> Namoz O'qish Tartibi va Duolar
            </TabsTrigger>
            <TabsTrigger value="tahorat" className="font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl">
              <Droplets className="w-4 h-4 mr-2" /> Tahorat Olish Tartibi
            </TabsTrigger>
          </TabsList>
        </div>

        {/* 1. 5 VAQT NAMOZ JADVALI VA OYLIK TAQVIMLAR */}
        <TabsContent value="namoz-vaqtlari" className="space-y-8">
          <div className="p-6 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-2 flex items-center gap-2">
              <Clock className="w-6 h-6 text-emerald-600" />
              Kunlik 5 Vaqt Namoz Rakatlari Taqsimoti
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6">
              Hanafiy mazhabi bo'yicha kunlik farz, sunnat va vitr namozlarining to'liq jadvali.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800 bg-emerald-50/60 dark:bg-emerald-950/20 text-zinc-800 dark:text-zinc-200">
                    <th className="p-3.5 font-bold">Namoz</th>
                    <th className="p-3.5 font-bold">Dastlabki Sunnat</th>
                    <th className="p-3.5 font-bold text-emerald-700 dark:text-emerald-400">Farz</th>
                    <th className="p-3.5 font-bold">Keyingi Sunnat</th>
                    <th className="p-3.5 font-bold text-purple-700 dark:text-purple-400">Vitr (Vojib)</th>
                    <th className="p-3.5 font-bold text-right">Jami</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                  {prayerSchedule.map((p, idx) => (
                    <tr key={idx} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40 transition-colors">
                      <td className="p-3.5 font-extrabold text-zinc-900 dark:text-zinc-100">
                        {p.name}
                        <span className="block text-[11px] font-normal text-zinc-500">{p.desc}</span>
                      </td>
                      <td className="p-3.5 font-medium text-zinc-700 dark:text-zinc-300">{p.sunnat1}</td>
                      <td className="p-3.5 font-bold text-emerald-700 dark:text-emerald-400">{p.farz}</td>
                      <td className="p-3.5 font-medium text-zinc-700 dark:text-zinc-300">{p.sunnat2}</td>
                      <td className="p-3.5 font-bold text-purple-700 dark:text-purple-400">{p.vitr}</td>
                      <td className="p-3.5 font-extrabold text-right text-zinc-900 dark:text-zinc-100">{p.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 p-4 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-2xl">
              <h4 className="font-bold text-emerald-900 dark:text-emerald-300 text-sm mb-1">💡 Jami: Kunlik 17 rakat farz, 3 rakat vitr vojib va 20 rakat sunnat/mustahab namozlari.</h4>
              <p className="text-xs text-emerald-700 dark:text-emerald-400">Namoz vaqtlari quyosh harakatiga ko'ra belgilanadi va joylashuvingizga qarab saytning yuqori o'ng burchagida aniq ko'rsatiladi.</p>
            </div>
          </div>

          {/* OYLIK VA HIJRIY TAQVIMLAR SLAYDERI */}
          <div className="p-6 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden relative">
             <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-2 flex items-center gap-2">
              <CalendarDays className="w-6 h-6 text-indigo-600" />
              Oylik va Hijriy Taqvimlar
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6">
              Muborak islomiy aylar va oylik taqvimlar jadvali.
            </p>
            
            {/* Custom Slider */}
            <div className="relative w-full max-w-3xl mx-auto overflow-hidden rounded-2xl">
              <div 
                className="flex transition-transform duration-500 ease-in-out" 
                style={{ transform: `translateX(-${activeSlide * 100}%)` }}
              >
                {hijriMonths.map((month, idx) => (
                  <div key={idx} className="w-full shrink-0 px-2">
                    <div className={`p-8 md:p-12 rounded-3xl border ${month.color} flex flex-col items-center justify-center text-center h-64 md:h-72 shadow-inner`}>
                      <CalendarDays className="w-12 h-12 mb-4 opacity-80" />
                      <h4 className="font-extrabold text-2xl md:text-3xl mb-3">{month.name}</h4>
                      <p className="text-sm md:text-base opacity-90 max-w-md mx-auto leading-relaxed mb-6">{month.desc}</p>
                      <button className="px-6 py-2.5 bg-white/50 dark:bg-black/20 hover:bg-white/80 dark:hover:bg-black/40 transition-colors rounded-xl font-bold text-sm">
                        Taqvimni ochish
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Slider Controls */}
              <button 
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 dark:bg-black/60 shadow flex items-center justify-center text-zinc-800 dark:text-zinc-200 hover:bg-white dark:hover:bg-black transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button 
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 dark:bg-black/60 shadow flex items-center justify-center text-zinc-800 dark:text-zinc-200 hover:bg-white dark:hover:bg-black transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Slider Dots */}
            <div className="flex justify-center gap-2 mt-6">
              {hijriMonths.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSlide(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    activeSlide === idx 
                      ? "bg-indigo-600 w-6" 
                      : "bg-zinc-300 dark:bg-zinc-700 hover:bg-indigo-400"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </TabsContent>

        {/* 2. NAMOZ O'QISH TARTIBI (IXCHAM TIMELINE LAYOUT) VA DUOLAR */}
        <TabsContent value="tartib" className="space-y-6">
          <div className="p-4 md:p-8 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-8 flex items-center gap-2">
              <ImageIcon className="w-6 h-6 text-purple-600" />
              Namoz O'qish Tartibi (Ketma-ketlik)
            </h3>
            
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-purple-200 dark:before:via-purple-800 before:to-transparent mb-16">
              {namozTartibi.map((tartib, idx) => (
                <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  {/* Timeline Marker */}
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-zinc-900 bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300 font-bold shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 absolute left-0 md:left-1/2 z-10">
                    {idx + 1}
                  </div>
                  
                  {/* Content Card */}
                  <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2.5rem)] ml-auto md:ml-0 p-5 bg-zinc-50 dark:bg-zinc-900/50 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col xl:flex-row gap-5 hover:border-purple-300 dark:hover:border-purple-700 transition-colors">
                    {/* Compact Image */}
                    <div className="w-full xl:w-40 h-40 xl:h-auto shrink-0 bg-zinc-200 dark:bg-zinc-800 rounded-xl overflow-hidden border border-zinc-200/50 dark:border-zinc-700/50">
                      <img 
                        src={tartib.image} 
                        alt={tartib.title} 
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    
                    {/* Text Data */}
                    <div className="flex-1 flex flex-col justify-center">
                      <h4 className="font-bold text-lg text-zinc-900 dark:text-white mb-2">{tartib.title}</h4>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
                        {tartib.desc}
                      </p>
                      <div className="p-3 bg-purple-50/50 dark:bg-purple-950/20 border border-purple-100 dark:border-purple-900/40 rounded-xl">
                        <span className="text-[10px] font-bold text-purple-700 dark:text-purple-400 uppercase tracking-wider block mb-1">
                          {tartib.duoName}
                        </span>
                        <p className="font-arabic text-xl text-right text-purple-900 dark:text-purple-200 mb-1" dir="rtl">
                          {tartib.arabic}
                        </p>
                        <p className="text-xs font-medium text-zinc-800 dark:text-zinc-200">
                          {tartib.trans}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* DUOLAR BOLIMI (Tartib bilan birga qo'shildi) */}
            <div className="border-t border-zinc-200 dark:border-zinc-800 pt-10 mt-10">
               <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-6 flex items-center gap-2">
                <Heart className="w-6 h-6 text-rose-500" />
                Namozda O'qiladigan Asosiy Duolar
              </h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {namozDuolari.map((duo, idx) => (
                  <Card key={idx} className="bg-zinc-50 dark:bg-zinc-900/50 border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-col">
                    <CardHeader className="bg-white dark:bg-zinc-900 pb-3 border-b border-zinc-100 dark:border-zinc-800">
                      <CardTitle className="text-lg font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                        <Heart className="w-4 h-4 text-rose-500 shrink-0" />
                        {duo.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-5 space-y-4 flex-1 flex flex-col">
                      <div className="p-4 bg-emerald-50/50 dark:bg-emerald-950/20 rounded-2xl border border-emerald-100 dark:border-emerald-900/40 flex-1">
                        <span className="text-[10px] font-bold text-emerald-800 dark:text-emerald-400 uppercase tracking-wider block mb-2">Arabcha Matni:</span>
                        <p className="font-arabic text-xl md:text-2xl text-right leading-loose text-emerald-950 dark:text-emerald-200" dir="rtl">
                          {duo.arabic}
                        </p>
                      </div>

                      <div className="p-4 bg-white dark:bg-zinc-800/40 rounded-2xl border border-zinc-100 dark:border-zinc-800">
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider block mb-1">O'qilishi (Transkripsiya):</span>
                        <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-200 leading-relaxed font-mono">
                          {duo.trans}
                        </p>
                      </div>

                      <div className="p-4 bg-blue-50/40 dark:bg-blue-950/20 rounded-2xl border border-blue-100 dark:border-blue-900/40">
                        <span className="text-[10px] font-bold text-blue-700 dark:text-blue-400 uppercase tracking-wider block mb-1">Ma'nosi:</span>
                        <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                          "{duo.meaning}"
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

          </div>
        </TabsContent>

        {/* 3. TAHORAT OLISH TARTIBI (IXCHAM TIMELINE BILAN) */}
        <TabsContent value="tahorat" className="space-y-6">
          <div className="p-4 md:p-8 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-4 flex items-center gap-2">
              <Droplets className="w-6 h-6 text-blue-600" />
              Mukammal Tahorat Olish Tartibi
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-8 max-w-3xl">
              Tahoratning 4 ta farzi bor: Yuzni yuvish, qo'llarni tirsaklar bilan qo'shib yuvish, boshning to'rtdan biriga mash tortish va oyoqlarni to'piqlar bilan yuvish.
            </p>

            <div className="flex flex-col lg:flex-row gap-8">
              {/* Main General Image */}
              <div className="w-full lg:w-1/3 shrink-0">
                <div className="rounded-3xl overflow-hidden shadow-md border-4 border-blue-50 dark:border-blue-900/40 sticky top-24">
                  <img 
                    src="/images/namoz/tahorat_ablution_1787170231596.jpg" 
                    alt="Tahorat Olish Tartibi" 
                    className="w-full h-auto object-cover"
                  />
                  <div className="bg-blue-600 p-3 text-center text-white text-sm font-bold">
                    Tahorat amallari va ketma-ketligi
                  </div>
                </div>
              </div>

              {/* Compact Timeline Steps */}
              <div className="flex-1 space-y-4">
                {tahoratSteps.map((step, idx) => (
                  <div key={idx} className="p-4 bg-blue-50/40 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/40 rounded-2xl flex items-start gap-4 hover:bg-blue-50 dark:hover:bg-blue-900/40 transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-black text-lg shrink-0 shadow-sm">
                      {idx + 1}
                    </div>
                    <div>
                      <h4 className="font-bold text-zinc-900 dark:text-zinc-100 text-base mb-1">{step.title}</h4>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </main>
  );
}
