"use client";

import { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { getAccountClient } from "@/services/account-service";
import { getCardsClient, type Card } from "@/services/card-service";

export default function SelectCardPage() {
  const [selectedCard, setSelectedCard] = useState("");
  const [cards, setCards] = useState<Card[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchCards = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Obtener la cuenta del usuario
        const accountData = await getAccountClient();
        const accountId = accountData.id;
        
        // Obtener las tarjetas de la cuenta
        const cardsData = await getCardsClient(accountId);
        setCards(cardsData);
        
        // Seleccionar la primera tarjeta por defecto si existe
        if (cardsData.length > 0) {
          setSelectedCard(cardsData[0].id.toString());
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error al cargar las tarjetas');
      } finally {
        setLoading(false);
      }
    };

    fetchCards();
  }, []);

  const handleContinue = () => {
    if (selectedCard) {
      router.push("select-card/amount");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center">
        <div className="bg-black p-6 rounded-2xl w-3xl">
          <div className="max-w-2xl mx-auto">
            <h1 className="text-lime-400 text-xl font-semibold mb-8">
              Seleccionar tarjeta
            </h1>
            <div className="bg-white rounded-xl p-6 mb-6">
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-lime-400"></div>
                <span className="ml-3 text-gray-600">Cargando tarjetas...</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center">
        <div className="bg-black p-6 rounded-2xl w-3xl">
          <div className="max-w-2xl mx-auto">
            <h1 className="text-lime-400 text-xl font-semibold mb-8">
              Seleccionar tarjeta
            </h1>
            <div className="bg-white rounded-xl p-6 mb-6">
              <div className="text-center py-8">
                <div className="text-red-500 mb-4">⚠️ Error</div>
                <p className="text-gray-600 mb-4">{error}</p>
                <button
                  onClick={() => window.location.reload()}
                  className="bg-lime-400 text-black px-4 py-2 rounded-lg hover:bg-lime-300 transition-colors"
                >
                  Reintentar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-center">
      <div className=" bg-black p-6 rounded-2xl w-3xl">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-lime-400 text-xl font-semibold mb-8">
          Seleccionar tarjeta
        </h1>

        {/* Cards Container */}
        <div className="bg-white rounded-xl p-6 mb-6">
          <h2 className="text-gray-900 font-extrabold mb-4">Tus tarjetas</h2>

          <div className="space-y-4">
            {cards.length > 0 ? (
              cards.map((card, index) => {
                const lastFourDigits = card.numberId.slice(-4);
                return (
                  <div key={card.id}>
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor={`card-${card.id}`}
                        className="flex items-center gap-3 cursor-pointer flex-1"
                      >
                        <span className="text-gray-900">
                          Terminada en {lastFourDigits}
                        </span>
                      </label>
                      <div className="relative">
                        <input
                          id={`card-${card.id}`}
                          type="radio"
                          name="card"
                          value={card.id.toString()}
                          checked={selectedCard === card.id.toString()}
                          onChange={(e) => setSelectedCard(e.target.value)}
                          className="sr-only"
                        />
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            selectedCard === card.id.toString()
                              ? "border-lime-400 bg-lime-400"
                              : "border-gray-300"
                          }`}
                        >
                          {selectedCard === card.id.toString() && (
                            <div className="w-2 h-2 bg-black rounded-full"></div>
                          )}
                        </div>
                      </div>
                    </div>
                    {index < cards.length - 1 && (
                      <hr className="my-4 border-gray-200" />
                    )}
                  </div>
                );
              })
            ) : (
              <div className="text-center py-4 text-gray-500">
                No tienes tarjetas registradas
              </div>
            )}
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
          disabled={!selectedCard || cards.length === 0}
          className={`w-full font-semibold py-4 rounded-xl transition-colors ${
            selectedCard && cards.length > 0
              ? "bg-lime-400 text-black hover:bg-lime-300"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          Continuar
        </button>
      </div>
    </div>
    </div>
  );
}
