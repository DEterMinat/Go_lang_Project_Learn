# Step 1: Getting Started & Project Setup

ยินดีต้อนรับสู่บทเรียนแรก! เราจะมาเริ่มจากการเตรียมเครื่องมือและโครงสร้างโปรเจกต์กันก่อน

## 🛠️ สิ่งที่ต้องมีเบื้องต้น

1.  **Go Lang**: ดาวน์โหลดที่ [go.dev](https://go.dev/dl/)
2.  **VS Code**: แนะนำให้ลง Extension `Go` ของ Google

## 📁 การสร้าง Project

ในโปรเจกต์นี้เราจะแยก Backend ไว้ในโฟลเดอร์ชื่อ `Backend`

```bash
# 1. เข้าไปที่โฟลเดอร์ Backend
cd Backend

# 2. เริ่มต้น Go Module
go mod init my-go-fiber-project

# 3. ติดตั้ง Fiber
go get github.com/gofiber/fiber/v2
```

## 🏗️ โครงสร้างไฟล์ (File Structure)

เราจะวางแผนให้ดีตั้งแต่เริ่ม โดยใช้ **Clean Architecture** ดังนี้:

```text
/
├── cmd/
│   └── server/
│       └── main.go       <-- จุดปล่อยจรวด (Main Entry)
├── internal/
│   ├── models/           <-- เก็บโครงสร้างข้อมูล (เช่น User, Product)
│   ├── repository/       <-- คนคุยกับ Database
│   ├── service/          <-- สมองของระบบ (Logic)
│   ├── handlers/         <-- คนคุยกับ Frontend (API)
│   └── routes/           <-- แผนที่เส้นทาง (URL)
└── go.mod
```

**ทำไมต้องเยอะสิ่ง?**

> เพื่อให้เวลาแก้โค้ด เราแก้แค่จุดเดียว ไม่พังไปทั้งระบบ!

---

**Next Step:** ไปดู Concept ของ Clean Architecture กันต่อใน Step 2 ครับ 👉
