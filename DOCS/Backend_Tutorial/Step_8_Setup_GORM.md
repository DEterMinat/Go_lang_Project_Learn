# Step 8: Setup Database with GORM (PostgreSQL)

Mock Data นั้นดีสำหรับการทดสอบ แต่ "ของจริง" ต้องมี Database!
เราจะใช้ **GORM** (ORM Library ยอดนิยม) เพื่อคุยกับ PostgreSQL ให้นุ่มนวล

## 📦 ติดตั้ง Library

```bash
go get -u gorm.io/gorm
go get -u gorm.io/driver/postgres
```

## 🛠️ ปรับแก้ไฟล์ `internal/database/connect.go`

(สร้างโฟลเดอร์ `database` ใหม่ใน `internal` ก่อน)

```go
package database

import (
	"fmt"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
	"my-go-fiber-project/internal/models"
)

var DB *gorm.DB

func ConnectDB() {
	dsn := "host=localhost user=admin password=password123 dbname=fiber_db port=5432 sslmode=disable"
	db, err := gorm.Open(postgres.Open(dsn), &gorm.Config{})

	if err != nil {
		panic("Failed to connect to database!")
	}

	fmt.Println("🚀 Connected to Database successfully")

	// Auto Migrate: สร้าง Table ให้เองอัตโนมัติ! เจ๋งโคตร
	db.AutoMigrate(&models.User{})

	DB = db
}
```

## 🔌 เรียกใช้ใน `main.go`

```go
func main() {
    database.ConnectDB() // <--- เพิ่มบรรทัดนี้ก่อนเริ่ม App
    app := fiber.New()
    // ...
}
```

## 🤓 ทำไมถึง Cool?

- **Auto Migrate**: คุณแค่แก้ Struct `User`, GORM จะแก้ Table ใน DB ให้เอง ไม่ต้องเขียน SQL `CREATE TABLE` เองเลย!

---

**Next Step:** จัดการ Config ให้มือโปรด้วย Environment Variables ใน Step 9 👉
