"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import { useRouter } from "next/navigation"

export default function SelectCardPage() {
  const [selectedCard, setSelectedCard] = useState("0000")
  const router = useRouter()

  const cards = [
    { id: "0000", ending: "0000" },
    { id: "4567", ending: "4567" },
  ]

  const handleContinue = () => {
    router.push("select-card/amount")
  }

  return (
    <div className="min-h-screen bg-black p-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-lime-400 text-xl font-semibold mb-8">Seleccionar tarjeta</h1>

        {/* Cards Container */}
        <div className="bg-white rounded-xl p-6 mb-6">
          <h2 className="text-gray-900 font-medium mb-4">Tus tarjetas</h2>

          <div className="space-y-4">
            {cards.map((card) => (
              <div key={card.id} className="flex items-center justify-between">
                <label htmlFor={`card-${card.id}`} className="flex items-center gap-3 cursor-pointer flex-1">
                  <span className="text-gray-900">Terminada en {card.ending}</span>
                </label>
                <div className="relative">
                  <input
                    id={`card-${card.id}`}
                    type="radio"
                    name="card"
                    value={card.id}
                    checked={selectedCard === card.id}
                    onChange={(e) => setSelectedCard(e.target.value)}
                    className="sr-only"
                  />
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selectedCard === card.id ? "border-lime-400 bg-lime-400" : "border-gray-300"
                    }`}
                  >
                    {selectedCard === card.id && <div className="w-2 h-2 bg-black rounded-full"></div>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* New Card Option */}
        <button className="flex items-center gap-3 text-lime-400 mb-8 hover:text-lime-300 transition-colors">
          <Plus className="w-5 h-5" />
          <span>Nueva tarjeta</span>
        </button>

        {/* Continue Button */}
        <button
          onClick={handleContinue}
          className="w-full bg-lime-400 text-black font-semibold py-4 rounded-xl hover:bg-lime-300 transition-colors"
        >
          Continuar
        </button>
      </div>
    </div>
  )
}
