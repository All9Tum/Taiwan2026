# ไปส่องไทเป — Taiwan 2026 trip app

มินิเว็บแอพแผนเที่ยวไต้หวัน 25–29 Jul 2026 ธีม Milk Tea Alliance
มีแผนที่จริง (OpenStreetMap ผ่าน Leaflet.js) แสดงเส้นทางแต่ละวัน พร้อมคอมเมนต์
จุดถ่ายรูป สิ่งที่ห้ามพลาด และคำแนะนำการแต่งตัวต่อวัน

ไม่ต้องใช้ API key ใดๆ — ใช้ OpenStreetMap ซึ่งเปิดให้ใช้ฟรี (มี attribution
ตามที่กำหนดอยู่แล้วในหน้าเว็บ)

## ไฟล์ในโปรเจกต์

- `index.html` — โครงหน้าเว็บหลัก
- `styles.css` — ดีไซน์ธีม Milk Tea Alliance (สีน้ำตาล/คาราเมล)
- `script.js` — โค้ดควบคุมแผนที่ Leaflet + แสดงผล timeline
- `data.js` — ข้อมูลทริปทั้งหมด (แก้ไขจุด/เวลา/คอมเมนต์ได้ที่ไฟล์นี้)

## วิธีอัปขึ้น GitHub repo ที่มีอยู่แล้ว (All9Tum/Taiwan2026)

ถ้ายังไม่เคย clone repo ไว้ในเครื่อง:

```bash
git clone https://github.com/All9Tum/Taiwan2026.git
cd Taiwan2026
```

คัดลอกไฟล์ทั้งหมดจากโฟลเดอร์นี้ (`index.html`, `styles.css`, `script.js`,
`data.js`) ไปวางที่ root ของ repo แล้ว:

```bash
git add .
git commit -m "Add Taiwan 2026 trip app"
git push origin main
```

(ถ้า repo ใช้ branch ชื่ออื่น เช่น `master` ให้เปลี่ยนคำสั่งสุดท้ายตามชื่อ branch)

## วิธีเชื่อมกับ Netlify

1. ไปที่ [app.netlify.com](https://app.netlify.com) แล้วล็อกอิน (เชื่อมกับ GitHub account ได้เลย)
2. กด **Add new site → Import an existing project**
3. เลือก **GitHub** แล้วเลือก repo `All9Tum/Taiwan2026`
4. ตั้งค่า build:
   - **Build command:** เว้นว่างไว้ (ไม่ต้อง build เพราะเป็น static site)
   - **Publish directory:** `.` (root ของ repo)
5. กด **Deploy site** — รอสักครู่ Netlify จะให้ลิงก์ เช่น
   `https://taiwan2026-xxxx.netlify.app`

ทุกครั้งที่ `git push` ขึ้น GitHub ใหม่ Netlify จะ deploy เวอร์ชันใหม่ให้อัตโนมัติ

## แก้ไขข้อมูลทริป

เปิดไฟล์ `data.js` แล้วแก้ตรงนี้ได้เลย:
- `lat` / `lng` — พิกัดสถานที่ (เอาจาก Google Maps คลิกขวา → พิกัด)
- `comment` — คอมเมนต์/คำแนะนำสั้นๆ
- `tags` — ใส่ `"photo"` ถ้าเป็นจุดถ่ายรูป หรือ `"must"` ถ้าห้ามพลาด (ใส่ได้ทั้งสองอย่าง)
- `outfit` — คำแนะนำการแต่งตัวของวันนั้น

แก้แล้ว save → commit → push ขึ้น GitHub Netlify จะ deploy ให้อัตโนมัติ

## เรื่องรูปภาพในแอพ

แลนด์มาร์คหลัก 6 จุดมีรูปจริงประกอบ (ลิงก์จาก Wikimedia Commons ซึ่งเปิดให้ใช้ได้
ตามสัญญาอนุญาตที่ระบุไว้ในแต่ละไฟล์):

- Lungshan Temple
- Dihua Old Street
- National Palace Museum
- CKS Memorial Hall
- Taipei 101
- Jiufen Old Street

ร้านอาหาร/คาเฟ่ขนาดเล็ก (เช่น Sihai Soy Milk, Mammy Pancake, Summer Savage ฯลฯ)
**ไม่มีรูปประกอบ** เพราะหารูปที่มีสิทธิ์ใช้งานถูกต้องและยืนยันได้ว่าตรงร้านจริง
ไม่ได้ — ถ้าอยากเพิ่มรูปร้านเหล่านี้ แนะนำให้ถ่ายรูปเองตอนไปเที่ยว แล้วใส่ลิงก์รูป
ของตัวเองในฟิลด์ `photo` ที่ `data.js` ได้เลย (ดูตัวอย่างจากแลนด์มาร์คที่มีรูปแล้ว)

รูปที่ใช้เป็นลิงก์ตรงไปยัง Wikimedia Commons (ไม่ได้ดาวน์โหลดมาเก็บในโปรเจกต์)
ถ้าลิงก์เสียในอนาคต รูปจะถูกซ่อนอัตโนมัติโดยไม่กระทบส่วนอื่นของหน้า



ใช้ [OpenStreetMap](https://www.openstreetmap.org/copyright) tile แบบฟรี
เหมาะกับการใช้งานส่วนตัวแบบนี้ ถ้าจะใช้งานหนักมากในระดับโปรดักชัน/มีคนเข้าใช้
จำนวนมาก ควรพิจารณาเปลี่ยนไปใช้ Mapbox หรือ Google Maps API ที่มี rate limit
ของตัวเอง
