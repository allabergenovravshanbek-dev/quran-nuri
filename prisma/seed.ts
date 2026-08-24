import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient();

async function main() {
  console.log('Backend ma\'lumotlar bazasiga (Seed) boshlang\'ich ma\'lumotlar yozilmoqda...');

  // 1. SURALARNI API ORQALI OLIB YUKLASH (114 ta)
  console.log("114 ta sura haqiqiy API dan yuklanmoqda...");
  try {
    const res = await fetch("https://api.alquran.cloud/v1/surah");
    const data = await res.json();
    
    if (data && data.data) {
      for (const surah of data.data) {
        await prisma.surah.upsert({
          where: { number: surah.number },
          update: {},
          create: {
            number: surah.number,
            nameArabic: surah.name,
            nameTransliterated: surah.englishName,
            nameMeaning: surah.englishNameTranslation,
            revelationPlace: surah.revelationType,
            ayahsCount: surah.numberOfAyahs,
          },
        });
      }
      console.log("114 ta sura muvaffaqiyatli yuklandi!");
    }
  } catch (error) {
    console.error("Suralarni yuklashda xatolik:", error);
  }

  // 2. ULAMOLAR
  const ulamolar = [
    {
      id: "buxoriy_id",
      name: "Imom Buxoriy",
      bio: "Buyuk muhaddis, islom olamidagi eng ishonchli hadis to'plami muallifi.",
      region: "Movarounnahr (Buxoro)",
      category: "Muhaddis",
      country: "O'zbekiston"
    },
    {
      id: "yassaviy_id",
      name: "Xoja Ahmad Yassaviy",
      bio: "Turkiy xalqlar tasavvuf maktabi asoschisi, 'Hikmatlar' muallifi, buyuk orif zot.",
      region: "Sayram, Yassi (Turkiston)",
      category: "Mutasavvif, Shoir",
      country: "O'rta Osiyo"
    },
    {
      id: "zamaxshariy_id",
      name: "Mahmud Zamaxshariy",
      bio: "Tafsir, tilshunoslik va adabiyot sohasida tengsiz alloma. 'Al-Kashshof' tafsiri muallifi.",
      region: "Xorazm (Zamaxshar)",
      category: "Mufassir, Tilshunos",
      country: "O'zbekiston"
    },
    {
      id: "samarqandiy_id",
      name: "Abu al-Lays Samarqandiy",
      bio: "Buyuk faqih va mufassir. 'Bahr ul-ulum' tafsiri va 'Tanbehul g'ofiliyn' kitoblari muallifi.",
      region: "Samarqand",
      category: "Faqih va Mufassir",
      country: "O'zbekiston"
    },
    {
      id: "moturidiy_id",
      name: "Abu Mansur Moturidiy",
      bio: "Ahli sunna val jamoaning aqida bo'yicha ikkita asosiy yo'nalishidan biri - Moturidiya yo'nalishi asoschisi.",
      region: "Samarqand (Moturid)",
      category: "Mutakallim, Aqida olimi",
      country: "O'zbekiston"
    },
    {
      id: "marginoniy_id",
      name: "Burhoniddin Marg'inoniy",
      bio: "Islom huquqshunosligi (Fiqh) ning asosiy manbalaridan 'Al-Hidoya' asari muallifi.",
      region: "Farg'ona (Marg'ilon)",
      category: "Faqih",
      country: "O'zbekiston"
    }
  ];

  for (const scholar of ulamolar) {
    await prisma.scholar.upsert({
      where: { id: scholar.id },
      update: {},
      create: scholar
    });
  }

  console.log('✅ Baza muvaffaqiyatli to\'ldirildi! (Seeded)');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
