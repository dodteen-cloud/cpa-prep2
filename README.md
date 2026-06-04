# 📚 ศูนย์รวมติว CPA 2/2569

หลักสูตรเตรียมสอบ CPA (การบัญชี 1 & 2) — รวมเนื้อหา + โจทย์ + สรุปคลาสติว

## 🌐 เผยแพร่ออนไลน์ผ่าน GitHub Pages

### ขั้นตอน 5 นาทีจบ:

1. **สร้าง Repository ใหม่บน GitHub**
   - ไปที่ https://github.com/new
   - Repository name: `cpa-prep` (หรือชื่ออื่นที่ชอบ)
   - ตั้งเป็น **Public** (Pages ใช้กับ free account ต้อง Public)
   - ไม่ต้อง init README
   - กด "Create repository"

2. **Upload ไฟล์**
   - หน้าใหม่จะมีปุ่ม "uploading an existing file"
   - **ลากทุกไฟล์ในโฟลเดอร์นี้** เข้าไป (รวม subfolder ทั้งหมด)
   - หรือใช้ Git CLI:
     ```bash
     cd cpa-online-deploy
     git init
     git add .
     git commit -m "Initial deploy"
     git branch -M main
     git remote add origin https://github.com/<USERNAME>/cpa-prep.git
     git push -u origin main
     ```

3. **เปิด Pages**
   - ไปที่ Repository → **Settings** → **Pages**
   - Source: **Deploy from a branch**
   - Branch: **main** / **root**
   - กด **Save**

4. **รอ 1-2 นาที** แล้วเปิด:
   ```
   https://<USERNAME>.github.io/cpa-prep/
   ```

## 📁 โครงสร้าง

```
cpa-online-deploy/
├── index.html                          # หน้าเริ่มต้น (redirect)
├── 00_ศูนย์รวมติว-CPA.html              # ⭐ หน้าหลัก
├── AC01/01 เอกสารติว/
│   ├── สรุปรวม-AC1.html                # 📘 รวมเนื้อหา AC1 ทั้งหมด
│   └── สรุปรวม-AC2.html                # 📙 รวมเนื้อหา AC2 ทั้งหมด (24 บท)
├── AC01 Comprehensive 2566.3/          # หลักสูตรเต็ม AC1 (33 ตอน)
├── AC02 Comprehensive 2563.3/          # หลักสูตรเต็ม AC2 (33 ตอน)
├── AC02 Comprehensive 2568.2/          # AC2 ฉบับปรับปรุง 2568
├── AC01 เร่งรัด/                       # AC1 ฉบับเร่งรัด
├── AC02 เร่งรัด/                       # AC2 ฉบับเร่งรัด
└── *.html                              # แบบทดสอบ + สรุปรายเรื่อง
```

## ⚙️ ฟีเจอร์

- 📝 ตะลุยโจทย์ปรนัย CPA — รวม 3,879 ข้อ ครอบคลุม 37 บท
- 📊 สถิติการทำโจทย์ (LocalStorage + Cloud Sync ผ่าน jsonblob.com)
- 📚 สรุปคลาสติว 84 ตอน (4 หลักสูตร)
- 🎯 แผนอ่าน 5 สัปดาห์สุดท้าย
- 📱 Responsive — ใช้บน Mobile ได้

## 🎯 วันสอบ

- **บัญชี 1** — เสาร์ 4 ก.ค. 2569 · ม.หอการค้าไทย 13:00-17:00
- **บัญชี 2** — อาทิตย์ 5 ก.ค. 2569 · ม.หอการค้าไทย 13:00-17:00

---

จัดทำโดย **กิตติ** · ติวจากคลาส **อ.สมศักดิ์**
