@echo off
chcp 65001 >nul
title 小视频管理系统 - 启动服务

echo ========================================
echo   小视频管理系统 - 一键启动脚本
echo ========================================
echo.

REM 检查 Java 环境
echo [1/4] 检查 Java 环境...
java -version >nul 2>&1
if %errorlevel% neq 0 (
    echo [错误] 未检测到 Java 环境，请先安装 JDK 1.8+
    pause
    exit /b 1
)
echo [成功] Java 环境检查通过

REM 检查 Maven 环境
echo.
echo [2/4] 检查 Maven 环境...
where mvn >nul 2>&1
if %errorlevel% neq 0 (
    echo [警告] 未检测到 Maven 环境，将尝试使用项目自带 Maven
    set MAVEN_HOME=C:\apache-maven-3.9.12
    set PATH=%MAVEN_HOME%\bin;%PATH%
)
echo [成功] Maven 环境检查通过

REM 启动后端服务
echo.
echo [3/4] 启动后端 Spring Boot 服务...
cd /d C:\Work\smallvideo\server
start "小视频后端服务" cmd /k "echo 正在启动 Spring Boot 服务... && mvn spring-boot:run"
echo [提示] 后端服务正在启动，请稍候...
timeout /t 5 /nobreak >nul

REM 检查并启动 Nginx
echo.
echo [4/4] 启动 Nginx 服务...
if exist C:\Work\smallvideo\nginx\nginx.exe (
    cd /d C:\Work\smallvideo\nginx
    start nginx.exe
    echo [成功] Nginx 服务已启动 (端口 8081)
) else (
    echo [警告] 未找到 Nginx，请确认 Nginx 已安装到 C:\Work\smallvideo\nginx\
    echo [提示] 您可以手动启动 Nginx，或直接访问 http://localhost:8080/ 使用后端服务
)

echo.
echo ========================================
echo   服务启动完成！
echo ========================================
echo.
echo   访问地址:
echo   - 前端页面：http://localhost:8081/
echo   - 后端 API:  http://localhost:8080/
echo   - 上传文件：http://localhost:8081/upload/
echo.
echo   默认账号：admin / admin
echo.
echo   按任意键查看服务状态...
pause >nul

REM 检查端口状态
echo.
echo [服务状态检查]
netstat -ano | findstr ":8080" >nul 2>&1
if %errorlevel% equ 0 (
    echo [成功] 后端服务 (8080) 运行中
) else (
    echo [警告] 后端服务 (8080) 未启动
)

netstat -ano | findstr ":80 " >nul 2>&1
if %errorlevel% equ 0 (
    echo [成功] Nginx 服务 (80) 运行中
) else (
    echo [提示] Nginx 服务 (80) 未运行
)

echo.
pause
