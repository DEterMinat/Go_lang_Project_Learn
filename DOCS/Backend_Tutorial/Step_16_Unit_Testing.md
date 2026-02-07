# Step 16: Unit Testing (Go Test) 🧪

โปรแกรมที่ดีต้องมี Test! Go มี Tool `go test` มาให้ในตัว
เราจะมาเทส Logic ง่ายๆ กัน

## 📝 ตัวอย่าง Function ที่จะ Test

สมมุติใน `utils/math.go`

```go
package utils

func Add(a, b int) int {
    return a + b
}
```

## 🧪 เขียน Test File

สร้างไฟล์ชื่อลงท้ายด้วย `_test.go` เช่น `utils/math_test.go`

```go
package utils

import "testing"

func TestAdd(t *testing.T) {
    result := Add(2, 3)
    expected := 5

    if result != expected {
        t.Errorf("Add(2, 3) FAILED. Expected %d, got %d", expected, result)
    } else {
        t.Logf("Add(2, 3) PASSED.")
    }
}
```

## 🚀 รัน Test

เปิด Terminal แล้วพิมพ์:

```bash
go test ./...  # เทสทุกโฟลเดอร์
```

## 🧹 การ Test Handler (Advance)

ถ้าจะเทส Handler ของ Fiber ต้องใช้ `app.Test(req)` จำลอง HTTP Request โดยไม่ต้องเปิด Server จริง (อ่านต่อใน Docs Fiber)

---

**Next Step:** ทำเอกสาร API อัตโนมัติด้วย Swagger ใน Step 17 👉
