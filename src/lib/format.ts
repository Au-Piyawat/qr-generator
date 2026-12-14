export function formatTargetDisplay(digits: string): string {
  if (digits.startsWith("0")) {
    // จัด format เบอร์
    return joinParts([digits.slice(0, 3),digits.slice(3, 6) ,digits.slice(6, 10)])
  }
  // จัด format เลขบัตร
  return joinParts([
    digits.slice(0, 1),     //  1 ตัว
    digits.slice(1, 5),     //  4 ตัว
    digits.slice(5, 10),    //  5 ตัว
    digits.slice(10, 12),   //  2 ตัว
    digits.slice(12),       //  1 ตัว
  ])
}

// ต่อกลุ่มด้วยช่องว่าง
function joinParts(parts: string[]): string {
  return parts.filter((part) => part !== "").join(" ")
}