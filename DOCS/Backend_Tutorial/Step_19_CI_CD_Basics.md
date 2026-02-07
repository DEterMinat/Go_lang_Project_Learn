# Step 19: CI/CD Basics (GitHub Actions) 🤖

ไม่อยากเทสเอง? ไม่อยาก Build เอง?
ให้ GitHub ทำให้ทุกครั้งที่เรา Push Code!

## 🛠️ สร้าง Workflow

สร้างไฟล์ `.github/workflows/go.yml`

```yaml
name: Go CI

on:
  push:
    branches: ["main"]
  pull_request:
    branches: ["main"]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Set up Go
        uses: actions/setup-go@v4
        with:
          go-version: "1.21"

      - name: Install dependencies
        run: go mod tidy

      - name: Run Tests
        run: go test -v ./...

      - name: Build
        run: go build -v ./cmd/server/main.go
```

## 🎯 ผลลัพธ์

ทุกครั้งที่ Push GitHub จะ:

1.  โหลด Code
2.  ลง Go
3.  รัน Test (ถ้าพังจะแจ้งเตือนอีเมล)
4.  ลอง Build (เช็คว่า code ไม่พัง)

---

**Next Step:** แนะนำที่วาง Server (Deployment) ใน Step 20 👉
