import { expect, test } from "bun:test"
import { cleanTarget, isValidThaiId, validateAmount, validateTarget } from "../src/lib/validate"
test("cleanTarget ลบทุกอย่างที่ไม่ใช่ตัวเลข", () => {
  expect(cleanTarget("081-234-5678")).toBe("0812345678")
  expect(cleanTarget(" 1 2345 67890 12 1 ")).toBe("1234567890121")
})

test("validateTarget: ข้อมูลถูก → ได้ข้อความว่าง", () => {
  expect(validateTarget("0812345678")).toBe("")
  expect(validateTarget("081-234-5678")).toBe("")
  expect(validateTarget("1234567890121")).toBe("")
  expect(validateTarget("0612345678")).toBe("")
  expect(validateTarget("0912345678")).toBe("")
})

test("validateTarget: ข้อมูลผิด → ได้ข้อความ error", () => {
  expect(validateTarget("")).not.toBe("")
  expect(validateTarget("12345")).not.toBe("")
  expect(validateTarget("1812345678")).not.toBe("")
  expect(validateTarget("abc")).not.toBe("")
  expect(validateTarget("0000000000")).not.toBe("")   // ไม่ใช่เบอร์มือถือ
  expect(validateTarget("0212345678")).not.toBe("")   // เบอร์บ้าน
  expect(validateTarget("1234567890123")).not.toBe("")   // เลขบัตร check digit ผิด
})

test("validateAmount: ถูก → ได้ข้อความว่าง", () => {
  expect(validateAmount("")).toBe("")
  expect(validateAmount("150")).toBe("")
  expect(validateAmount("150.50")).toBe("")
})

test("validateAmount: ผิด → ได้ข้อความ error", () => {
  expect(validateAmount("0")).not.toBe("")
  expect(validateAmount("-5")).not.toBe("")
  expect(validateAmount("abc")).not.toBe("")
  expect(validateAmount("1.234")).not.toBe("")
})

test("isValidThaiId: เลขบัตรถูกต้อง", () => {
  expect(isValidThaiId("1234567890121")).toBe(true)
  expect(isValidThaiId("3100700123451")).toBe(true)
  expect(isValidThaiId("1101700203018")).toBe(true)
})

test("isValidThaiId: เลขบัตรผิด", () => {
  expect(isValidThaiId("1234567890123")).toBe(false)   // ตัวสุดท้ายผิด
  expect(isValidThaiId("1234567890221")).toBe(false)   // ตัวกลางผิด 1 ตัว
  expect(validateTarget("1234567890123")).not.toBe("")   // เลขบัตร check digit ผิด
})