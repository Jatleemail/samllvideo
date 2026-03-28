# Agent Instructions for Small Video Management System

## Project Overview
Spring Boot 2.6.6 Java web application built with Maven, packaged as WAR. Uses MyBatis for database operations, PostgreSQL as the database, and Druid as the connection pool. Follows a standard 3-tier architecture: controllers → services → mappers.

- **Main class**: `com.zh.smallvideo.SmallVideoApplication`
- **Default port**: `8080`
- **Working directory**: `C:/Work/smallvideo/server/`
- **Upload path**: `C:/Work/smallvideo/upload/` (configurable in `application.properties`)

---

## Build & Run Commands

```bash
# Build WAR (skip tests)
mvn clean package -DskipTests

# Build and run tests
mvn clean package

# Run the application (dev profile)
mvn spring-boot:run -Dspring-boot.run.profiles=dev

# Clean build artifacts
mvn clean

# Resolve dependencies only
mvn dependency:resolve
```

## Test Commands

> **Note**: This project currently has NO test files. When adding tests, use the following:

```bash
# Run all tests
mvn test

# Run a single test class
mvn test -Dtest=UserControllerTest

# Run a single test method
mvn test -Dtest=UserControllerTest#testFindUserById

# Run tests with dev profile
mvn test -Dspring.profiles.active=dev

# Skip tests during build
mvn package -DskipTests
```

## VS Code Debugging

- Debug config: `.vscode/launch.json` → `Debug (Launch) - SmallVideoApplication`
- Press `F5` to start; wait for `Started SmallVideoApplication in X.XXX seconds`
- Then open browser at `http://localhost:8080`
- Attach config available on port `5005` for remote debugging

---

## Package Structure

```
com.zh.smallvideo
├── SmallVideoApplication.java     # Entry point + global CORS config
├── config/                        # MultipartConfig (10MB/file, 50MB total)
├── common/                        # RespBean, ResponseCode, enums, shared params
├── controller/                    # 14 REST controllers
├── service/                       # 12 service interfaces
│   └── impl/                      # Service implementations
├── mapper/                        # 13 MyBatis mapper interfaces
└── entity/                        # 35+ entity/DTO classes
```

MyBatis XML mappers: `src/main/resources/mybatis/mapper/*.xml`  
MyBatis config: `src/main/resources/mybatis/config/mybatis-config.xml`

---

## Code Style Guidelines

### Imports
- Use explicit imports — no wildcards (`*`)
- Import order:
  1. Standard Java libraries (`java.*`, `javax.*`)
  2. Third-party libraries (Spring, MyBatis, Apache POI, etc.)
  3. Project-specific imports (`com.zh.smallvideo.*`)
- Sort alphabetically within each group

### Formatting
- **Indentation**: 4 spaces (no tabs)
- **Line length**: Maximum 120 characters
- **Braces**: Always use braces, even for single-line `if`/`for`/`while`
- **Spacing**: One space after keywords; no space before method parenthesis; one space around operators
- **Encoding**: UTF-8 everywhere

### Naming Conventions

| Type | Convention | Example |
|---|---|---|
| Classes | PascalCase | `UserController`, `VideoServiceImpl` |
| Interfaces | PascalCase | `UserInfoService`, `VideoMapper` |
| Methods | camelCase | `findUserById`, `updatePassword` |
| Variables | camelCase | `userInfo`, `pageIndex` |
| Constants | UPPER_SNAKE_CASE | `LOG_HOME`, `MAP_INT_SIZE` |
| Packages | lowercase.dots | `com.zh.smallvideo.controller` |

### Annotations

**Controllers**
```java
@RestController
@RequestMapping("/user")
public class UserController {
    @GetMapping("/list")
    @PostMapping("/add")
    @PutMapping("/update")
    @DeleteMapping("/delete")
}
```

**Services**
```java
@Service
public class UserInfoServiceImpl implements UserInfoService {
    @Autowired
    private UserInfoMapper userInfoMapper;
}
```

**Mappers**: annotated with `@Mapper`; scanned via `@MapperScan` on the main class.

---

## API Response Format

All controller methods **must** return `RespBean<T>`. Never return raw objects or `void`.

