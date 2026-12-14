# Siwanu e-Learning Hub — สื่อการสอนออนไลน์ อาจารย์ศิวณุ เหล่าบุตรสา

เว็บหน้าเดียวที่รวมลิงก์เว็บบทเรียน (e-Learning) ทุกรายวิชาไว้ที่เดียว ค้นหาได้ด้วยรหัสวิชา ชื่อวิชา หรือคำสำคัญ
และกรองตามหมวดเนื้อหาและหลักสูตรได้ เว็บรายวิชาเดิมทุกเว็บยังใช้งานตามปกติ

## แก้ไข/เพิ่มรายวิชา
แก้ที่ไฟล์เดียว `lib/courses.ts`
- `url` ว่าง = ยังไม่เผยแพร่ออนไลน์ (การ์ดจะแสดง `note` แทนปุ่ม)
- `category` = `plc` | `motor` | `sensor` | `robot`
- `program` = `mechatronics` | `computer` | `mechanical`
- ข้อมูลติดต่ออยู่ที่ `instructor` ท้ายไฟล์

## รันในเครื่อง
```bash
docker compose up -d --build   # เปิด http://localhost:8000
docker compose down            # หยุด
```
หรือใช้ Node.js 18.17 ขึ้นไป: `npm install` แล้ว `npm run dev` (http://localhost:8000)

## เผยแพร่บน Vercel (ทำครั้งเดียว)
1. สร้าง repo ใหม่บน GitHub ชื่อ `siwanu-elearning-hub` แล้วอัปโหลดไฟล์ในโฟลเดอร์นี้
2. เข้า vercel.com → Add New → Project → Import repo นี้ → ตั้ง Project Name เป็น `siwanu-elearning` → Deploy
3. จะได้ลิงก์ `https://siwanu-elearning.vercel.app` (ถ้าชื่อถูกใช้แล้ว Vercel จะเติมคำต่อท้าย)
4. ใส่ลิงก์ที่ได้ในช่อง Website ของ repo บน GitHub

เมื่อแก้ `lib/courses.ts` แล้ว push ขึ้น GitHub เว็บบน Vercel จะอัปเดตเองอัตโนมัติ

## เทคโนโลยี
Next.js 14 (App Router, output standalone) · TailwindCSS · Lucide React · ฟอนต์ Prompt (@fontsource)
