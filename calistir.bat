@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Ingilizce Kocu gelistirme sunucusu baslatiliyor...
echo Kapatmak icin bu pencereyi kapat.
npm run dev
pause
