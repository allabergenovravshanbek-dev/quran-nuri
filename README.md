# Qur'an Nuri - Islomiy va Ilmiy Ekotizim

Qur'an Nuri — bu Qur'oni Karim, Tafsir, Hadis va zamonaviy ilm-fanni bir joyda jamlagan, O'rta Osiyo va o'zbekzabon foydalanuvchilar uchun mo'ljallangan yagona raqamli platforma. 

Loyiha eng zamonaviy texnologiyalar va 100% ishonchli (tasdiqlangan) manbalar asosida "Muvozanat va Aniqlik" oltin qoidasiga ko'ra qurilgan.

## 🚀 Texnologik Stack (Arxitektura)
- **Frontend:** Next.js 14+ (App Router), React, Tailwind CSS
- **UI Komponentlar:** Shadcn UI, Lucide Icons (sodda va minimalist dizayn)
- **Backend & API:** Next.js Server Components, Server Actions
- **Ma'lumotlar Bazasi (ORM):** Prisma ORM (SQLite / PostgreSQL)
- **Sun'iy Intellekt:** "Anti-Hallucination" qoidasi ostida ishlovchi AI moduli

## 📚 Asosiy Bo'limlar va Imkoniyatlar

### 1. Qur'on va Audio (Hifz)
- Har bir oyatni arabcha o'qish, tarjimasini ko'rish va audio shaklida tinglash.
- **Yodlash (Hifz) rejimi:** Qori ovozini 5-10 marta takrorlash (Loop) va matnni yashirib o'zini tekshirish.
- **Offline (PWA):** Internetsiz o'qish uchun suralarni qurilmaga yuklab olish.
- Matndagi har qanday xatolikni adminlarga xabar berish (Jamoatchilik nazorati).

### 2. Universal Qidiruv (Search Engine)
- Google kabi juda sodda interfeys.
- Foydalanuvchi bitta qidiruv orqali ham **Qur'on**, ham **Sahihi Buxoriy**, ham **Sunani Termiziy** va ulamolar kitoblaridan natijalarni alohida kartochkalarda ko'radi.

### 3. Tafsir va Fiqh (Tasdiqlangan Manbalar)
- Oyat tagidagi "Tafsir" tugmasi bosilganda Shayx Muhammad Sodiq Muhammad Yusufning **"Tafsiri Hilol"** asari prioritet (1-tab) sifatida ochiladi. Yonida Klassik tafsirlar joylashadi.
- Fiqhiy savollar va AI javoblari qat'iyan **islom.uz, muslim.uz, fatvo.uz va savollar.islom.uz** saytlariga tayanadi. Dastur o'zidan fatvo bermaydi.

### 4. Ilm va Matematika Laboratoriyasi
- **Mo'jizalar tekshiruvi:** Qur'ondagi har qanday mo'jizaviy da'voni (Masalan, "kun" so'zining 365 marta kelishi) qanday sanalganligini ilmiy metodika asosida ko'rsatib beradi.
- **Matematika:** Oyat va suralarning harf, so'z chastotalarini vizual grafiklarda (Chart) aks ettiradi.

### 5. O'rta Osiyo Ulamolari Kutubxonasi
- Imom Buxoriy, Imom Termiziy, Bahouddin Naqshband kabi ulamolarning shaxsiy profillari va ularning yozgan asarlarini elektron o'qish / PDF yuklab olish imkoniyati.

## 🛠 O'rnatish va Ishga tushirish

1. **Paketlarni o'rnatish:**
   ```bash
   npm install
   ```

2. **Ma'lumotlar bazasini yaratish (Prisma):**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

3. **Boshlang'ich ma'lumotlarni yozish (Seed):**
   ```bash
   npx tsx prisma/seed.ts
   ```

4. **Dasturni ishga tushirish:**
   ```bash
   npm run dev
   ```
   *Dastur http://localhost:3000 manzilida ochiladi.*

## 🔒 Xavfsizlik va Ma'lumot Aniqligi
Dasturdagi har bir diniy matn ma'lumotlar bazasi orqali markazlashgan holda boshqariladi. Xatoliklar ehtimolini kamaytirish maqsadida foydalanuvchilar qidiruv va AI moduli orqali olingan ma'lumotlarning aniq ishonchli havolasini (Link) doimiy ravishda ko'rib turishadi.
