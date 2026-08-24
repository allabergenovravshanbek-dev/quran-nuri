-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "email" TEXT NOT NULL,
    "name" TEXT,
    "role" TEXT NOT NULL DEFAULT 'USER',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Profile" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "readingTimeMin" INTEGER NOT NULL DEFAULT 0,
    "audioListenedMin" INTEGER NOT NULL DEFAULT 0,
    "lastReadAyahId" TEXT,
    CONSTRAINT "Profile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Surah" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "number" INTEGER NOT NULL,
    "nameArabic" TEXT NOT NULL,
    "nameTransliterated" TEXT NOT NULL,
    "nameMeaning" TEXT NOT NULL,
    "revelationPlace" TEXT NOT NULL,
    "ayahsCount" INTEGER NOT NULL
);

-- CreateTable
CREATE TABLE "Ayah" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "surahId" TEXT NOT NULL,
    "numberInSurah" INTEGER NOT NULL,
    "numberInQuran" INTEGER NOT NULL,
    "textArabic" TEXT NOT NULL,
    "transliteration" TEXT,
    CONSTRAINT "Ayah_surahId_fkey" FOREIGN KEY ("surahId") REFERENCES "Surah" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Word" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "ayahId" TEXT NOT NULL,
    "position" INTEGER NOT NULL,
    "arabic" TEXT NOT NULL,
    "root" TEXT,
    "grammar" TEXT,
    CONSTRAINT "Word_ayahId_fkey" FOREIGN KEY ("ayahId") REFERENCES "Ayah" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Translation" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "ayahId" TEXT NOT NULL,
    "language" TEXT NOT NULL,
    "text" TEXT NOT NULL,
    CONSTRAINT "Translation_ayahId_fkey" FOREIGN KEY ("ayahId") REFERENCES "Ayah" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Scholar" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "bio" TEXT,
    "madhhab" TEXT,
    "country" TEXT,
    "region" TEXT,
    "category" TEXT,
    "birthYear" INTEGER,
    "deathYear" INTEGER
);

-- CreateTable
CREATE TABLE "Tafsir" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "ayahId" TEXT NOT NULL,
    "scholarId" TEXT NOT NULL,
    "text" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    CONSTRAINT "Tafsir_ayahId_fkey" FOREIGN KEY ("ayahId") REFERENCES "Ayah" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Tafsir_scholarId_fkey" FOREIGN KEY ("scholarId") REFERENCES "Scholar" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "HadithSource" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "Hadith" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "sourceId" TEXT NOT NULL,
    "book" TEXT NOT NULL,
    "chapter" TEXT NOT NULL,
    "number" TEXT NOT NULL,
    "arabicText" TEXT NOT NULL,
    "translation" TEXT NOT NULL,
    "degree" TEXT NOT NULL,
    CONSTRAINT "Hadith_sourceId_fkey" FOREIGN KEY ("sourceId") REFERENCES "HadithSource" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Companion" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "bio" TEXT NOT NULL,
    "islamAcceptance" TEXT,
    "relationToProphet" TEXT
);

-- CreateTable
CREATE TABLE "Book" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "content" TEXT,
    "pdfUrl" TEXT,
    "authorId" TEXT NOT NULL,
    CONSTRAINT "Book_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "Scholar" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ScientificClaim" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "ayahId" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "tafsirOpinion" TEXT NOT NULL,
    "scientificOpinion" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    CONSTRAINT "ScientificClaim_ayahId_fkey" FOREIGN KEY ("ayahId") REFERENCES "Ayah" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Audio" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "surahId" TEXT,
    "ayahId" TEXT,
    "reciter" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "durationMs" INTEGER,
    CONSTRAINT "Audio_surahId_fkey" FOREIGN KEY ("surahId") REFERENCES "Surah" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Audio_ayahId_fkey" FOREIGN KEY ("ayahId") REFERENCES "Ayah" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Bookmark" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "ayahId" TEXT NOT NULL,
    CONSTRAINT "Bookmark_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Bookmark_ayahId_fkey" FOREIGN KEY ("ayahId") REFERENCES "Ayah" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Favorite" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "ayahId" TEXT NOT NULL,
    CONSTRAINT "Favorite_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Favorite_ayahId_fkey" FOREIGN KEY ("ayahId") REFERENCES "Ayah" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Profile_userId_key" ON "Profile"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Surah_number_key" ON "Surah"("number");

-- CreateIndex
CREATE UNIQUE INDEX "Ayah_numberInQuran_key" ON "Ayah"("numberInQuran");
