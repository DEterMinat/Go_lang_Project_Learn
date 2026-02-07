# Step 11: Strict Input Validation 🛡️

อย่าไว้ใจข้อมูลจาก User! เราต้องตรวจสอบก่อนเสมอว่าข้อมูลถูกต้องหรือไม่
เราจะใช้ **go-playground/validator** ซึ่งเป็น Standard ของชาว Go

## 📦 ติดตั้ง Library

```bash
go get github.com/go-playground/validator/v10
```

## 📝 สร้าง Struct พร้อม Rules (DTO)

ใน `models` หรือ `dto` ให้ใส่ Tag `validate`

```go
type CreateUserRequest struct {
    Email    string `json:"email" validate:"required,email"`
    Password string `json:"password" validate:"required,min=8"`
    Age      int    `json:"age" validate:"gte=18,lte=100"`
}
```

## 🛠️ เขียน Function Validate Helper

สร้างไฟล์ `internal/utils/validator.go`

```go
package utils

import (
    "github.com/go-playground/validator/v10"
    "github.com/gofiber/fiber/v2"
)

var validate = validator.New()

type ErrorResponse struct {
    Field string
    Tag   string
}

func ValidateStruct(s interface{}) []*ErrorResponse {
    var errors []*ErrorResponse
    err := validate.Struct(s)
    if err != nil {
        for _, err := range err.(validator.ValidationErrors) {
            var element ErrorResponse
            element.Field = err.StructNamespace()
            element.Tag = err.Tag()
            errors = append(errors, &element)
        }
    }
    return errors
}
```

## 🔌 เรียกใช้ใน Handler

```go
func CreateUser(c *fiber.Ctx) error {
    user := new(dto.CreateUserRequest)
    if err := c.BodyParser(user); err != nil {
        return c.Status(400).SendString(err.Error())
    }

    // ตรวจสอบข้อมูล!
    errors := utils.ValidateStruct(*user)
    if errors != nil {
        return c.Status(400).JSON(errors)
    }

    // ผ่านแล้ว ทำงานต่อ...
    return c.SendString("Valid!")
}
```

---

**Next Step:** เสริมความปลอดภัยด้วย JWT ใน Step 12 👉
