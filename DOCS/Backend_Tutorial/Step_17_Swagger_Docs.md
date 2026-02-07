# Step 17: API Docs with Swagger (OpenAPI) 📜

ไม่ต้องมานั่งเขียน Docs API ใน Word แล้ว!
เราจะใช้ `swaggo` อ่าน Comment ใน Code เราแล้ว Gen หน้าเว็บ Docs ให้เลย

## 📦 ติดตั้ง

```bash
go get -u github.com/swaggo/swag/cmd/swag
go get -u github.com/gofiber/swagger
go get -u github.com/swaggo/fiber-swagger
```

## 📝 เขียน Comment เหนือ Handler

```go
// GetUsers godoc
// @Summary Get all users
// @Description Get list of users with pagination
// @Tags Users
// @Accept  json
// @Produce  json
// @Success 200 {array} models.User
// @Router /api/users [get]
func (h *UserHandler) GetUsers(c *fiber.Ctx) error { ... }
```

## ⚙️ Generate Docs

รันคำสั่ง:

```bash
swag init -g cmd/server/main.go
```

(จะได้โฟลเดอร์ `docs/` โผล่มา)

## 🔌 เปิดใช้งานใน `main.go`

```go
import "github.com/gofiber/swagger"
import _ "my-go-fiber-project/docs" // อย่าลืม import นี้

func main() {
    // ...
    app.Get("/swagger/*", swagger.HandlerDefault)
}
```

เข้า `http://localhost:3000/swagger/index.html` แล้วตะลึง!

---

**Next Step:** ห่อใส่กล่อง Docker Optimization ใน Step 18 👉
