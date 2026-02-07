# Step 12: Security with Middleware & JWT 🔐

API ของเราใครจะเข้าก็ได้... ไม่ดีแน่!
เราต้องมี **Door Guard (Middleware)** และ **บัตรผ่าน (JWT)**

## 📦 ติดตั้ง Library

```bash
go get github.com/gofiber/jwt/v3
go get github.com/golang-jwt/jwt/v4
```

## 🧠 Concept: Middleware

Middleware คือฟังก์ชันที่ดักหน้าก่อนถึง Handler จริง
Request -> [Middleware Check Token] -> [Handler]

## 🛠️ สร้าง Login Handler (เพื่อแจกบัตร)

ใน `handlers/auth_handler.go`

```go
func Login(c *fiber.Ctx) error {
    // 1. เช็ค User/Pass (สมมุติว่าถูก)

    // 2. สร้าง Token
    claims := jwt.MapClaims{
        "name":  "John Doe",
        "admin": true,
        "exp":   time.Now().Add(time.Hour * 72).Unix(),
    }

    token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
    t, err := token.SignedString([]byte("secret")) // "secret" ควรอยู่ใน .env

    return c.JSON(fiber.Map{"token": t})
}
```

## 🛡️ ป้องกัน Route (Protected Routes)

ใน `routes.go`

```go
import jwtware "github.com/gofiber/jwt/v3"

func SetupRoutes(app *fiber.App) {
    // Public
    app.Post("/login", handlers.Login)

    // Private Group
    api := app.Group("/api", jwtware.New(jwtware.Config{
        SigningKey: []byte("secret"),
    }))

    // ต้องมี Token ถึงจะเข้าได้
    api.Get("/users", handlers.GetUsers)
}
```

---

**Next Step:** จัดการ Error ให้สวยงามใน Step 13 👉
