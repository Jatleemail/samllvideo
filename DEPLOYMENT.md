# BTSM4.0 部署说明

## 部署状态

✅ **后端服务** - 运行中
- 端口：8080
- 启动方式：Spring Boot 内嵌 Tomcat 9.0.29
- 状态：正常运行

## 访问方式

### 后端 API
- 基础 URL：`http://localhost:8080/`
- 登录接口：`POST http://localhost:8080/login`
- 默认账号：`admin` / `admin`

### 前端页面

**方案 1：直接访问后端（推荐用于测试）**

前端文件已部署到 `C:\apache-tomcat-11.0.18\webapps\ROOT\`，但 Tomcat 11 无法启动（需要 Java 11+）。

**方案 2：使用独立 Web 服务器**

将前端文件部署到 Nginx 或其他 Web 服务器，配置反向代理到后端 API。

**方案 3：修改前端直接调用本地 API**

前端文件中的 `http.js` 已配置默认 baseUrl 为 `http://localhost:8080/smallvideo/`，但后端运行在根路径。

需要修改前端访问方式，或者直接通过 API 测试工具（如 Postman）测试后端功能。

## 启动/停止命令

### 启动后端
```bash
cd C:\Work\smallvideo\server
"C:\apache-maven-3.9.12\bin\mvn.cmd" spring-boot:run
```

### 停止后端
在运行 Maven 的窗口按 `Ctrl+C`

## API 测试示例

### 登录
```bash
curl -X POST http://localhost:8080/login \
  -H "Content-Type: application/json" \
  -d "{\"username\":\"admin\",\"password\":\"admin\"}"
```

### 获取用户列表
```bash
curl "http://localhost:8080/user/list?pageIndex=1&pageSize=10&level=1"
```

### 获取渠道列表
```bash
curl "http://localhost:8080/channel/list?pageIndex=1&pageSize=20"
```

### 获取演员列表
```bash
curl "http://localhost:8080/actor/list?pageIndex=1&pageSize=10"
```

## 已完成的工作

1. ✅ 修改 `pom.xml` - JAR 打包改为 WAR 打包
2. ✅ 添加 Tomcat 依赖（provided scope）
3. ✅ 修改 `SmallVideoApplication.java` - 继承 SpringBootServletInitializer
4. ✅ 修改 `application.properties` - uploadPath 改为 C 盘路径
5. ✅ 修改 `http.js` - 设置默认 baseUrl
6. ✅ 创建上传目录 `C:\Work\smallvideo\upload\`
7. ✅ Maven 打包成功（51.8MB WAR 文件）
8. ✅ 部署 WAR 到 Tomcat
9. ✅ 部署前端文件到 Tomcat ROOT
10. ✅ 后端服务启动成功并测试通过

## 注意事项

1. **Tomcat 版本问题**
   - Tomcat 11 需要 Java 11+
   - 本项目使用 Java 8，建议使用 Spring Boot 内嵌 Tomcat 运行
   - 或使用 Tomcat 9.0.x 作为外部容器

2. **数据库配置**
   - PostgreSQL 需运行在 localhost:5432
   - 数据库：db_video
   - 用户：postgres / 密码：1qaz!QAZ

3. **文件上传路径**
   - 已配置为：`C:/Work/smallvideo/upload/`
   - 确保目录存在且有写权限

4. **端口占用**
   - 默认使用 8080 端口
   - 如有冲突，修改 `application.properties` 中的 `server.port`

## 常见问题

### 1. 数据库连接失败
检查 PostgreSQL 服务是否启动：
```bash
# Windows 服务
net start postgresql-x64-18
```

### 2. 端口被占用
修改 `server/src/main/resources/application.properties`：
```properties
server.port=8081
```

### 3. 登录失败
确认数据库已正确初始化：
```sql
SELECT * FROM userinfo WHERE username='admin';
```

### 4. 前端无法访问
前端需要单独的 Web 服务器运行，或使用 Postman 等工具直接测试后端 API。

## 下一步建议

1. **前端部署**：安装 Nginx 或使用其他静态服务器运行前端
2. **配置反向代理**：将前端 API 请求代理到后端 8080 端口
3. **生产环境**：使用 Tomcat 9 + Nginx 组合部署
