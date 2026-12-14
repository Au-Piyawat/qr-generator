import { useState } from 'react'
import QRCode from "qrcode"
import { generatePayload } from "./lib/promptpay"
import "./App.css"
import { validateAmount, validateTarget } from "./lib/validate"
import { formatTargetDisplay } from "./lib/format"

function App() {
  const [target, setTarget] = useState("")
  const [amount, setAmount] = useState("")
  const [qrImage, setQrImage] = useState("")
  const [qrTarget, setQrTarget] = useState("")
  const [qrAmount, setQrAmount] = useState("")
  // const [error, setError] = useState("")
  const targetError = validateTarget(target)
  const amountError = validateAmount(amount)
  const isValid = targetError === "" && amountError === ""


  async function handleGenerate() {
    if (!isValid) return      // กันไว้อีกชั้น (ปกติปุ่มกดไม่ได้อยู่แล้ว)
    const amountNumber = amount === "" ? undefined : Number(amount)
    const payload = generatePayload(target, amountNumber)
    const image = await QRCode.toDataURL(payload, { width: 280 })
    setQrImage(image)
    setQrTarget(target)
    setQrAmount(amount)
  }

  function handleAmountChange(value: string) {
    const cleaned = value.replace(/[^\d.]/g, "")   // รับแค่ตัวเลขกับจุด
    const parts = cleaned.split(".")

    if (parts.length > 2) return                   // พิมพ์ . ได้ตัวเดียว
    if (parts[1] !== undefined && parts[1].length > 2) return   // ทศนิยมไม่เกิน 2 ตัว

    setAmount(cleaned)
  }

  return (
    <main className="container">
      <h1>Promptpay QR Generator</h1>

      <label>เบอร์โทรศัพท์ / เลขบัตรประชาชน</label>
      <input
        value={formatTargetDisplay(target)}
        onChange={(e) => {
          const digits = e.target.value.replace(/\D/g, "")
          setTarget(digits.startsWith("0") ? digits.slice(0, 10) : digits.slice(0, 13))
        }}
        inputMode="numeric" // ในโทรศัพท์จะเปิดแป้นตัวเลขแป้นตัวอักษร
        // maxLength={13}
        placeholder="หมายเลขพร้อมเพย์"
      />

      {target !== "" && targetError !== "" && <p className="error">{targetError}</p>}

      <label>จำนวนเงิน — ไม่บังคับ</label>
      <input
        value={amount}
        onChange={(e) => handleAmountChange(e.target.value)}
        inputMode="decimal"
        placeholder="0.00"
      />

      {amount !== "" && amountError !== "" && <p className="error">{amountError}</p>}

      <button onClick={handleGenerate} disabled={!isValid}>สร้าง QR Code</button>

      {qrImage !== "" && (
        <div className="result">
          <img src={qrImage} alt="PromptPay QR" />
          <p>{formatTargetDisplay(qrTarget)}</p>
          <p>{qrAmount === "" ? "ไม่ระบุจำนวน" : `${qrAmount} บาท`}</p>
        </div>
      )}
    </main>

  )
}

export default App