```java
// Success
RespBean.succ(data)               // status=200
RespBean.succ("custom msg", data) // status=200, custom message

// Error
RespBean.error(data)              // status=500
RespBean.error("custom msg", data)
```

`ResponseCode` values: `OK` (200), `UNAUTHORIZED` (401), `SERVICEEXCEPTION` (500).

---

## Error Handling

Every controller method must use try-catch and log exceptions:

```java
private static final Logger logger = LoggerFactory.getLogger(UserController.class);

@GetMapping("/list")
public RespBean list(@RequestParam int pageIndex) {
    try {
        List<UserInfo> users = userInfoService.findUsers(pageIndex);
        return RespBean.succ(users);
    } catch (Exception e) {
        logger.error("Failed to fetch user list: {}", e);
        return RespBean.error(e.getMessage());
    }
}
```

---

## Logging

- Framework: SLF4J + Logback (`src/main/resources/logging-config.xml`)
- Logger declaration: `private static final Logger logger = LoggerFactory.getLogger(Foo.class);`
- Log levels:
  - `INFO`: Business operation start/end
  - `ERROR`: Exception handling
  - `DEBUG`: MyBatis SQL (enabled in dev)
- Format: `yyyy-MM-dd HH:mm:ss.SSS [thread] LEVEL logger:line - message`

---

## Database Layer

- MyBatis XML mappers in `src/main/resources/mybatis/mapper/`
- Mapper interfaces in `src/main/java/com/zh/smallvideo/mapper/`
- Entity classes in `src/main/java/com/zh/smallvideo/entity/`
- Use named parameters (`#{paramName}`) in XML; avoid `${}` (SQL injection risk)
- Result maps must match entity field names exactly
- Database: PostgreSQL 42.2.28, connection pool: Druid 1.1.10

---

## Key Dependencies

| Library | Version | Purpose |
|---|---|---|
| Spring Boot | 2.6.6 | Framework |
| MyBatis Spring Boot Starter | 2.1.3 | ORM |
| PostgreSQL JDBC | 42.2.28 | Database driver |
| Druid | 1.1.10 | Connection pool |
| Apache POI | 3.17 | Excel import/export |
| JJWT | 0.9.0 | JWT authentication |
| FastJSON | 1.2.83 | JSON processing |
| Commons FileUpload | 1.5 | Multipart uploads |
| JUnit | 4.12 | Testing |

---

## Testing Guidelines (When Adding Tests)

- Test classes go in `src/test/java/` mirroring the main package structure
- Use JUnit 4 (`@Test`, `@Before`, `@After`) — configured in pom.xml
- Use `@SpringBootTest` for integration tests
- Use Mockito to mock service/mapper dependencies in unit tests
- Test both success and failure/exception paths
- Activate dev profile in tests: `@SpringBootTest(properties = "spring.profiles.active=dev")`

---

## Security

- Passwords are Base64-encoded via `Base64Util.decryptBASE64()`
- JWT tokens issued on login, validated on protected endpoints via `JwtHelper`
- CORS is globally enabled for all origins (development setup — restrict for production)
- Input validation must be implemented for all endpoints

---

## Development Workflow

1. Add entity class in `entity/`
2. Add mapper interface in `mapper/` and XML in `src/main/resources/mybatis/mapper/`
3. Add service interface in `service/` and implementation in `service/impl/`
4. Add REST controller in `controller/` with try-catch and `RespBean` responses
5. Verify compilation: `mvn clean package -DskipTests`
6. Test endpoints with Postman or curl
7. Add/update tests in `src/test/java/`

---

## Important Notes for Agents

- **Spring Boot version is 2.6.6** — avoid features introduced after 2.6.x
- **No tests currently exist** — add tests whenever modifying or adding code
- All API responses **must** use `RespBean<T>` — never return raw types
- MyBatis XML mapper must stay in sync with mapper interfaces and entity fields
- File upload size limits: 100MB per file, 1000MB per request (configurable)
- Excel import/export is implemented via Apache POI — extend existing patterns
- Do not hardcode upload paths; use the `uploadPath` property from `application.properties`
- JWT token is stored in the `UserInfo` entity and updated in the DB on each login
