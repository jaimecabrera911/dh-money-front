"use client"

import { Search, SlidersHorizontal, ChevronRight } from "lucide-react"
import { useState, useMemo } from "react"
import { useRouter } from "next/navigation"

export default function ActivityPage() {
  const router = useRouter()
  const [showFilter, setShowFilter] = useState(false)
  const [selectedPeriod, setSelectedPeriod] = useState("ultimo-ano")
  const [searchTerm, setSearchTerm] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 4

  const activities = [
    {
      id: 1,
      description: "Transferiste a Rodrigo",
      amount: "-$ 1265,57",
      date: "sábado",
      dateObj: new Date(2024, 11, 7),
    },
    {
      id: 2,
      description: "Transfereriste a Consorcio",
      amount: "-$ 1265,57",
      date: "viernes",
      dateObj: new Date(2024, 11, 6),
    },
    {
      id: 3,
      description: "Ingresaste dinero",
      amount: "-$ 1265,57",
      date: "jueves",
      dateObj: new Date(2024, 11, 5),
    },
    {
      id: 4,
      description: "Te transfirieron dinero",
      amount: "-$ 1265,57",
      date: "miércoles",
      dateObj: new Date(2024, 11, 4),
    },
    {
      id: 5,
      description: "Transferiste a María",
      amount: "-$ 850,25",
      date: "martes",
      dateObj: new Date(2024, 11, 3),
    },
    {
      id: 6,
      description: "Pago de servicios",
      amount: "-$ 1890,45",
      date: "lunes",
      dateObj: new Date(2024, 11, 2),
    },
    {
      id: 7,
      description: "Recarga de celular",
      amount: "-$ 500,00",
      date: "domingo",
      dateObj: new Date(2024, 11, 1),
    },
    {
      id: 8,
      description: "Transferiste a Carlos",
      amount: "-$ 750,80",
      date: "sábado",
      dateObj: new Date(2024, 10, 30),
    },
    {
      id: 9,
      description: "Cobro de sueldo",
      amount: "+$ 45000,00",
      date: "viernes",
      dateObj: new Date(2024, 10, 29),
    },
    {
      id: 10,
      description: "Compra en supermercado",
      amount: "-$ 3250,60",
      date: "jueves",
      dateObj: new Date(2024, 10, 28),
    },
    {
      id: 11,
      description: "Transferiste a Ana",
      amount: "-$ 1200,00",
      date: "miércoles",
      dateObj: new Date(2024, 10, 27),
    },
    {
      id: 12,
      description: "Pago de alquiler",
      amount: "-$ 25000,00",
      date: "martes",
      dateObj: new Date(2024, 10, 26),
    },
    {
      id: 13,
      description: "Te transfirieron dinero",
      amount: "+$ 2800,50",
      date: "lunes",
      dateObj: new Date(2024, 10, 25),
    },
    {
      id: 14,
      description: "Compra online",
      amount: "-$ 1450,30",
      date: "domingo",
      dateObj: new Date(2024, 10, 24),
    },
    {
      id: 15,
      description: "Transferiste a Pedro",
      amount: "-$ 950,75",
      date: "sábado",
      dateObj: new Date(2024, 10, 23),
    },
    {
      id: 16,
      description: "Pago de tarjeta",
      amount: "-$ 8500,00",
      date: "viernes",
      dateObj: new Date(2024, 10, 22),
    },
    {
      id: 17,
      description: "Ingresaste dinero",
      amount: "+$ 10000,00",
      date: "jueves",
      dateObj: new Date(2024, 10, 21),
    },
    {
      id: 18,
      description: "Transferiste a Laura",
      amount: "-$ 1800,25",
      date: "miércoles",
      dateObj: new Date(2024, 10, 20),
    },
    {
      id: 19,
      description: "Pago de combustible",
      amount: "-$ 4200,80",
      date: "martes",
      dateObj: new Date(2024, 10, 19),
    },
    {
      id: 20,
      description: "Te transfirieron dinero",
      amount: "+$ 1500,00",
      date: "lunes",
      dateObj: new Date(2024, 10, 18),
    },
  ]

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
  }, [searchTerm, selectedPeriod])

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
  }, [searchTerm, selectedPeriod])

  const handleActivityClick = (activityId: number) => {
    router.push(`/dashboard/activities/${activityId}`)
  }

  return (
    <div className="min-h-screen bg-stone-200 p-6">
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
            {currentActivities.map((activity) => (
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
            ))}
            {filteredActivities.length === 0 && (
              <div className="p-12 text-center text-gray-500">
                No se encontraron actividades que coincidan con tu búsqueda o filtros.
              </div>
            )}
          </div>

          {/* Pagination */}
          {filteredActivities.length > 0 && (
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
