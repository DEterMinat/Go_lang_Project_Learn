# Step 7: Wiring Main & Routes

ขั้นตอนสุดท้าย คือการร้อยทุกอย่างเข้าด้วยกันที่ `main.go` และ `routes.go`
เหมือนการต่อจิ๊กซอว์ 🧩

## 📝 Code: routes.go

ไปที่ `internal/routes/routes.go`

```go
package routes

import (
	"github.com/gofiber/fiber/v2"
	"my-go-fiber-project/internal/handlers"
	"my-go-fiber-project/internal/repository"
	"my-go-fiber-project/internal/service"
)

func SetupRoutes(app *fiber.App) {
	// 🚧 Wiring (ต่อสายไฟ)
	// สร้าง Repo -> ส่งให้ Service -> ส่งให้ Handler
	userRepo := repository.NewUserRepository()
	userService := service.NewUserService(userRepo)
	userHandler := handlers.NewUserHandler(userService)

	// 🚦 Route
	api := app.Group("/api")
	api.Get("/users", userHandler.GetUsers) // เมื่อเข้า /api/users ให้เรียก GetUsers
}
```

## 📝 Code: main.go

ไปที่ `cmd/server/main.go`

```go
package main

import (
	"log"
	"github.com/gofiber/fiber/v2"
	"my-go-fiber-project/internal/routes"
)

func main() {
	app := fiber.New()

	// เรียก SetupRoutes
	routes.SetupRoutes(app)

	// รัน Server ที่ Port 3000
	log.Fatal(app.Listen(":3000"))
}
```

---

## ✨ เสร็จสมบูรณ์!

ตอนนี้คุณมี Backend ที่โครงสร้างแข็งแรงมากแล้ว! ทดลองรันได้เลย:

```bash
cd Backend
go run ./cmd/server/main.go
```

(เปิด browser ไปที่ `http://localhost:3000/api/users`)
