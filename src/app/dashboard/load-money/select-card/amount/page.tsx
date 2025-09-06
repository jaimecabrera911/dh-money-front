"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function AmountInputPage() {
  const [amount, setAmount] = useState("0")
  const router = useRouter()

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, "")
    setAmount(value)
  }

  const handleContinue = () => {
    if (amount !== "0" && amount !== "") {
      router.push(`amount/confirm?amount=${amount}`)
    }
  }

  return (
    <div className="min-h-screen bg-black p-6">
      <div className="max-w-2xl mx-auto pt-20">
        <h1 className="text-lime-400 text-xl font-medium mb-8">¿Cuánto querés ingresar a la cuenta?</h1>

        {/* Amount Input */}
        <div className="mb-20">
          <input
            type="text"
            value={`$${amount}`}
            onChange={handleAmountChange}
            className="w-full bg-white text-black text-lg px-4 py-3 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-lime-400"
            placeholder="$0"
          />
        </div>

        {/* Continue Button */}
        <div className="flex justify-end">
          <button
            onClick={handleContinue}
            className={`font-medium px-8 py-3 rounded-lg transition-colors ${
              amount === "0" || amount === ""
                ? "bg-gray-400 text-black cursor-not-allowed"
                : "bg-lime-400 text-black hover:bg-lime-300"
            }`}
            disabled={amount === "0" || amount === ""}
          >
            Continuar
          </button>
        </div>
      </div>
    </div>
  )
}
