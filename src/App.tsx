import { useState } from 'react'
import QRCode from "qrcode"
import { generatePayload } from "./lib/promptpay"
import "./App.css"

function App() {
  const [target, setTarget] = useState("")
  const [amount, setAmount] = useState("")
  const [qrImage, setQrImage] = useState("")

  async function handleGenerate() {
    const amountNumber = amount === "" ? undefined : Number(amount)
    const payload = generatePayload(target, amountNumber)
    const image = await QRCode.toDataURL(payload, { width: 280 })
    setQrImage(image)
  }

  return (
    <main className = "container">
      <h1>Promptpay QR Generator</h1>

      <label>เบอร์โทรศัพท์ / เลขบัตรประชาชน</label>
      <input
        value={target}
        onChange={(e) => setTarget(e.target.value)}
        placeholder="0812345678"
      />      

      <label>ยอดเงิน (บาท)</label>
      <input
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="0.00"
      />

      <button onClick={handleGenerate}>สร้าง QR Code</button>

      {qrImage !== "" && (
        <div className="result">
          <img src={qrImage} alt="PromptPay QR" />
          <p>{target}</p>
          <p>{amount === "" ? "ไม่ระบุยอด" : `${amount} บาท`}</p>
        </div>
      )}
    </main>

  )
}

export default App