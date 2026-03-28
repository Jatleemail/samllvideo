# 小视频管理系统 - Nginx 部署说明

## 一、Nginx 功能说明

在本项目中，Nginx 主要提供以下功能：

### 1. 静态文件服务器
- 托管前端页面（Vue.js + Element UI）
- 提供 CSS、JS、图片等静态资源访问
- 支持 SPA 路由（try_files 配置）

### 2. 反向代理
- 将 API 请求代理到后端 Spring Boot 服务（8080 端口）
- 统一访问入口，避免跨域问题
- 支持负载均衡（可选扩展）

### 3. 文件访问服务
- 提供上传文件的静态访问
- 支持目录浏览（autoindex）

## 二、部署架构

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   用户       │────▶│   Nginx     │────▶│ Spring Boot │
│  浏览器      │     │  (8081)     │     │   (8080)    │
└─────────────┘     └──────┬──────┘     └──────┬──────┘
                           │                   │
                           ▼                   ▼
                    ┌─────────────┐     ┌─────────────┐
                    │ 前端静态文件 │     │  PostgreSQL │
                    │  C:/Work/...│     │  (5432)     │
                    └─────────────┘     └─────────────┘
```

## 三、配置文件说明

### Nginx 配置位置
`C:\Work\smallvideo\nginx\conf\nginx.conf`

### 关键配置项
```nginx
server {
    listen       8081;              # Nginx 监听端口
    server_name  localhost;
    
    # 前端静态文件
    location / {
        root   C:/Work/smallvideo/ui;
        index  index.html;
        try_files $uri $uri/ /index.html;  # SPA 路由支持
    }
    
    # 反向代理到后端
    location /smallvideo/ {
        proxy_pass http://localhost:8080/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
    
    # 上传文件访问
    location /upload/ {
        alias C:/Work/smallvideo/upload/;
        autoindex on;  # 启用目录浏览
    }
}
```

## 四、部署步骤

### 1. 环境准备
- ✅ PostgreSQL 数据库已安装
- ✅ Java JDK 1.8+ 已安装
- ✅ Maven 已安装
- ✅ Nginx 已部署到 `C:\Work\smallvideo\nginx\`

### 2. 启动服务

#### 方式一：使用一键启动脚本
```batch
C:\Work\smallvideo\start-all.bat
```

#### 方式二：手动启动
```batch
# 1. 启动后端服务
cd C:\Work\smallvideo\server
mvn spring-boot:run

# 2. 启动 Nginx（新窗口）
cd C:\Work\smallvideo\nginx
nginx
```

### 3. 停止服务

#### 使用一键停止脚本
```batch
C:\Work\smallvideo\stop-all.bat
```

#### 手动停止
```batch
# 停止 Nginx
cd C:\Work\smallvideo\nginx
nginx -s stop

# 停止后端
# 在运行 Maven 的窗口按 Ctrl+C
```

## 五、访问地址

| 服务 | 地址 | 说明 |
|------|------|------|
| 前端页面 | http://localhost:8081/ | 主页面 |
| 后端 API | http://localhost:8080/ | 直接使用后端 API |
| 通过 Nginx 访问 API | http://localhost:8081/smallvideo/ | 通过反向代理 |
| 上传文件目录 | http://localhost:8081/upload/ | 查看上传的文件 |

## 六、测试验证

### 1. 测试 Nginx 是否正常
```bash
curl http://localhost:8081/
# 应返回前端页面 HTML
```

### 2. 测试后端 API
```bash
# 登录接口
curl -X POST http://localhost:8080/login ^
  -H "Content-Type: application/json" ^
  -d "{\"username\":\"admin\",\"password\":\"admin\"}"

# 获取用户列表
curl "http://localhost:8080/user/list?pageIndex=1&pageSize=10"
```

### 3. 测试反向代理
```bash
curl http://localhost:8081/smallvideo/login ^
  -X POST ^
  -H "Content-Type: application/json" ^
  -d "{\"username\":\"admin\",\"password\":\"admin\"}"
```

## 七、常见问题

### 1. 端口冲突
**问题**: 8081 端口被占用
**解决**: 修改 `nginx.conf` 中的 `listen` 端口

### 2. 后端服务启动失败
**检查项**:
- 数据库是否运行
- 数据库配置是否正确
- 端口 8080 是否被占用

### 3. 前端页面空白
**检查项**:
- 浏览器控制台是否有错误
- `http.js` 中的 baseUrl 配置
- Nginx 日志 `C:\Work\smallvideo\nginx\logs\error.log`

### 4. API 请求失败
**检查项**:
- 后端服务是否运行
- Nginx 反向代理配置是否正确
- 防火墙设置

## 八、日志位置

| 日志类型 | 路径 |
|---------|------|
| Nginx 访问日志 | `C:\Work\smallvideo\nginx\logs\access.log` |
| Nginx 错误日志 | `C:\Work\smallvideo\nginx\logs\error.log` |
| 后端日志 | 控制台输出 |

## 九、生产环境建议

1. **端口调整**: 将 Nginx 改为 80 端口（需关闭占用 80 端口的服务）
2. **HTTPS**: 配置 SSL 证书，启用 HTTPS
3. **静态资源缓存**: 添加缓存策略提高性能
4. **日志轮转**: 配置日志切割
5. **安全加固**: 
   - 限制请求大小
   - 配置访问频率限制
   - 隐藏 Nginx 版本号

## 十、文件清单

```
C:\Work\smallvideo\
├── nginx/                    # Nginx 安装目录
│   ├── conf/
│   │   └── nginx.conf       # Nginx 配置文件
│   ├── logs/                # 日志目录
│   └── nginx.exe            # Nginx 执行程序
├── server/                   # 后端代码目录
│   └── src/                 # Java 源代码
├── ui/                       # 前端代码目录
│   ├── index.html           # 前端首页
│   ├── js/                  # JavaScript 文件
│   └── css/                 # CSS 文件
├── upload/                   # 上传文件目录
├── start-all.bat            # 一键启动脚本
└── stop-all.bat             # 一键停止脚本
```

## 十一、当前部署状态

- ✅ Nginx 已安装并配置（端口 8081）
- ✅ 启动脚本已创建
- ✅ 停止脚本已创建
- ⏳ 后端服务启动中...
- ✅ 数据库已就绪

---
**创建时间**: 2026-03-11
**最后更新**: 2026-03-11
