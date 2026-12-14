# PromptPay QR Generator

เว็บสร้าง QR Code พร้อมเพย์ กรอกเบอร์มือถือหรือเลขบัตรประชาชน ใส่ยอดเงิน แล้วสแกนจ่ายผ่านแอปธนาคารได้จริง

🔗 **Live:** https://qr-generator-8s2.pages.dev

## ฟีเจอร์

- รองรับเบอร์มือถือ (10 หลัก) และเลขบัตรประชาชน (13 หลัก)
- จัดรูปแบบตอนพิมพ์ เช่น `081 234 5678` และ `1 2345 67890 12 1`
- ตรวจสอบเลขก่อนสร้าง QR: เบอร์ต้องขึ้นต้นด้วย 06/08/09 และเลขบัตรต้องผ่าน check digit
- ยอดเงินไม่บังคับ ถ้าไม่ใส่ ผู้จ่ายจะกรอกยอดเองในแอป
- ปุ่มสร้างจะกดไม่ได้จนกว่าข้อมูลจะถูกต้อง

## เทคโนโลยี

TypeScript, React + Vite, Bun, [qrcode](https://www.npmjs.com/package/qrcode), Cloudflare Pages

## วิธีรัน

ต้องติดตั้ง [Bun](https://bun.sh) ก่อน

```bash
git clone https://github.com/Au-Piyawat/qr-generator.git
cd qr-generator
bun install
bun run dev
```

เปิด http://localhost:5173

- `bun test`: รันเทสต์
- `bun run build`: build สำหรับ deploy (ได้โฟลเดอร์ `dist`)

## โครงสร้างไฟล์

```
src/lib/promptpay.ts   สร้างข้อความ QR (TLV + CRC16)
src/lib/validate.ts    ตรวจสอบเบอร์ เลขบัตร และยอดเงิน
src/lib/format.ts      จัดรูปแบบตัวเลขตอนพิมพ์
src/App.tsx            หน้าเว็บ
tests/                 เทสต์ของไฟล์ใน lib
```

