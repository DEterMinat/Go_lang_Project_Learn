# Step 3: Create Model (Domain Layer)

เราเริ่มจากไข่แดงชั้นในสุด คือ **Model**
ไปที่ไฟล์: `internal/models/user.go`

## 📝 Code

```go
package models

// User struct เปรียบเสมือนพิมพ์เขียวของข้อมูลลูกค้า
type User struct {
	ID    int    `json:"id"`    // field นี้จะชื่อ "id" ใน JSON
	Name  string `json:"name"`  // field นี้จะชื่อ "name" ใน JSON
	Email string `json:"email"` // field นี้จะชื่อ "email" ใน JSON
}
```

## 🔍 อธิบาย

1.  **`package models`**: บอกว่าไฟล์นี้อยู่ในกลุ่ม models
2.  **`struct`**: คือ Class ในภาษาอื่นๆ ใช้เก็บชุดข้อมูล
3.  **Backtick ``**: สิ่งที่อยู่ใน ``คือ **Tags** เอาไว้บอก Go ว่าเวลาแปลงเป็น JSON ให้ใช้ชื่อ key เล็กๆ (เช่น`id`แทน`ID`) เพราะ Go บังคับชื่อตัวแปรตัวใหญ่ (Capitalized) ถึงจะเป็น Public

---

**Next Step:** สร้างตัวดึงข้อมูลใน Step 4 👉
