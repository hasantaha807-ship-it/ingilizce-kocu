@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo.
echo === Ingilizce Kocu: GitHub'a gonderiliyor ===
echo.
if exist deploy.yml (
  if not exist .github\workflows mkdir .github\workflows
  move /Y deploy.yml .github\workflows\deploy.yml >nul
  echo Yayinlama ayari yerine tasindi.
)
if exist workflows-yeni\*.yml (
  if not exist .github\workflows mkdir .github\workflows
  move /Y workflows-yeni\*.yml .github\workflows\ >nul
  rmdir workflows-yeni 2>nul
  echo Yeni GitHub islemleri yerine tasindi.
)
if exist bildirim-gizli-anahtar.txt (
  git check-ignore -q bildirim-gizli-anahtar.txt || (echo HATA: gizli anahtar dosyasi korunmuyor, durduruldu. & pause & exit /b 1)
)
git config user.name >nul 2>&1 || git config --global user.name "Hasan Taha Yetis"
git config user.email >nul 2>&1 || git config --global user.email "hasantaha807-ship-it@users.noreply.github.com"
if not exist .git git init -b main
git remote get-url origin >nul 2>&1 || git remote add origin https://github.com/hasantaha807-ship-it/ingilizce-kocu.git
git add .
git commit -m "Guncelleme %date% %time:~0,5%" || echo (Yeni degisiklik yok, yine de gonderiliyor)
git branch -M main
git push -u origin main
echo.
if errorlevel 1 (echo HATA: Gonderilemedi. Bu pencerenin ekran goruntusunu Claude'a at.) else (echo TAMAM! 1-2 dakika icinde: https://hasantaha807-ship-it.github.io/ingilizce-kocu/)
echo.
pause
