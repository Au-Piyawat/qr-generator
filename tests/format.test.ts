import { expect, test } from "bun:test"
import { formatTargetDisplay } from "../src/lib/format"

test("เบอร์โทร: จัดเป็น 3-3-4 ระหว่างพิมพ์", () => {
  expect(formatTargetDisplay("")).toBe("")
  expect(formatTargetDisplay("0")).toBe("0")
  expect(formatTargetDisplay("081")).toBe("081")
  expect(formatTargetDisplay("0812")).toBe("081 2")
  expect(formatTargetDisplay("0812345678")).toBe("081 234 5678")
})

test("เลขบัตรประชาชน: จัดเป็น 1-4-5-2-1 ระหว่างพิมพ์", () => {
  expect(formatTargetDisplay("1")).toBe("1")
  expect(formatTargetDisplay("12")).toBe("1 2")
  expect(formatTargetDisplay("12345")).toBe("1 2345")
  expect(formatTargetDisplay("123456")).toBe("1 2345 6")
  expect(formatTargetDisplay("1234567890121")).toBe("1 2345 67890 12 1")
})