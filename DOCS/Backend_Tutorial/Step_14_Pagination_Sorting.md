# Step 14: Pagination & Sorting 📄

ข้อมูลมีเป็นล้าน จะโหลดทีเดียวหมดไม่ได้! ต้องแบ่งหน้า
เราจะใช้ **GORM Scopes** เพื่อทำ Reusable Pagination

## 🛠️ สร้าง Helper Scope

สร้างไฟล์ `internal/models/scopes.go`

```go
package models

import (
    "gorm.io/gorm"
    "strconv"
    "github.com/gofiber/fiber/v2"
)

func Paginate(c *fiber.Ctx) func(db *gorm.DB) *gorm.DB {
    return func(db *gorm.DB) *gorm.DB {
        page, _ := strconv.Atoi(c.Query("page", "1"))
        limit, _ := strconv.Atoi(c.Query("limit", "10"))

        switch {
        case limit > 100:
            limit = 100
        case limit <= 0:
            limit = 10
        }

        offset := (page - 1) * limit
        return db.Offset(offset).Limit(limit)
    }
}
```

## 🔌 เรียกใช้ใน Repository

```go
func (r *userRepo) GetAll(c *fiber.Ctx) ([]models.User, error) {
    var users []models.User

    // เรียกใช้ Scope Paginate ได้เลย!
    result := r.db.Scopes(models.Paginate(c)).Find(&users)

    return users, result.Error
}
```

## 🧪 การใช้งาน

User ยิงมาที่:
`/api/users?page=2&limit=5`

---

**Next Step:** อัปโหลดไฟล์รูปภาพใน Step 15 👉
