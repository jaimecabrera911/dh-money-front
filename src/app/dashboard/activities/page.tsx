"use client"

import { Search, SlidersHorizontal, ChevronRight } from "lucide-react"
import { useState, useMemo, useEffect } from "react"
import { useRouter } from "next/navigation"
import { getTransactions } from "@/services/transactions-service"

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

type TransactionsResponse = {
  transactions: Transaction[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

type Activity = {
  id: number;
  description: string;
  amount: string;
  date: string;
  dateObj: Date;
};

export default function ActivityPage() {
  const router = useRouter()
  const [showFilter, setShowFilter] = useState(false)
  const [selectedPeriod, setSelectedPeriod] = useState("ultimo-ano")
  const [searchTerm, setSearchTerm] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [activities, setActivities] = useState<Activity[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const itemsPerPage = 4

  // Helper function to transform transaction to activity format
  const transformTransactionToActivity = (transaction: Transaction): Activity => {
    const dateObj = new Date(transaction.dated)
    const dayNames = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado']
    const dayName = dayNames[dateObj.getDay()]
    
    let description = ''
    switch (transaction.type) {
      case 'transfer':
        description = transaction.destination 
          ? `Transferiste a ${transaction.destination}`
          : 'Transferencia'
        break
      case 'deposit':
        description = transaction.origin 
          ? `Ingresaste dinero desde ${transaction.origin}`
          : 'Ingresaste dinero'
        break
      case 'service_payment':
        description = transaction.destination 
          ? `Pago a ${transaction.destination}`
          : 'Pago de servicio'
        break
      default:
        description = transaction.description || 'Transacción'
    }
    
    const amount = transaction.amount >= 0 
      ? `+$ ${Math.abs(transaction.amount).toLocaleString('es-AR', { minimumFractionDigits: 2 })}`
      : `-$ ${Math.abs(transaction.amount).toLocaleString('es-AR', { minimumFractionDigits: 2 })}`
    
    return {
      id: transaction.id,
      description,
      amount,
      date: dayName,
      dateObj
    }
  }

  // Fetch transactions on component mount
  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        setLoading(true)
        setError(null)
        const data: TransactionsResponse = await getTransactions(1, 1, 50) // Fetch more transactions for better filtering
        const transformedActivities = data.transactions.map(transformTransactionToActivity)
        setActivities(transformedActivities)
      } catch (err) {
        console.error('Error fetching transactions:', err)
        setError('Error al cargar las transacciones')
      } finally {
        setLoading(false)
      }
    }

    fetchTransactions()
  }, [])

  const filterOptions = [
    { id: "hoy", label: "Hoy" },
    { id: "ayer", label: "Ayer" },
    { id: "ultima-semana", label: "Última semana" },
    { id: "ultimos-15-dias", label: "Últimos 15 días" },
    { id: "ultimo-mes", label: "Último mes" },
    { id: "ultimo-ano", label: "Último año" },
    { id: "otro-periodo", label: "Otro período", hasArrow: true },
  ]

  const filteredActivities = useMemo(() => {
    let filtered = activities

    if (searchTerm) {
      filtered = filtered.filter((activity) => activity.description.toLowerCase().includes(searchTerm.toLowerCase()))
    }

    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)

    switch (selectedPeriod) {
      case "hoy":
        filtered = filtered.filter((activity) => activity.dateObj >= today)
        break
      case "ayer":
        filtered = filtered.filter((activity) => activity.dateObj >= yesterday && activity.dateObj < today)
        break
      case "ultima-semana":
        const weekAgo = new Date(today)
        weekAgo.setDate(weekAgo.getDate() - 7)
        filtered = filtered.filter((activity) => activity.dateObj >= weekAgo)
        break
      case "ultimos-15-dias":
        const fifteenDaysAgo = new Date(today)
        fifteenDaysAgo.setDate(fifteenDaysAgo.getDate() - 15)
        filtered = filtered.filter((activity) => activity.dateObj >= fifteenDaysAgo)
        break
      case "ultimo-mes":
        const monthAgo = new Date(today)
        monthAgo.setMonth(monthAgo.getMonth() - 1)
        filtered = filtered.filter((activity) => activity.dateObj >= monthAgo)
        break
      case "ultimo-ano":
        const yearAgo = new Date(today)
        yearAgo.setFullYear(yearAgo.getFullYear() - 1)
        filtered = filtered.filter((activity) => activity.dateObj >= yearAgo)
        break
    }

    return filtered
  }, [activities, searchTerm, selectedPeriod])

  const totalPages = Math.ceil(filteredActivities.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentActivities = filteredActivities.slice(startIndex, endIndex)

  const clearFilters = () => {
    setSelectedPeriod("ultimo-ano")
    setSearchTerm("")
    setCurrentPage(1)
  }

  useMemo(() => {
    setCurrentPage(1)
  }, [])

  const handleActivityClick = (activityId: number) => {
    router.push(`/dashboard/activities/${activityId}`)
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto space-y-4">
        {/* Search and Filter Section */}
        <div className="flex gap-3 relative">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Buscar en tu actividad"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white rounded-xl border-0 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-lime-400"
            />
          </div>
          <button
            onClick={() => setShowFilter(!showFilter)}
            className="bg-lime-400 hover:bg-lime-500 text-black font-medium px-6 py-4 rounded-xl flex items-center gap-2 transition-colors"
          >
            Filtrar
            <SlidersHorizontal className="w-4 h-4" />
          </button>

          {showFilter && (
            <div className="absolute top-full right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-gray-200 z-50">
              <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                <h3 className="font-semibold text-gray-900">Período</h3>
                <button onClick={clearFilters} className="text-gray-500 text-sm hover:text-gray-700">
                  Borrar filtros
                </button>
              </div>

              <div className="p-4 space-y-4">
                {filterOptions.map((option) => (
                  <div key={option.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1">
                      <span
                        className={`text-gray-700 ${selectedPeriod === option.id ? "font-semibold text-black" : ""}`}
                      >
                        {option.label}
                      </span>
                      {option.hasArrow && <ChevronRight className="w-4 h-4 text-gray-400 ml-auto mr-3" />}
                    </div>
                    <label className="cursor-pointer">
                      <div className="relative">
                        <input
                          type="radio"
                          name="period"
                          value={option.id}
                          checked={selectedPeriod === option.id}
                          onChange={(e) => setSelectedPeriod(e.target.value)}
                          className="sr-only"
                        />
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            selectedPeriod === option.id ? "border-lime-400 bg-lime-400" : "border-gray-300 bg-white"
                          }`}
                        >
                          {selectedPeriod === option.id && <div className="w-2 h-2 bg-black rounded-full"></div>}
                        </div>
                      </div>
                    </label>
                  </div>
                ))}
              </div>

              <div className="p-4 border-t border-gray-100">
                <button
                  onClick={() => setShowFilter(false)}
                  className="w-full bg-lime-400 hover:bg-lime-500 text-black font-semibold py-3 rounded-xl transition-colors"
                >
                  Aplicar
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Activity Card */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900">Tu actividad</h2>
          </div>

          <div className="divide-y divide-gray-100">
            {loading ? (
              <div className="p-12 text-center text-gray-500">
                <div className="flex justify-center items-center gap-2">
                  <div className="w-4 h-4 border-2 border-lime-400 border-t-transparent rounded-full animate-spin"></div>
                  Cargando actividad...
                </div>
              </div>
            ) : error ? (
              <div className="p-12 text-center text-red-500">
                {error}
              </div>
            ) : currentActivities.length > 0 ? (
              currentActivities.map((activity) => (
                <div
                  key={activity.id}
                  onClick={() => handleActivityClick(activity.id)}
                  className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-lime-400 rounded-full"></div>
                    <span className="text-gray-900 font-medium">{activity.description}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-gray-900 font-semibold">{activity.amount}</div>
                    <div className="text-gray-400 text-sm">{activity.date}</div>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-12 text-center text-gray-500">
                {searchTerm || selectedPeriod !== "ultimo-ano" 
                  ? "No se encontraron actividades que coincidan con tu búsqueda o filtros."
                  : "No hay actividad reciente para mostrar."}
              </div>
            )}
          </div>

          {/* Pagination */}
          {!loading && !error && filteredActivities.length > 0 && totalPages > 1 && (
            <div className="p-6 border-t border-gray-100">
              <div className="flex justify-center gap-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-8 h-8 rounded-md flex items-center justify-center text-sm font-medium transition-colors ${
                      page === currentPage ? "bg-gray-900 text-white" : "text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
