"use client"

import { useParams, useRouter } from "next/navigation"
import { CheckCircle, ArrowLeft } from "lucide-react"
import { useState, useEffect } from "react"
import { getTransactionDetail } from "@/services/transaction-detail-service"

type Transaction = {
  id: number;
  accountId: number;
  amount: number;
  type: string;
  description: string;
  origin: string | null;
  destination: string | null;
  dated: string;
  createdAt: string;
  updatedAt: string;
};

export default function ActivityDetailPage() {
  const params = useParams()
  const router = useRouter()
  const transactionId = parseInt(params.id as string)
  const [transaction, setTransaction] = useState<Transaction | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchTransactionDetail = async () => {
      try {
        setLoading(true)
        setError(null)
        const data = await getTransactionDetail(1, transactionId) // Using accountId = 1 for now
        setTransaction(data)
      } catch (err) {
        console.error('Error fetching transaction detail:', err)
        setError('Error al cargar los detalles de la transacción')
      } finally {
        setLoading(false)
      }
    }

    if (transactionId && !isNaN(transactionId)) {
      fetchTransactionDetail()
    } else {
      setError('ID de transacción inválido')
      setLoading(false)
    }
  }, [transactionId])

  const getTransactionTitle = (transaction: Transaction) => {
    switch (transaction.type) {
      case 'transfer':
        return 'Transferencia de dinero'
      case 'deposit':
        return 'Ingreso de dinero'
      case 'service_payment':
        return 'Pago de servicio'
      default:
        return 'Transacción'
    }
  }

  const getTransactionDescription = (transaction: Transaction) => {
    switch (transaction.type) {
      case 'transfer':
        return transaction.destination ? `Transferiste a` : 'Transferencia'
      case 'deposit':
        return transaction.origin ? `Ingresaste dinero desde` : 'Ingresaste dinero'
      case 'service_payment':
        return transaction.destination ? `Pagaste a` : 'Pago de servicio'
      default:
        return transaction.description || 'Transacción'
    }
  }

  const getRecipientOrOrigin = (transaction: Transaction) => {
    return transaction.destination || transaction.origin || 'N/A'
  }

  const formatAmount = (amount: number) => {
    const isPositive = amount >= 0
    const formattedAmount = Math.abs(amount).toLocaleString('es-AR', { 
      minimumFractionDigits: 2,
      maximumFractionDigits: 2 
    })
    return `${isPositive ? '+' : '-'}$ ${formattedAmount}`
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const months = [
      'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
      'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'
    ]
    
    const day = date.getDate()
    const month = months[date.getMonth()]
    const year = date.getFullYear()
    const hours = date.getHours().toString().padStart(2, '0')
    const minutes = date.getMinutes().toString().padStart(2, '0')
    
    return `${day} de ${month} ${year} a ${hours}:${minutes} hs.`
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex items-center gap-2 text-gray-600">
          <div className="w-6 h-6 border-2 border-lime-400 border-t-transparent rounded-full animate-spin"></div>
          Cargando detalles de la transacción...
        </div>
      </div>
    )
  }

  if (error || !transaction) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 mb-4">{error || 'Transacción no encontrada'}</div>
          <button
            onClick={() => router.push("/dashboard/activities")}
            className="bg-lime-400 hover:bg-lime-500 text-black font-semibold py-2 px-4 rounded-xl transition-colors"
          >
            Volver a actividades
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-6">
      <div className="mx-auto">
        {/* Back button */}
        <button
          onClick={() => router.push("/dashboard/activities")}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Volver a actividades
        </button>

        <div className="bg-black rounded-xl p-8 text-white">
          {/* Header with status and date */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-lime-400" />
              <span className="text-lime-400 font-semibold text-lg">Aprobada</span>
            </div>
            <span className="text-gray-300 text-sm">Creada el {formatDate(transaction.createdAt)}</span>
          </div>

          <div className="border-t border-gray-600 mb-8"></div>

          {/* Transaction details */}
          <div className="space-y-6">
            <div>
              <h2 className="text-white text-lg mb-2">{getTransactionTitle(transaction)}</h2>
              <div className="text-lime-400 text-4xl font-bold">{formatAmount(transaction.amount)}</div>
            </div>

            <div>
              <p className="text-gray-300 mb-2">{getTransactionDescription(transaction)}</p>
              <div className="text-lime-400 text-2xl font-semibold">{getRecipientOrOrigin(transaction)}</div>
            </div>

            <div>
              <p className="text-gray-300 mb-1">Número de operación</p>
              <div className="text-lime-400 font-mono text-lg">{transaction.id.toString().padStart(8, '0')}</div>
            </div>

            {transaction.description && (
              <div>
                <p className="text-gray-300 mb-1">Descripción</p>
                <div className="text-white">{transaction.description}</div>
              </div>
            )}

            <div>
              <p className="text-gray-300 mb-1">Fecha de transacción</p>
              <div className="text-white">{formatDate(transaction.dated)}</div>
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
