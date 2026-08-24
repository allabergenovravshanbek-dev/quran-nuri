"use client";
import { useState } from "react";
import { useLang } from "@/context/LanguageContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Droplets, BookOpen, Clock, Heart, ShieldCheck, Sparkles, Layers } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function NamozPage() {
  const { lang } = useLang();
  const [activeTab, setActiveTab] = useState("namoz-vaqtlari");

  // 5 vaqt namoz rakatlari jadvali
  const prayerSchedule = [
    { name: "Bomdod", sunnat1: "2 rakat", farz: "2 rakat", sunnat2: "-", vitr: "-", total: "4 rakat", desc: "Tong otgandan to quyosh chiqqunga qadar" },
    { name: "Peshin", sunnat1: "4 rakat", farz: "4 rakat", sunnat2: "2 rakat", vitr: "-", total: "10 rakat", desc: "Quyosh qiyomdan og'gandan to narsalarning soyasi o'z bo'yiga teng bo'lguncha" },
    { name: "Asr", sunnat1: "-", farz: "4 rakat", sunnat2: "-", vitr: "-", total: "4 rakat", desc: "Quyosh botishiga 40 daqiqa qolguncha" },
    { name: "Shom", sunnat1: "-", farz: "3 rakat", sunnat2: "2 rakat", vitr: "-", total: "5 rakat", desc: "Quyosh botgandan to qorong'ulik tushguncha" },
    { name: "Xufton", sunnat1: "4 rakat (mustahab)", farz: "4 rakat", sunnat2: "2 rakat", vitr: "3 rakat (vojib)", total: "13 rakat", desc: "Qorong'ulik tushgandan to tong otguncha" }
  ];

  // Namoz Duolari va Suralari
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
      meaning: "Allohim! Albatta, biz Sendan yordam so'raymiz, Sendan mag'firat tilaymiz, bizni hidoyatga boshlashingni so'raymiz, Senga iymon keltiramiz va Senga tavba qilamiz. Senga tavakkul qilamiz va Senga barcha ezgu maqtovlarni aytamiz..."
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
            <TabsTrigger value="tahorat" className="font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl">
              <Droplets className="w-4 h-4 mr-2" /> Tahorat Olish Tartibi
            </TabsTrigger>
            <TabsTrigger value="duolar" className="font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl">
              <Heart className="w-4 h-4 mr-2" /> Namoz Duolari va Suralari
            </TabsTrigger>
          </TabsList>
        </div>

        {/* 1. 5 VAQT NAMOZ JADVALI */}
        <TabsContent value="namoz-vaqtlari" className="space-y-6">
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
        </TabsContent>

        {/* 2. TAHORAT OLISH TARTIBI */}
        <TabsContent value="tahorat" className="space-y-6">
          <div className="p-6 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-2 flex items-center gap-2">
              <Droplets className="w-6 h-6 text-blue-600" />
              Mukammal Tahorat Olish Ketma-ketligi
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6">
              Tahoratning 4 ta farzi bor: 1. Yuzni yuvish. 2. Qo'llarni tirsaklar bilan qo'shib yuvish. 3. Boshning to'rtdan biriga mash tortish. 4. Oyoqlarni to'piqlar bilan yuvish.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {tahoratSteps.map((step, idx) => (
                <div key={idx} className="p-5 bg-blue-50/40 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/40 rounded-2xl flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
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
        </TabsContent>

        {/* 3. NAMOZ DUOLARI VA SURALARI */}
        <TabsContent value="duolar" className="space-y-6">
          <div className="space-y-4">
            {namozDuolari.map((duo, idx) => (
              <Card key={idx} className="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
                <CardHeader className="bg-zinc-50 dark:bg-zinc-800/50 pb-3 border-b border-zinc-100 dark:border-zinc-800">
                  <CardTitle className="text-xl font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                    <Heart className="w-5 h-5 text-rose-500" />
                    {duo.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-5 space-y-4">
                  <div className="p-4 bg-emerald-50/50 dark:bg-emerald-950/20 rounded-2xl border border-emerald-100 dark:border-emerald-900/40">
                    <span className="text-[11px] font-bold text-emerald-800 dark:text-emerald-400 uppercase tracking-wider block mb-2">Arabcha Matni:</span>
                    <p className="font-arabic text-2xl md:text-3xl text-right leading-loose text-emerald-950 dark:text-emerald-200" dir="rtl">
                      {duo.arabic}
                    </p>
                  </div>

                  <div className="p-4 bg-zinc-50 dark:bg-zinc-800/40 rounded-2xl">
                    <span className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider block mb-1">O'qilishi (Transkripsiya):</span>
                    <p className="text-base font-semibold text-zinc-800 dark:text-zinc-200 leading-relaxed font-mono">
                      {duo.trans}
                    </p>
                  </div>

                  <div className="p-4 bg-blue-50/40 dark:bg-blue-950/20 rounded-2xl border border-blue-100 dark:border-blue-900/40">
                    <span className="text-[11px] font-bold text-blue-700 dark:text-blue-400 uppercase tracking-wider block mb-1">Ma'nosi:</span>
                    <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                      "{duo.meaning}"
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </main>
  );
}
