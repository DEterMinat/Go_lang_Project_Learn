# Step 6: Create Handler (Transport Layer)

ด่านหน้าคือ **Handler** (บางที่เรียก Controller) คนรับแขก HTTP Request
ไปที่ไฟล์: `internal/handlers/user_handler.go`

## 📝 Code

```go
package handlers

import (
	"github.com/gofiber/fiber/v2"
	"my-go-fiber-project/internal/service"
)

type UserHandler struct {
	service service.UserService // ต้องมี Service (หัวหน้างาน) ให้ปรึกษา
}

func NewUserHandler(service service.UserService) *UserHandler {
	return &UserHandler{service: service}
}

// Method นี้แหละที่จะทำงานเมื่อ User เข้า URL
func (h *UserHandler) GetUsers(c *fiber.Ctx) error {
	// 1. เรียก Service
	users, err := h.service.GetUsers()

	// 2. ถ้ามี Error ตอบ 500
	if err != nil {
		return c.Status(500).JSON(fiber.Map{"error": err.Error()})
	}

	// 3. ถ้าสำเร็จ ตอบ JSON 200
	return c.JSON(fiber.Map{
		"status": "success",
		"data":   users,
	})
}
```

## 🔍 อธิบาย

- `c *fiber.Ctx`: คือ Context ของ Fiber มีทุกอย่างที่เกี่ยวกับ Request และ Response
- `c.JSON(...)`: ฟังก์ชันมหัศจรรย์ที่แปลง Struct เป็น JSON แล้วส่งกลับให้ Frontend ทันที

---

**Next Step:** ประกอบร่างทุกอย่างเข้าด้วยกัน Step 7 👉
