import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";
import hadisData from "@/data/hadislar.json";
import mojizalarData from "@/data/mojizalar.json";

// Maxfiy kalit (Environment orqali olinadi)
const API_KEY = process.env.GEMINI_API_KEY || "";
const genAI = API_KEY ? new GoogleGenerativeAI(API_KEY) : null;

// Aqlli mahalliy Islomiy javoblar bazasi (API ishlamay qolganda yoki internet uzilganda zaxira)
function getLocalIslamicAnswer(msg: string): string | null {
  const m = msg.toLowerCase();

  if (m.includes("namoz") && (m.includes("vaqt") || m.includes("rakat") || m.includes("necha"))) {
    return "Islomda har bir musulmonga bir kunda 5 vaqt namoz farz qilingan:\n" +
           "1. Bomdod: 2 rakat sunnat, 2 rakat farz.\n" +
           "2. Peshin: 4 rakat sunnat, 4 rakat farz, 2 rakat sunnat.\n" +
           "3. Asr: 4 rakat farz.\n" +
           "4. Shom: 3 rakat farz, 2 rakat sunnat.\n" +
           "5. Xufton: 4 rakat farz, 2 rakat sunnat, 3 rakat vitr vojib.\n\n" +
           "Manba: Hanafiy fiqhi, 'Kifoya' (Shayx Muhammad Sodiq Muhammad Yusuf).";
  }

  if (m.includes("tahorat") && (m.includes("farz") || m.includes("shart"))) {
    return "Tahoratning 4 ta farzi bor:\n" +
           "1. Yuzni soch chiqqan joydan iyak ostigacha, ikki quloq yumshog'i orasigacha bir marta yuvish.\n" +
           "2. Qo'llarni tirsaklari bilan qo'shib yuvish.\n" +
           "3. Boshning to'rtdan bir qismiga mash tortish (ho'l qo'l bilan silash).\n" +
           "4. Oyoqlarni to'piqlari bilan qo'shib yuvish.\n\n" +
           "Manba: Moida surasi, 6-oyat; Islom.uz.";
  }

  if (m.includes("ro'za") || m.includes("ramazon") || m.includes("og'iz ochish")) {
    return "Ro'za — tong otgandan (tong shafag'i yorishgandan) to quyosh botguncha niyat bilan yeb-ichish va jinsiy yaqinlikdan tiyilishdir. Ramazon oyi ro'zasi balog'atga yetgan har bir sog'lom musulmonga farzdir.\n\n" +
           "Manba: Baqara surasi, 183-185-oyatlar.";
  }

  if (m.includes("hadis") && (m.includes("buxoriy") || m.includes("niyat") || m.includes("ilm"))) {
    return "Eng mashhur hadislardan biri: 'Barcha amallar niyatga bog'liqdir. Har bir kishiga faqat niyat qilgan narsasi beriladi...' (Sahihi Buxoriy, 1-hadis).\n" +
           "Yana bir hadis: 'Kim ilm talab qilish yo'liga tushsa, Alloh unga jannat yo'lini oson qilib qo'yadi' (Sahihi Muslim, 2699-hadis).";
  }

  if (m.includes("mo'jiza") || m.includes("mojiza") || m.includes("koinot") || m.includes("temir")) {
    return "Qur'oni Karimdagi mashhur ilmiy mo'jizalardan biri — Koinotning kengayishidir (Zoriyot surasi, 47-oyat). Shuningdek, temirning Yerda paydo bo'lmay, koinotdan tushirilishi (Hadid surasi, 25-oyat) va ikki dengiz orasidagi to'siq (Rahmon surasi, 19-20-oyatlar) zamonaviy ilm-fan tomonidan to'liq isbotlangan.";
  }

  return null;
}

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "Xabar kiritilmadi" }, { status: 400 });
    }

    // 1. Agar savol asosiy fiqhiy/diniy mavzuda bo'lsa
    const localAnswer = getLocalIslamicAnswer(message);

    // 2. Google Gemini AI orqali to'liq javob olishga urinish (agar kalit mavjud bo'lsa)
    if (genAI) {
      try {
        const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });
        
        const systemPrompt = `Sen "Qur'an Nuri" islomiy ta'lim platformasining aqlli AI yordamchisisan.
Qoidalar:
1. Foydalanuvchilarga Islom, Qur'oni Karim, Tafsir, Hadis (Kutubi Sitta), Siyrat va Ahli Sunna val Jamoa (Hanafiy mazhabi, Moturidiya) aqidasi asosida aniq, ishonchli va xushmuomalalik bilan o'zbek tilida javob ber.
2. Javobingda albatta ishonchli manbalarni (Qur'on sura va oyati, Sahihi Buxoriy, Sahihi Muslim, Tafsiri Hilol, Islom.uz, Fatvo.uz) ko'rsat.
3. O'zingdan yangi fatvo chiqarma, xolis va mo''tadil ulamolar so'zlariga tayan.
4. Javobing ixcham, ravon va tartibli bo'lsin.

Foydalanuvchi savoli: ${message}`;

        const result = await model.generateContent(systemPrompt);
        const response = await result.response;
        const text = response.text();

        if (text && text.trim().length > 0) {
          return NextResponse.json({ text });
        }
      } catch (apiError: any) {
        console.warn("Gemini API xatoligi, zaxira tizimi ishlatilmoqda:", apiError.message);
      }
    }

    if (localAnswer) {
      return NextResponse.json({ text: localAnswer });
    }

    return NextResponse.json({ 
      text: `Assalomu alaykum! Savolingiz: "${message}". Ushbu masala bo'yicha aniq ma'lumot olish uchun saytimizning "Qur'an", "Hadis", "Tafsir" yoki "Ilm" bo'limlaridan foydalanishingizni, shuningdek rasmiy islom.uz va fatvo.uz manbalariga murojaat qilishingizni tavsiya etamiz.` 
    });

  } catch (error: any) {
    console.error("AI Route Xatolik:", error);
    return NextResponse.json(
      { error: "Tizimda vaqtinchalik nosozlik: " + (error.message || "Iltimos qayta urinib ko'ring") },
      { status: 500 }
    );
  }
}
