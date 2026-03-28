@echo off
chcp 65001 >nul
title 小视频管理系统 - 停止服务

echo ========================================
echo   小视频管理系统 - 一键停止脚本
echo ========================================
echo.

REM 停止 Nginx
echo [1/2] 停止 Nginx 服务...
cd /d C:\Work\smallvideo\nginx
if exist nginx.exe (
    nginx.exe -s stop
    echo [成功] Nginx 服务已停止
) else (
    echo [提示] 未找到 Nginx，跳过
)

REM 停止后端服务
echo.
echo [2/2] 停止后端 Spring Boot 服务...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr ":8080"') do (
    taskkill /F /PID %%a >nul 2>&1
)
echo [成功] 后端服务已停止

echo.
echo ========================================
echo   所有服务已停止
echo ========================================
echo.
pause
