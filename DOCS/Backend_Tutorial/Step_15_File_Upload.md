# Step 15: File Uploads 📁

Fiber จัดการ File Upload ง่ายมาก
อย่าลืมสร้างโฟลเดอร์ `uploads` ไว้ด้วยนะ

## 🛠️ Handler Code

```go
func UploadAvatar(c *fiber.Ctx) error {
    // 1. รับไฟล์จาก Form field ชื่อ "avatar"
    file, err := c.FormFile("avatar")
    if err != nil {
        return c.Status(400).JSON(fiber.Map{"error": "Upload failed"})
    }

    // 2. Validate นามสกุลไฟล์
    // (ควรทำเพิ่ม เช็คว่าเป็น .jpg, .png ไหม)

    // 3. Save ไฟล์
    path := fmt.Sprintf("./uploads/%s", file.Filename)

    // Fiber ช่วย Save ให้เลย
    if err := c.SaveFile(file, path); err != nil {
        return c.Status(500).JSON(fiber.Map{"error": "Could not save file"})
    }

    return c.JSON(fiber.Map{
        "message": "File uploaded",
        "path":    path,
    })
}
```

## 🌍 เปิดให้เข้าถึงไฟล์ (Static Files)

ใน `main.go` เพิ่มบรรทัดนี้เพื่อให้คนนอกเข้าถึงรูปได้

```go
// เข้า http://localhost:3000/public/image.jpg จะไปดึงจาก ./uploads/image.jpg
app.Static("/public", "./uploads")
```

---

**Next Step:** เขียน Test กันเถอะใน Step 16 👉
