"use client";
import { useState } from "react";
import { Book, GraduationCap, Volume2, CheckCircle2, FileText, Award, PlayCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function TalimPage() {
  const [activeTab, setActiveTab] = useState("alifbo");
  const [selectedLetter, setSelectedLetter] = useState<any | null>(null);
  const [selectedSurah, setSelectedSurah] = useState("fotiha");

  // Arab alifbosi (28 ta harf to'liq ma'lumotlari bilan)
  const alphabet = [
    { arabic: "ا", name: "Alif", trans: "A / I / U", maxraj: "Tomoqning eng chuqur qismidan chiqadi", isolated: "ا", initial: "ا", medial: "ـا", final: "ـا" },
    { arabic: "ب", name: "Ba", trans: "B", maxraj: "Ikki labning nam qismini bir-biriga jipslashtirish orqali", isolated: "ب", initial: "بـ", medial: "ـبـ", final: "ـب" },
    { arabic: "ت", name: "Ta", trans: "T", maxraj: "Til uchini yuqori old tishlar tubiga tekkizish orqali", isolated: "ت", initial: "تـ", medial: "ـتـ", final: "ـت" },
    { arabic: "ث", name: "Sa", trans: "S (yumshoq)", maxraj: "Til uchini yuqori tishlar uchidan biroz chiqarib (sirg'aluvchi)", isolated: "ث", initial: "ثـ", medial: "ـثـ", final: "ـث" },
    { arabic: "ج", name: "Jim", trans: "J", maxraj: "Tilning o'rtasini tanglayga tekkizish orqali", isolated: "ج", initial: "جـ", medial: "ـجـ", final: "ـج" },
    { arabic: "ح", name: "Ha", trans: "H (tomoq)", maxraj: "Tomoqning o'rta qismidan (sof nafas bilan)", isolated: "ح", initial: "حـ", medial: "ـحـ", final: "ـح" },
    { arabic: "خ", name: "Xo", trans: "X (yo'g'on)", maxraj: "Tomoqning og'iz bo'shlig'iga eng yaqin qismidan", isolated: "خ", initial: "خـ", medial: "ـخـ", final: "ـخ" },
    { arabic: "د", name: "Dal", trans: "D", maxraj: "Til uchini yuqori kurak tishlar tubiga tegizish", isolated: "د", initial: "د", medial: "ـد", final: "ـد" },
    { arabic: "ذ", name: "Zal", trans: "Z (yumshoq)", maxraj: "Til uchini yuqori tishlar uchiga tegizib (puchuq)", isolated: "ذ", initial: "ذ", medial: "ـذ", final: "ـذ" },
    { arabic: "ر", name: "Ro", trans: "R (yo'g'on/ingichka)", maxraj: "Til uchining orqa qismini tanglay oldiga tegizish", isolated: "ر", initial: "ر", medial: "ـر", final: "ـر" },
    { arabic: "ز", name: "Za", trans: "Z (jarangli)", maxraj: "Til uchini pastki old tishlar ustiga qo'yib", isolated: "ز", initial: "ز", medial: "ـز", final: "ـز" },
    { arabic: "س", name: "Sin", trans: "S (ingichka)", maxraj: "Til uchini pastki tishlar tubiga yaqinlashtirib", isolated: "س", initial: "سـ", medial: "ـسـ", final: "ـس" },
    { arabic: "ش", name: "Shin", trans: "Sh", maxraj: "Til o'rtasini tanglayga yaqinlashtirib ovozni tarqatish", isolated: "ش", initial: "شـ", medial: "ـشـ", final: "ـش" },
    { arabic: "ص", name: "Sod", trans: "S (yo'g'on)", maxraj: "Til orqasini ko'tarib, til uchini pastki tishlarga tegizish", isolated: "ص", initial: "صـ", medial: "ـصـ", final: "ـص" },
    { arabic: "ض", name: "Dod", trans: "D / Z (yo'g'on)", maxraj: "Tilning yon chetini yuqori oziq tishlarga tegizish (Arab tiliga xos)", isolated: "ض", initial: "ضـ", medial: "ـضـ", final: "ـض" },
    { arabic: "ط", name: "To", trans: "T (yo'g'on)", maxraj: "Til uchini yuqori tishlar ildiziga bosib, til orqasini ko'tarish", isolated: "ط", initial: "طـ", medial: "ـطـ", final: "ـط" },
    { arabic: "ظ", name: "Zo", trans: "Z (yo'g'on)", maxraj: "Til uchini yuqori tishlar uchidan chiqarib, til orqasini ko'tarish", isolated: "ظ", initial: "ظـ", medial: "ـظـ", final: "ـظ" },
    { arabic: "ع", name: "Ayn", trans: "'A (tomoq)", maxraj: "Tomoqning o'rta qismini qisish orqali hosil bo'ladi", isolated: "ع", initial: "عـ", medial: "ـعـ", final: "ـع" },
    { arabic: "غ", name: "G'oyn", trans: "G' (yo'g'on)", maxraj: "Tomoqning yuqori qismidan (g'arg'araga o'xshash)", isolated: "غ", initial: "غـ", medial: "ـغـ", final: "ـغ" },
    { arabic: "ف", name: "Fa", trans: "F", maxraj: "Yuqori kurak tishlar uchini pastki labning ichki qismiga", isolated: "ف", initial: "فـ", medial: "ـفـ", final: "ـف" },
    { arabic: "ق", name: "Qof", trans: "Q (yo'g'on)", maxraj: "Til tubini yumshoq tanglayga urish orqali", isolated: "ق", initial: "قـ", medial: "ـقـ", final: "ـق" },
    { arabic: "ك", name: "Kaf", trans: "K (ingichka)", maxraj: "Til tubining qofdan bir oz oldingi qismini qattiq tanglayga", isolated: "ك", initial: "كـ", medial: "ـكـ", final: "ـك" },
    { arabic: "ل", name: "Lam", trans: "L", maxraj: "Til oldi chetlarini yuqori milklarga tegizish", isolated: "ل", initial: "لـ", medial: "ـلـ", final: "ـل" },
    { arabic: "م", name: "Mim", trans: "M", maxraj: "Lablarning quruq qismini bir-biriga tegizish (dimoqdan g'unna bilan)", isolated: "م", initial: "مـ", medial: "ـمـ", final: "ـم" },
    { arabic: "ن", name: "Nun", trans: "N", maxraj: "Til uchini yuqori tishlar milkiga tegizish (dimoqdan)", isolated: "ن", initial: "نـ", medial: "ـنـ", final: "ـن" },
    { arabic: "هـ", name: "Ha", trans: "H (yumshoq)", maxraj: "Tomoqning eng tubidan chiqadi", isolated: "هـ", initial: "هـ", medial: "ـهـ", final: "ـه" },
    { arabic: "و", name: "Vav", trans: "V / U / O", maxraj: "Lablarni oldinga cho'chchaytirib yumaloqlash", isolated: "و", initial: "و", medial: "ـو", final: "ـو" },
    { arabic: "ي", name: "Ya", trans: "Y / I", maxraj: "Til o'rtasini tanglayga ko'tarish orqali", isolated: "ي", initial: "يـ", medial: "ـيـ", final: "ـي" }
  ];

  // Tajvid Qoidalari
  const tajweedRules = [
    {
      title: "Nun Sakin va Tanvin qoidalari (4 ta)",
      desc: "Agar sukunli Nun (نْ) yoki tanvin (-ً, -ٍ, -ٌ) dan keyin ma'lum harflar kelsa, 4 xil holatda o'qiladi:",
      items: [
        { name: "1. Izhor (Ochiq o'qish)", rule: "Tomoq harflari (ء هـ ع ح غ خ) kelsa, Nun aniq va ravshan o'qiladi. Masalan: مَنْ آمَنَ (Man aamana)." },
        { name: "2. Idg'om (Kirgishtirib o'qish)", rule: "ي ر م ل و ن (Yarmalun) harflari kelsa, Nun keyingi harfga qo'shib o'qiladi. Masalan: مَن يَقُولُ (May-yaqulu)." },
        { name: "3. Iqlab (Aylantirib o'qish)", rule: "Ba (ب) harfi kelsa, Nun harfi Mim (م) ga aylanadi va 2 harakat g'unna qilinadi. Masalan: مِن بَعْدِ (Mim-ba'di)." },
        { name: "4. Ixfo (Yashirib o'qish)", rule: "Qolgan 15 ta harf kelsa, Nun dimoqda yashirilib o'qiladi. Masalan: مَن كَانَ (Man... kaana)." }
      ]
    },
    {
      title: "Qalqala (Aks-sado berib o'qish)",
      desc: "Qalqala harflari 5 ta bo'lib, ular so'z o'rtasida yoki oxirida sukunli kelsa, kuchli aks-sado berib o'qiladi:",
      items: [
        { name: "Harflar to'plami: ق ط ب ج د (Qutbu jaddin)", rule: "Qof, To, Ba, Jim, Dal. Masalan: قُلْ هُوَ اللَّهُ أَحَدْ (Ahad -> d tebranishi bilan), الفَلَقْ (Falaq)." }
      ]
    },
    {
      title: "Madd (Cho'zish) qoidalari",
      desc: "Madd harflari 3 ta: Alif (ا), Vav (و), Ya (ي).",
      items: [
        { name: "Maddi Tabiiy (Asliy cho'zish)", rule: "Oddiy holatda 2 harakat (1 alif miqdorida) cho'ziladi. Masalan: قَالَ (Qo-la), قِيلَ (Qi-la)." },
        { name: "Maddi Muttasil va Munfasil", rule: "Madd harfidan keyin hamza kelsa, 4-5 harakat cho'ziladi. Masalan: جَاءَ (Jaaaa-a)." },
        { name: "Maddi Lozim", rule: "Madd harfidan keyin doimiy sukun yoki shadda kelsa, 6 harakat cho'ziladi. Masalan: الضَّالِّينَ (Ad-Dooool-liyn)." }
      ]
    }
  ];

  // Qiroat mashqlari (Surahlar bo'yicha)
  const qiroatMashqlari = [
    {
      id: "fotiha",
      title: "Fotiha surasi",
      ayahs: [
        { arabic: "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ", tajvid: "«Alloh» kalimasidan oldin kasra (i) kelgani uchun 'Lam' ingichka o'qiladi. «Ar-Rohmon» va «Ar-Rohiym»dagi 'Ro' harflari fatha (a) bilan kelgani uchun qalin (yo'g'on) o'qiladi." },
        { arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", tajvid: "«Al-Hamdu» dagi 'Lam' qamariy harf bo'lgani uchun ochiq (Izhor) o'qiladi. «Aalamiyn» so'zida to'xtalganda Maddi Oriz vujudga keladi (2, 4 yoki 6 harakat cho'zish mumkin)." },
        { arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", tajvid: "«Iyyaka» dagi 'Ya' harfida Shadda (tashdid) bor, uni urg'u bilan talaffuz qilish zarur. «Nasta'iyn» dagi 'Ayn' tomoq o'rtasidan aniq chiqariladi." }
      ]
    },
    {
      id: "ixlos",
      title: "Ixlos surasi",
      ayahs: [
        { arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ", tajvid: "«Qul» da Qof harfi yo'g'on o'qiladi. Oyat oxiridagi «Ahad» kalimasida to'xtalganda Dal harfida kuchli Qalqala (aks-sado) qilinadi." },
        { arabic: "اللَّهُ الصَّمَدُ", tajvid: "«As-Somad» dagi Sod harfi yo'g'on. Dal harfida yana Qalqala qilinadi." },
        { arabic: "لَمْ يَلِدْ وَلَمْ يُولَدْ", tajvid: "«Yalid» va «Yulad» so'zlarining oxiridagi Dal harflari sukunli bo'lgani sababli barchasida Qalqala qilinadi." },
        { arabic: "وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ", tajvid: "«Yakun lahu» o'rnida Nun sukunidan keyin Lam kelgani uchun to'liq Idg'om bo'ladi (Yakullahu deb Nun siz o'qiladi). Oxirida yana Dal harfida Qalqala." }
      ]
    },
    {
      id: "kavsar",
      title: "Kavsar surasi",
      ayahs: [
        { arabic: "إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ", tajvid: "«Inna» da Nun shaddali bo'lgani uchun 2 harakat ushlab turiladi (G'unna). «A'toyna» da Ayn harfi tomoq o'rtasidan chiqariladi. «Kavsar» dagi Sa harfi til uchidan yumshoq chiqadi." },
        { arabic: "فَصَلِّ لِرَبِّكَ وَانْحَرْ", tajvid: "«Vanhar» dagi Nun sukunidan keyin Ha kelgani uchun Izhor qilinadi (Nun aniq o'qiladi). Oxiridagi Ro harfi sukunli bo'lib, undan oldin fatha kelgani uchun qalin o'qiladi." },
        { arabic: "إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ", tajvid: "«Inna» yana G'unna qilinadi. «Abtar» dagi Ba harfi sukunli kelgani uchun Qalqala qilinadi va Ro qalin o'qiladi." }
      ]
    }
  ];

  const currentMashq = qiroatMashqlari.find(m => m.id === selectedSurah);

  return (
    <main className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="text-center mb-10">
        <div className="w-16 h-16 bg-rose-50 dark:bg-rose-950/40 rounded-full flex items-center justify-center mx-auto mb-4 border border-rose-200 dark:border-rose-800">
          <GraduationCap className="w-8 h-8 text-rose-600 dark:text-rose-400" />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-zinc-900 dark:text-zinc-50 mb-3 tracking-tight">
          Qur'on Ta'limi va Tajvid Darslari
        </h1>
        <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto font-medium">
          Arab alifbosi, harflarning maxrajlari va Qur'onni xatosiz, go'zal tilovat qilish uchun tajvid qoidalari.
        </p>
      </div>

      {/* Asosiy Bo'limlar Tablari */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <div className="flex justify-center mb-10 overflow-x-auto pb-2">
          <TabsList className="bg-zinc-100 dark:bg-zinc-800 p-1.5 rounded-2xl flex-shrink-0">
            <TabsTrigger value="alifbo" className="font-bold text-sm px-6 py-2.5 rounded-xl">
              <Book className="w-4 h-4 mr-2" /> Arab Alifbosi
            </TabsTrigger>
            <TabsTrigger value="tajvid" className="font-bold text-sm px-6 py-2.5 rounded-xl">
              <Volume2 className="w-4 h-4 mr-2" /> Tajvid Qoidalari
            </TabsTrigger>
            <TabsTrigger value="mashq" className="font-bold text-sm px-6 py-2.5 rounded-xl">
              <FileText className="w-4 h-4 mr-2" /> Qiroat Mashqlari
            </TabsTrigger>
          </TabsList>
        </div>

        {/* 1. ARAB ALIFBOSI TABI */}
        <TabsContent value="alifbo">
          <div className="mb-6 p-4 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-2xl text-center">
            <p className="text-sm font-semibold text-emerald-800 dark:text-emerald-300">
              💡 Harf ustiga bosib uning 4 xil ko'rinishi va maxrajini o'rganing.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
            {alphabet.map((letter, idx) => (
              <div 
                key={idx}
                onClick={() => setSelectedLetter(letter)}
                className="p-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-emerald-400 dark:hover:border-emerald-600 rounded-2xl text-center cursor-pointer hover:shadow-md transition-all group"
              >
                <span className="text-3xl font-arabic text-zinc-900 dark:text-zinc-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 block mb-1">
                  {letter.arabic}
                </span>
                <span className="text-xs font-extrabold text-zinc-700 dark:text-zinc-300 block">{letter.name}</span>
                <span className="text-[11px] font-mono text-zinc-400">{letter.trans}</span>
              </div>
            ))}
          </div>

          {selectedLetter && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/60 backdrop-blur-sm animate-in fade-in">
              <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 max-w-md w-full shadow-2xl">
                <div className="text-center mb-6">
                  <span className="text-6xl font-arabic text-emerald-700 dark:text-emerald-400 block mb-2">{selectedLetter.arabic}</span>
                  <h3 className="text-2xl font-extrabold text-zinc-900 dark:text-zinc-100">{selectedLetter.name} ({selectedLetter.trans})</h3>
                </div>
                <div className="space-y-4 mb-6">
                  <div className="p-4 bg-zinc-50 dark:bg-zinc-900 rounded-xl">
                    <span className="text-xs font-bold text-zinc-400 block mb-2">YOZILISH SHAKLLARI:</span>
                    <div className="grid grid-cols-4 gap-2 text-center font-arabic text-2xl text-emerald-800 dark:text-emerald-300">
                      <div><span className="text-[10px] font-sans font-bold text-zinc-500 block">Oxirida</span>{selectedLetter.final}</div>
                      <div><span className="text-[10px] font-sans font-bold text-zinc-500 block">O'rtasida</span>{selectedLetter.medial}</div>
                      <div><span className="text-[10px] font-sans font-bold text-zinc-500 block">Boshida</span>{selectedLetter.initial}</div>
                      <div><span className="text-[10px] font-sans font-bold text-zinc-500 block">Alohida</span>{selectedLetter.isolated}</div>
                    </div>
                  </div>
                  <div className="p-4 bg-blue-50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900 rounded-xl text-sm">
                    <span className="font-bold text-blue-700 dark:text-blue-400 block mb-1">Maxraji (Talaffuzi):</span>
                    <p className="text-zinc-700 dark:text-zinc-300">{selectedLetter.maxraj}</p>
                  </div>
                </div>
                <Button onClick={() => setSelectedLetter(null)} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl">
                  Yopish
                </Button>
              </div>
            </div>
          )}
        </TabsContent>

        {/* 2. TAJVID QOIDALARI TABI */}
        <TabsContent value="tajvid" className="space-y-6">
          {tajweedRules.map((rule, rIdx) => (
            <Card key={rIdx} className="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
              <CardHeader className="bg-rose-50/50 dark:bg-rose-950/20 border-b border-rose-100/60 dark:border-zinc-800">
                <CardTitle className="text-xl font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <Volume2 className="w-5 h-5 text-rose-600" />
                  {rule.title}
                </CardTitle>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">{rule.desc}</p>
              </CardHeader>
              <CardContent className="pt-5 space-y-4">
                {rule.items.map((item, itemIdx) => (
                  <div key={itemIdx} className="p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl border border-zinc-100 dark:border-zinc-800">
                    <h4 className="font-bold text-zinc-900 dark:text-zinc-100 text-base mb-1">{item.name}</h4>
                    <p className="text-sm text-zinc-600 dark:text-zinc-300">{item.rule}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {/* 3. QIROAT MASHQLARI TABI */}
        <TabsContent value="mashq">
          <div className="flex flex-col md:flex-row gap-6">
            
            {/* Chap tomon: Suralar ro'yxati */}
            <div className="w-full md:w-1/3 flex flex-col gap-3">
              <h3 className="font-bold text-zinc-800 dark:text-zinc-200 mb-2 px-1">Mashq uchun surani tanlang:</h3>
              {qiroatMashqlari.map((surah) => (
                <button
                  key={surah.id}
                  onClick={() => setSelectedSurah(surah.id)}
                  className={`text-left px-5 py-4 rounded-2xl border transition-all flex justify-between items-center ${
                    selectedSurah === surah.id 
                    ? "bg-emerald-600 text-white border-emerald-500 shadow-md transform scale-[1.02]" 
                    : "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-emerald-400"
                  }`}
                >
                  <span className="font-bold text-lg">{surah.title}</span>
                  <PlayCircle className={`w-5 h-5 ${selectedSurah === surah.id ? "text-white" : "text-emerald-600 dark:text-emerald-400 opacity-50"}`} />
                </button>
              ))}
            </div>

            {/* O'ng tomon: Tajvid tahlili */}
            <div className="w-full md:w-2/3">
              <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-sm">
                <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-6 flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-4">
                  <Award className="w-7 h-7 text-emerald-600" />
                  {currentMashq?.title} - Tajvid tahlili
                </h3>
                
                <div className="space-y-5">
                  {currentMashq?.ayahs.map((ayah, idx) => (
                    <div key={idx} className="p-5 bg-zinc-50 dark:bg-zinc-800/40 rounded-2xl border border-zinc-100 dark:border-zinc-800 hover:border-emerald-200 dark:hover:border-emerald-900 transition-colors">
                      <p className="font-arabic text-3xl text-right text-emerald-950 dark:text-emerald-300 leading-relaxed" dir="rtl">
                        {ayah.arabic}
                      </p>
                      <div className="mt-4 pt-4 border-t border-zinc-200 dark:border-zinc-700/50">
                        <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                          <span className="text-emerald-600 dark:text-emerald-400 font-bold mr-1">Tahlil:</span> 
                          {ayah.tajvid}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </TabsContent>
      </Tabs>
    </main>
  );
}
