import { CreditCard, ChevronRight, CircleUserRound } from "lucide-react"
import Link from "next/link"

export default function LoadMoneyPage() {
  return (
    <div className="min-h-screen">
      <div className="mx-auto">
        {/* Bank Transfer Option */}
        <Link href="load-money/bank-transfer">
          <div className="bg-black rounded-xl p-6 flex items-center justify-between cursor-pointer hover:bg-gray-900 transition-colors h-[157px] mb-4">
            <div className="flex items-center gap-4">
              <CircleUserRound className="w-6 h-6 text-lime-400" />
              <span className="text-lime-400 font-medium text-lg">Transferencia bancaria</span>
            </div>
            <ChevronRight className="w-6 h-6 text-lime-400" />
          </div>
        </Link>

        {/* Select Card Option */}
        <Link href="load-money/select-card">
          <div className="bg-black rounded-xl p-6 flex items-center justify-between cursor-pointer hover:bg-gray-900 transition-colors h-[157px]">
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
