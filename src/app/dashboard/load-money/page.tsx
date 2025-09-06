import { CheckCircle, CreditCard, ChevronRight } from "lucide-react"
import Link from "next/link"

export default function LoadMoneyPage() {
  return (
    <div className="min-h-screen bg-stone-200 p-6">
      <div className="max-w-2xl mx-auto space-y-4">
        {/* Bank Transfer Option */}
        <Link href="load-money/bank-transfer">
          <div className="bg-black rounded-xl p-6 flex items-center justify-between cursor-pointer hover:bg-gray-900 transition-colors">
            <div className="flex items-center gap-4">
              <CheckCircle className="w-6 h-6 text-lime-400" />
              <span className="text-lime-400 font-medium text-lg">Transferencia bancaria</span>
            </div>
            <ChevronRight className="w-6 h-6 text-lime-400" />
          </div>
        </Link>

        {/* Select Card Option */}
        <Link href="load-money/select-card">
          <div className="bg-black rounded-xl p-6 flex items-center justify-between cursor-pointer hover:bg-gray-900 transition-colors">
            <div className="flex items-center gap-4">
              <CreditCard className="w-6 h-6 text-lime-400" />
              <span className="text-lime-400 font-medium text-lg">Seleccionar tarjeta</span>
            </div>
            <ChevronRight className="w-6 h-6 text-lime-400" />
          </div>
        </Link>
      </div>
    </div>
  )
}
