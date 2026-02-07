# Step 20: Deployment Guide 🚀

ขั้นตอนสุดท้าย... เอามันขึ้นสู่โลกออนไลน์!
เนื่องจากเรามี Docker (Step 18) แล้ว ชีวิตจะง่ายมาก

## ทางเลือกที่ 1: DigitalOcean / VPS (ประหยัด, ควบคุมเอง)

1.  เช่า VPS (Droplet) ราคา $5/เดือน
2.  SSH เข้าไปติดตั้ง Docker
3.  Clone Repo หรือ Pull Image
4.  `docker-compose up -d`
5.  จบ!

## ทางเลือกที่ 2: PaaS (ง่าย, แพงกว่านิดหน่อย)

เหมาะสำหรับคนไม่อยากดูแล Server

1.  **Railway.app** / **Render.com** / **Fly.io**
2.  เชื่อมต่อกับ GitHub Account
3.  มันจะอ่าน `Dockerfile` ของเราแล้ว Deploy ให้เลย
4.  ได้ URL `https://my-app.up.railway.app` ทันที

## ทางเลือกที่ 3: AWS / Google Cloud (Scale ใหญ่)

1.  **AWS App Runner** หรือ **Google Cloud Run**
2.  โยน Docker Image ขึ้นไป
3.  มันจะ Scale เครื่องให้อัตโมัติเวลามีคนเข้าเยอะ

---

# 🎉 CONGRATULATIONS!

คุณเรียนจบ 20 Steps ของ **Go Fiber Zero-to-Hero** แล้ว!
จากนี้คือการฝึกฝนและสร้าง Project จริง ขอให้สนุกกับการเขียน Go ครับ! 🐹
