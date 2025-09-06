"use client"

import { useSearchParams } from "next/navigation"
import { CheckIcon } from "lucide-react"
import Link from "next/link"

export default function SuccessPage() {
  const searchParams = useSearchParams()
  const amount = searchParams.get("amount") || "0"

  return (
    <div className="min-h-screen bg-stone-200 p-6">
      <div className="max-w-2xl mx-auto pt-20">
        {/* Success Header */}
        <div className="bg-lime-400 rounded-xl p-8 mb-6 text-center">
          <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckIcon className="w-8 h-8 text-lime-400" />
          </div>
          <h1 className="text-black text-xl font-medium">Ya cargamos el dinero en tu cuenta</h1>
        </div>

        {/* Transaction Details */}
        <div className="bg-black rounded-xl p-8 mb-8">
          <div className="space-y-6">
            {/* Date and Amount */}
            <div>
              <div className="text-white text-sm mb-2">17 de agosto 2022 a 16:34 hs.</div>
              <div className="text-lime-400 text-2xl font-medium">${amount}</div>
            </div>

            {/* Destination */}
            <div className="space-y-3">
              <div className="text-white text-sm">Para</div>
              <div className="text-lime-400 text-lg font-medium">Cuenta propia</div>

              <div className="space-y-1">
                <div className="text-white text-base">Brubank</div>
                <div className="text-gray-400 text-sm">CVU 0000021009753200000000</div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 justify-end">
          <Link href="/">
            <button className="bg-gray-300 text-black font-medium px-8 py-3 rounded-lg hover:bg-gray-200 transition-colors">
              Ir al inicio
            </button>
          </Link>
          <button className="bg-lime-400 text-black font-medium px-8 py-3 rounded-lg hover:bg-lime-300 transition-colors">
            Descargar comprobante
          </button>
        </div>
      </div>
    </div>
  )
}
