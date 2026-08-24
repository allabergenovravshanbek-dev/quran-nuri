@echo off
title Quran Nuri - GitHub Push
echo ========================================================
echo   Qur'on Nuri - Yangilanishlarni GitHub'ga yuklash
echo ========================================================
echo.
set "PATH=%LOCALAPPDATA%\Programs\Git\cmd;%PATH%"
cd /d "d:\programms\quran-nuri\quran-nuri"

echo 1. O'zgarishlar tekshirilmoqda...
git add .
git commit -m "Quron oqish, hifz rejimi, tafsir va matematika yangilandi"

echo.
echo 2. GitHub'ga yuklanmoqda (Push)...
echo    (Agar birinchi marta bo'lsa, brauzerda tasdiqlash oynasi chiqishi mumkin)
echo.
git push -u origin main

echo.
echo ========================================================
echo   Tayyor! O'zgarishlar GitHub va Vercel'ga yuklandi.
echo ========================================================
pause
