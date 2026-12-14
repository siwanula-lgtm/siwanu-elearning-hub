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

## สถิติการเข้าใช้เว็บไซต์
ใช้ระบบเดียวกับเว็บรายวิชา (ไม่ใช้บริการภายนอก ไม่เก็บ IP หรือข้อมูลระบุตัวบุคคล ไม่นับ Bot) และนับเพิ่ม **จำนวนคลิกเข้าเว็บแต่ละรายวิชา**
- กล่องสถิติอยู่ที่หน้าแรก: ผู้เข้าใช้วันนี้ เมื่อวาน เดือนนี้ ทั้งหมด การเข้าใช้ คลิกเข้าบทเรียน และผู้ที่กำลังออนไลน์
- หน้า `/stats` เป็นรายงานฉบับเต็ม: สรุปตามช่วงเวลา คลิกแยกรายวิชา กราฟ 30 วัน รายเดือน อุปกรณ์ พร้อมปุ่มพิมพ์/บันทึก PDF
- ส่งออก CSV: `/api/stats?format=csv&type=daily` (รายวัน), `type=monthly` (รายเดือน), `type=courses` (คลิกรายวิชา)
- Docker: เก็บใน volume `visitor-stats` (ไฟล์ `/app/data/visitor-stats.json`) ห้ามสั่ง `docker compose down -v`

### สถิติบน Vercel
Vercel ไม่มีดิสก์ถาวร ต้องเก็บใน Redis (Upstash, แผนฟรี) — ทำครั้งเดียว:
1. vercel.com → โปรเจกต์ `siwanu-elearning` → แท็บ **Storage** → **Connect Database** → เลือกฐานข้อมูล Upstash Redis ที่ใช้กับเว็บรายวิชาอยู่แล้ว (ใช้ร่วมกันได้ เพราะแยกคีย์ด้วย `stats:siwanu-hub:`) หรือสร้างใหม่
2. ระบบจะเพิ่มตัวแปร `KV_REST_API_URL` และ `KV_REST_API_TOKEN` ให้อัตโนมัติ
3. กด **Redeploy** หนึ่งครั้ง กล่องสถิติจะเริ่มนับทันที

ก่อนเชื่อมฐานข้อมูล หน้าเว็บจะแสดงข้อความ “ยังไม่ได้เชื่อมต่อฐานข้อมูลสถิติ” และจะไม่บันทึกตัวเลข

## เทคโนโลยี
Next.js 14 (App Router, output standalone) · TailwindCSS · Lucide React · ฟอนต์ Prompt (@fontsource)
