@echo off
chcp 65001 >nul
title 杨紫涵微博模仿 - 后端服务
echo.
echo ========================================
echo   杨紫涵 微博模仿项目 - 启动后端
echo   后端端口: 8129
echo   访问地址: http://xinxinlocalhost:8129
echo ========================================
echo.
cd /d "%~dp0backend"
node app.js
pause
