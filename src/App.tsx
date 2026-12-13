import { useState } from 'react'
import QRCode from "qrcode"
import { generatePayload } from "./lib/promptpay"
import "./App.css"

function App() {
  const [target, setTarget] = useState("")
  const [amount, setAmount] = useState("")
  const [qrImage, setQrImage] = useState("")
  const [qrTarget, setQrTarget] = useState("")
  const [qrAmount, setQrAmount] = useState("")

  async function handleGenerate() {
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
        value={target}
        onChange={(e) => setTarget(e.target.value.replace(/\D/g, ""))}
        inputMode="numeric" // ในโทรศัพท์จะเปิดแป้นตัวเลขแป้นตัวอักษร
        maxLength={13}
        placeholder="หมายเลขพร้อมเพย์"
      />

      <label>จำนวนเงิน (บาท)</label>
      <input
        value={amount}
        onChange={(e) => handleAmountChange(e.target.value)}
        inputMode="decimal"
        placeholder="0.00"
      />

      <button onClick={handleGenerate}>สร้าง QR Code</button>

      {qrImage !== "" && (
        <div className="result">
          <img src={qrImage} alt="PromptPay QR" />
          <p>{qrTarget}</p>
          <p>{qrAmount === "" ? "ไม่ระบุจำนวน" : `${qrAmount} บาท`}</p>
        </div>
      )}
    </main>

  )
}

export default App