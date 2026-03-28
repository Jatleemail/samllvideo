@echo off
chcp 65001 >nul
title 小视频管理系统 - 一键部署脚本

echo ========================================
echo   小视频管理系统 - 一键部署脚本
echo ========================================
echo.

REM 检查 Java 环境
echo [1/5] 检查 Java 环境...
java -version >nul 2>&1
if %errorlevel% neq 0 (
    echo [错误] 未检测到 Java 环境，请先安装 JDK 1.8+
    pause
    exit /b 1
)
echo [成功] Java 环境检查通过

REM 检查 Maven 环境
echo.
echo [2/5] 检查 Maven 环境...
where mvn >nul 2>&1
if %errorlevel% neq 0 (
    echo [警告] 未检测到 Maven 环境
    set MAVEN_HOME=C:\apache-maven-3.9.12
    set PATH=%MAVEN_HOME%\bin;%PATH%
)
echo [成功] Maven 环境检查通过

REM 构建项目
echo.
echo [3/5] 构建项目...
cd /d C:\Work\smallvideo\server
call mvn clean package -DskipTests
if %errorlevel% neq 0 (
    echo [错误] 构建失败
    pause
    exit /b 1
)
echo [成功] 项目构建完成

REM 停止已有服务
echo.
echo [4/5] 停止已有服务...
cd /d C:\Work\smallvideo\nginx
if exist nginx.exe (
    nginx.exe -s stop 2>nul
    echo [提示] Nginx 服务已停止
)

for /f "tokens=5" %%a in ('netstat -aon ^| findstr ":8080" ^| findstr "LISTENING"') do (
    taskkill /F /PID %%a >nul 2>&1
    echo [提示] 后端服务已停止 (PID: %%a)
)
echo [成功] 旧服务已清理

REM 启动后端服务
echo.
echo [5/5] 启动服务...
cd /d C:\Work\smallvideo\server
start "SpringBoot" cmd /k "title 小视频后端服务 && echo Starting Spring Boot... && cd /d C:\Work\smallvideo\server && mvn spring-boot:run"
echo [提示] 后端服务正在启动...
ping -n 15 127.0.0.1 >nul

cd /d C:\Work\smallvideo\nginx
if exist nginx.exe (
    nginx.exe -s stop 2>nul
    ping -n 2 127.0.0.1 >nul
    start nginx.exe
    echo [成功] Nginx 服务已启动 (端口 8081)
) else (
    echo [警告] 未找到 Nginx
)

echo.
echo ========================================
echo   部署完成！
echo ========================================
echo.
echo   访问地址:
echo   - 前端页面：http://localhost:8081/
echo   - 后端 API:  http://localhost:8080/
echo   - 上传文件：http://localhost:8081/upload/
echo.
echo   默认账号：admin / admin
echo.

echo [服务状态检查]
ping -n 5 127.0.0.1 >nul
netstat -ano | findstr ":8080" >nul 2>&1
if %errorlevel% equ 0 (
    echo [成功] 后端服务 (8080) 运行中
) else (
    echo [警告] 后端服务 (8080) 未启动
)

netstat -ano | findstr ":8081" >nul 2>&1
if %errorlevel% equ 0 (
    echo [成功] Nginx 服务 (8081) 运行中
) else (
    echo [警告] Nginx 服务未运行
)

echo.
echo 按任意键退出...
pause >nul
