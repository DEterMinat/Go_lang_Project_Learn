# Step 13: Global Error Handling 🚨

เบื่อไหมที่ต้องเขียน `if err != nil { return c.Status(500)... }` ซ้ำๆ?
Fiber ยอมให้เรากำหนดตัวจัดการ Error กลาง (Global) ได้!

## 🛠️ สร้าง Config Error Handler

ใน `main.go` ตอน `fiber.New()`

```go
func main() {
    config := fiber.Config{
        ErrorHandler: func(c *fiber.Ctx, err error) error {
            // Default Status Code = 500
            code := fiber.StatusInternalServerError

            // ถ้าเป็น Error ของ Fiber (เช่น 404 Route not found)
            if e, ok := err.(*fiber.Error); ok {
                code = e.Code
            }

            // ตอบ JSON Format เดียวกันทั้งแอป
            return c.Status(code).JSON(fiber.Map{
                "status":  "error",
                "message": err.Error(),
            })
        },
    }

    app := fiber.New(config)
    // ...
}
```

## 🧪 วิธีใช้

ใน Handler เวลาเจอ Error แค่โยน `return err` ออกไปเลย Fiber จะจับให้เอง

```go
func GetUser(c *fiber.Ctx) error {
    // ...
    if err != nil {
        return err // โยนให้ Global handler จัดการ
    }
    // ...
}

// หรือสร้าง Custom Error
if user == nil {
    return fiber.NewError(404, "User not found")
}
```

---

**Next Step:** ทำ Pagination และ Sorting ใน Step 14 👉
