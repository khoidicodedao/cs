@echo off
chcp 65001 > nul
title On Thi Ly Thuyet Phong Thu Mang Chuyen Sau Cap 3
echo =======================================================================
echo   KHOI CHAY UNG DUNG ON THI PHONG THU MANG CHUYEN SAU CAP 3 (700 CAU)
echo =======================================================================
echo.
echo Dang khoi chay may chu Node.js tai http://localhost:3000 ...
echo Vui long giu cua so nay trong khi su dung.
echo.

start "" "http://localhost:3000"
node server/index.js
pause

