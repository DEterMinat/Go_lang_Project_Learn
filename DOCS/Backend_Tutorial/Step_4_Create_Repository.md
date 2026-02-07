# Step 4: Create Repository (Data Layer)

ชั้นถัดมาคือ **Repository** คนที่มีหน้าที่คุยกับ Database
ไปที่ไฟล์: `internal/repository/user_repo.go`

## 📝 Code

```go
package repository

import "my-go-fiber-project/internal/models"

// 1. Interface: สัญญาจ้างงาน
// บอกว่า Repository นี้ "ต้องทำอะไรได้บ้าง" (แต่ยังไม่บอกว่าทำยังไง)
type UserRepository interface {
	GetAll() ([]models.User, error)
}

// 2. Struct: พนักงานรับจ้าง
// ตัวทำงานจริง (Implementation)
type userRepository struct {
	// ตรงนี้มักจะเก็บ Connection ของ Database (เช่น *sql.DB)
}

// 3. Constructor: ฟังก์ชันจ้างงาน
// เรียกปุ๊บ ได้พนักงานคนใหม่ไปทำงาน
func NewUserRepository() UserRepository {
	return &userRepository{}
}

// 4. Method: การทำงานจริง
func (r *userRepository) GetAll() ([]models.User, error) {
	// (สมมุติว่า Select * from users มาแล้ว)
	// คืนค่า Mock Data กลับไป
	return []models.User{
		{ID: 1, Name: "Somchai", Email: "somchai@test.com"},
		{ID: 2, Name: "Somsri", Email: "somsri@test.com"},
	}, nil
}
```

## 🔍 อธิบาย

- **Interface**: สำคัญมาก! ช่วยให้เราเปลี่ยนจาก Mock Database เป็น MySQL หรือ Redis ได้ง่ายๆ แค่แก้ไส้ใน โดยไม่ต้องแก้ Code ส่วนอื่นที่เรียกใช้มัน

---

**Next Step:** สร้างสมองของระบบใน Step 5 👉
