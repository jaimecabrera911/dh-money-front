"use client"

import { useSearchParams } from "next/navigation"
import { PencilIcon } from "lucide-react"
import { useRouter } from "next/navigation"

export default function ConfirmationPage() {
  const searchParams = useSearchParams()
  const amount = searchParams.get("amount") || "0"
  const router = useRouter()

  const handleContinue = () => {
    router.push(`confirm/success?amount=${amount}`)
  }

  return (
    <div className="min-h-screen bg-black p-6">
      <div className="max-w-2xl mx-auto pt-20">
        <h1 className="text-lime-400 text-xl font-medium mb-12">Revisá que está todo bien</h1>

        {/* Transaction Details */}
        <div className="space-y-6 mb-20">
          {/* Amount Section */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-white text-sm">Vas a transferir</span>
              <PencilIcon className="w-4 h-4 text-lime-400" />
            </div>
            <div className="text-white text-2xl font-medium">${amount}</div>
          </div>

          {/* Destination Section */}
          <div className="space-y-3">
            <div className="text-white text-sm">Para</div>
            <div className="text-white text-lg font-medium">Cuenta propia</div>

            <div className="space-y-1">
              <div className="text-white text-base">Brubank</div>
              <div className="text-gray-400 text-sm">CVU 0000021009753200000000</div>
            </div>
          </div>
        </div>

        {/* Continue Button */}
        <div className="flex justify-end">
          <button
            onClick={handleContinue}
            className="bg-lime-400 text-black font-medium px-8 py-3 rounded-lg hover:bg-lime-300 transition-colors"
          >
            Continuar
          </button>
        </div>
      </div>
    </div>
  )
}
