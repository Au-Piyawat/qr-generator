export function tlv(id: string, value: string): string {
    const length = value.length.toString().padStart(2, "0")  // ดึงจำนวน value มาแสดง lenght
    return id + length + value
}

export function formatAmount(amount: number): string {
    return amount.toFixed(2)   // จำนวนทศนินม
}

export function formatPhone(phone: string): string { 
    return "0066" + phone.slice(1) // slice(1) ตัด 0 ตัวหน้าออกจากเบอร์โทร
}

// ฟิลด์ 29 ผู้รับเงิน
export function merchantField(target: string): string {
    const aid = tlv("00", "A000000677010111")  // 00 รหัส aid ค่ามาตรฐาน QR Code Tag กำหนดประเภทข้อมูล และ AID รหัสระบบพร้อมเพย์
    const account = 
        target.length === 13 
        ? tlv("02", target)  //  02 ตรวจสอบ บัตรประชาชน 13 หลัก
        : tlv("01", formatPhone(target)) //  01 ตรวจสอบเบอร์โทร
    return tlv("29", aid + account) // ฟิลด์ 29 น่าจะข้อมูลบัญชีผู้รับเงินของ PromptPay
    
}

// ตรวจสอบ  CRC16 (4ตัวท้ายของ qr ใช้เช็คความถูกต้องของ qr) อาข้อความทั้งหมดไปคำนวณด้วยสูตรมาตรฐาน ได้รหัส 4 ตัวอักษร 
export function crc16(data: string): string {
  let crc = 0xffff
  for (let i = 0; i < data.length; i++) {
    crc = crc ^ (data.charCodeAt(i) << 8)
    for (let bit = 0; bit < 8; bit++) {
      if (crc & 0x8000) {
        crc = (crc << 1) ^ 0x1021
      } else {
        crc = crc << 1
      }
      crc = crc & 0xffff
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, "0")
}

export function generatePayload(target: string, amount?: number): string {
  const hasAmount = amount !== undefined && amount > 0

  let data = ""
  data += tlv("00", "01")
  data += tlv("01", hasAmount ? "12" : "11")
  data += merchantField(target)
  data += tlv("58", "TH")
  data += tlv("53", "764")
  if (hasAmount) {
    data += tlv("54", formatAmount(amount))
  }

  data += "6304"
  return data + crc16(data)
}

