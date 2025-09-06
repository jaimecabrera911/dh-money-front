"use client"

import { Copy } from "lucide-react"

export default function BankTransferPage() {
  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <div className="min-h-screen bg-stone-200 p-6">
      <div className="max-w-2xl mx-auto">
        <div className="bg-black rounded-xl p-8 text-white">
          <p className="text-white text-sm mb-8">
            Copia tu cvu o alias para ingresar o transferir dinero desde otra cuenta
          </p>

          <div className="space-y-6">
            {/* CVU Section */}
            <div className="flex items-center justify-between">
              <div>
                <div className="text-lime-400 font-semibold text-lg mb-1">CVU</div>
                <div className="text-gray-300 text-sm">0000021009753200000000</div>
              </div>
              <button
                onClick={() => handleCopy("0000021009753200000000")}
                className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
              >
                <Copy className="w-5 h-5 text-lime-400" />
              </button>
            </div>

            {/* Alias Section */}
            <div className="flex items-center justify-between">
              <div>
                <div className="text-lime-400 font-semibold text-lg mb-1">Alias</div>
                <div className="text-gray-300 text-sm">estebanlacoste</div>
              </div>
              <button
                onClick={() => handleCopy("estebanlacoste")}
                className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
              >
                <Copy className="w-5 h-5 text-lime-400" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
