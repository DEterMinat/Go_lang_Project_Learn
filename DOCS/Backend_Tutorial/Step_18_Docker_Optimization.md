# Step 18: Docker Optimization (Multi-Stage Build) 🐳

Go Compile เป็น Binary ได้ ทำให้ Image เล็กมากถ้าทำถูกวิธี
เราจะใช้ **Multi-Stage Build**: Build ใน Image ใหญ่ -> ก๊อปไฟล์ exe -> ใส่ Image เล็ก

## 📄 Dockerfile

```dockerfile
# Stage 1: Build
FROM golang:1.21-alpine AS builder
WORKDIR /app
COPY . .
RUN go mod download
# Build เป็น Static Binary
RUN CGO_ENABLED=0 GOOS=linux go build -o server ./cmd/server/main.go

# Stage 2: Run (ใช้ Alpine เปล่าๆ เล็กจิ๋ว)
FROM alpine:latest
WORKDIR /root/
COPY --from=builder /app/server .
COPY --from=builder /app/.env .

EXPOSE 3000
CMD ["./server"]
```

## 🚀 Build & Run

```bash
docker build -t my-go-app .
docker run -p 3000:3000 my-go-app
```

_ขนาด Image จะเหลือแค่ ~10-20 MB เท่านั้น!_

---

**Next Step:** ทำ CI/CD เบื้องต้นใน Step 19 👉
