# Step 10: High Performance with Redis Caching ⚡

Database จะทำงานหนักถ้าคนเข้าเยอะ
เราจะใช้ **Redis** มาช่วยจำ (Cache) ข้อมูลที่ถูกถามบ่อยๆ

## 📦 ติดตั้ง Library

```bash
go get github.com/redis/go-redis/v9
```

## 🧐 หลักการ (Cache Strategy)

1.  **Check Cache**: ข้อมูลนี้มีใน Redis ไหม?
    - ถ้า **มี** (Hit) -> ส่งคืนเลย (เร็วมาก!) 🚀
    - ถ้า **ไม่มี** (Miss) -> ไปดึงจาก DB 🐢 -> เก็บลง Redis -> ส่งคืน

## 🛠️ ตัวอย่าง Code ใน Service

```go
func (s *userService) GetUser(id int) (*models.User, error) {
    ctx := context.Background()
    cacheKey := fmt.Sprintf("user:%d", id)

    // 1. ลองหาใน Redis ก่อน
    val, err := s.redisClient.Get(ctx, cacheKey).Result()
    if err == nil {
        // เจอ! แปลง JSON กลับเป็น Object
        var user models.User
        json.Unmarshal([]byte(val), &user)
        return &user, nil
    }

    // 2. ถ้าไม่เจอ ไปหาใน DB
    user, err := s.repo.FindByID(id)
    if err != nil {
        return nil, err
    }

    // 3. เก็บลง Redis (จำไว้ 10 นาที)
    jsonUser, _ := json.Marshal(user)
    s.redisClient.Set(ctx, cacheKey, jsonUser, 10*time.Minute)

    return user, nil
}
```

## 🤓 ทำไมถึง Cool?

- ลดโหลด Database ได้มหาศาล
- User ได้ข้อมูลแทบจะ "ทันที"

---

**Next Step:** ลุยสร้างของจริง! 🚀
