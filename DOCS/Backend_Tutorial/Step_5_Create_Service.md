# Step 5: Create Service (Business Logic Layer)

ชั้นนี้คือ **Service** ผู้อยู่ตรงกลาง ประสานงานและตัดสินใจ
ไปที่ไฟล์: `internal/service/user_service.go`

## 📝 Code

```go
package service

import (
	"my-go-fiber-project/internal/models"
	"my-go-fiber-project/internal/repository"
)

// 1. Interface
type UserService interface {
	GetUsers() ([]models.User, error)
}

// 2. Struct
type userService struct {
	repo repository.UserRepository // Service ต้องมี Repository (ลูกน้อง) ช่วยงาน
}

// 3. Constructor (Dependency Injection)
// รับ Repository เข้ามาจากข้างนอก (สำคัญ!)
func NewUserService(repo repository.UserRepository) UserService {
	return &userService{repo: repo}
}

// 4. Method
func (s *userService) GetUsers() ([]models.User, error) {
	// ตรงนี้สามารถใส่ Logic ได้ เช่น
	// - เช็คสิทธิ์ Admin
	// - กรองข้อมูล

	// สั่งให้ลูกน้อง (Repo) ไปทำงาน
	return s.repo.GetAll()
}
```

## 🔍 อธิบาย

- **Dependency Injection (DI)**: สังเกตที่ `NewUserService` เราไม่ได้สร้าง `repo` ใหม่ข้างใน แต่เรารับ `repo` เข้ามา. นี่คือหัวใจของการทำ Loose Coupling (โค้ดไม่ผูกติดกันเกินไป)

---

**Next Step:** สร้างหน้าบ้าน API ใน Step 6 👉
