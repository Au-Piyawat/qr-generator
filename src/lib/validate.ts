export function cleanTarget(input: string): string {
  return input.replace(/\D/g, "")
}

// เช็กเบอร์โทร / เลขบัตรประชาชน: ถูก → "" , ผิด → ข้อความเตือน
export function validateTarget(input: string): string {
  const target = cleanTarget(input)

  if (target === "") {
    return "กรุณากรอกเบอร์โทรศัพท์หรือเลขบัตรประชาชน"
  }
  if (target.length === 10 && target.startsWith("0")) {
    const prefix = target.slice(0, 2)                   // 2 ตัวแรก เช่น "08"
    if (!["06", "08", "09"].includes(prefix)) {
      return "เบอร์มือถือต้องขึ้นต้นด้วย 06, 08 หรือ 09"
    }
    return ""   // เบอร์โทรถูกต้อง
  }

  if (target.length === 13) {
    if (!isValidThaiId(target)) {
      return "เลขบัตรประชาชนไม่ถูกต้อง"
    }
    return ""   // เลขบัตรประชาชนถูกต้อง
  }
  return "กรุณาใส่หมายเลขให้ถูกต้อง"
}

// เช็คจำนวนเงิน:
export function validateAmount(input: string): string {
  if (input === "") {
    return ""   // QR แบบไม่ระบุจำนวนเงิน
  }

  const amount = Number(input)
  if (Number.isNaN(amount)) {
    return "กรุณากรอกจำนวนเงินเป็นตัวเลข"
  }
  if (amount <= 0) {
    return "จำนวนเงินต้องมากกว่า 0"
  }

  const decimals = input.split(".")[1]
  if (decimals !== undefined && decimals.length > 2) {
    return "จำนวนเงินมีทศนิยมได้ไม่เกิน 2 ตำแหน่ง"
  }

  return ""
}

// เช็กหลักตรวจสอบของเลขบัตรประชาชนไทย (ตัวที่ 13 ต้องตรงกับที่คำนวณจาก 12 ตัวแรก)
export function isValidThaiId(id: string): boolean {
  let sum = 0
  for (let i = 0; i < 12; i++) {
    sum += Number(id[i]) * (13 - i)
  }
  const check = (11 - (sum % 11)) % 10
  return check === Number(id[12])
}