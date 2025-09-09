"use client"

import { useParams, useRouter } from "next/navigation"
import { CheckCircle } from "lucide-react"

export default function ActivityDetailPage() {
  const params = useParams()
  const router = useRouter()
  const activityId = params.id as string

  // Mock data - in a real app this would come from an API or database
  const activityDetails = {
    id: activityId,
    status: "Aprobada",
    createdDate: "17 de agosto 2022 a 16:34 hs.",
    type: "Transferencia de dinero",
    amount: "$1.266,57",
    description: "Le transferiste a",
    recipient: "Rodrigo Vaccaro",
    operationNumber: "27903047281",
  }

  return (
    <div className="min-h-screen bg-stone-200 p-6">
      <div className="max-w-2xl mx-auto">
        <div className="bg-black rounded-xl p-8 text-white">
          {/* Header with status and date */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-lime-400" />
              <span className="text-lime-400 font-semibold text-lg">{activityDetails.status}</span>
            </div>
            <span className="text-gray-300 text-sm">Creada el {activityDetails.createdDate}</span>
          </div>

          <div className="border-t border-gray-600 mb-8"></div>

          {/* Transaction details */}
          <div className="space-y-6">
            <div>
              <h2 className="text-white text-lg mb-2">{activityDetails.type}</h2>
              <div className="text-lime-400 text-4xl font-bold">{activityDetails.amount}</div>
            </div>

            <div>
              <p className="text-gray-300 mb-2">{activityDetails.description}</p>
              <div className="text-lime-400 text-2xl font-semibold">{activityDetails.recipient}</div>
            </div>

            <div>
              <p className="text-gray-300 mb-1">Número de operación</p>
              <div className="text-lime-400 font-mono text-lg">{activityDetails.operationNumber}</div>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex gap-4 mt-6">
          <button
            onClick={() => router.push("/dashboard/activities")}
            className="flex-1 bg-gray-400 hover:bg-gray-500 text-white font-semibold py-4 rounded-xl transition-colors"
          >
            Ir al inicio
          </button>
          <button className="flex-1 bg-lime-400 hover:bg-lime-500 text-black font-semibold py-4 rounded-xl transition-colors">
            Descargar comprobante
          </button>
        </div>
      </div>
    </div>
  )
}
