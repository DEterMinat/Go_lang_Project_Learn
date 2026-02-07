# Step 9: Environment Variables (.env)

การฝังรหัสผ่าน `password123` ไว่ใน Code เป็นเรื่องต้องห้าม! 🚫
เราจะย้ายมันไปเก็บในไฟล์ `.env` ที่ปลอดภัยกว่า

## 📦 ติดตั้ง Library

```bash
go get github.com/joho/godotenv
```

## 📝 สร้างไฟล์ `.env` ที่ Root Project

```env
DB_HOST=localhost
DB_USER=admin
DB_PASS=password123
DB_NAME=fiber_db
DB_PORT=5432
PORT=3000
```

## 🛠️ โหลด Config ใน `main.go`

```go
import "github.com/joho/godotenv"

func main() {
    if err := godotenv.Load(); err != nil {
        log.Println("No .env file found")
    }
    // ...
}
```

## 🔄 แก้ไข Database Connect ให้ดึงค่าจาก Env

```go
import "os"

// ...
dsn := fmt.Sprintf(
    "host=%s user=%s password=%s dbname=%s port=%s sslmode=disable",
    os.Getenv("DB_HOST"),
    os.Getenv("DB_USER"),
    os.Getenv("DB_PASS"),
    os.Getenv("DB_NAME"),
    os.Getenv("DB_PORT"),
)
```

---

**Next Step:** เร่งความเร็วให้ปรู๊ดปร๊าดด้วย Redis ใน Step 10 👉
