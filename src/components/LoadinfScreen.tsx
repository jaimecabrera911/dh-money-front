"use client"

import Image from "next/image"
import { LoadingSpinner } from "./LoadingSpiner"


interface LoadingScreenProps {
  message?: string
  showLogo?: boolean
}

export function LoadingScreen({ message = "Cargando...", showLogo = true }: LoadingScreenProps) {
  return (
    <div className="fixed inset-0 bg-lime-300 flex flex-col items-center justify-center min-h-screen">
      {/* Logo DMH */}
      {showLogo && (
        <div className="mb-8 animate-pulse">
          <Image src="/logo.svg" alt="DMH Logo" width={120} height={60} className="object-contain" priority />
        </div>
      )}

      {/* Spinner */}
      <LoadingSpinner size="lg" className="mb-6" />

      {/* Mensaje de carga */}
      <p className="text-black text-lg font-medium animate-pulse">{message}</p>

      {/* Puntos animados */}
      <div className="flex space-x-1 mt-4">
        <div className="w-2 h-2 bg-black rounded-full animate-bounce [animation-delay:-0.3s]"></div>
        <div className="w-2 h-2 bg-black rounded-full animate-bounce [animation-delay:-0.15s]"></div>
        <div className="w-2 h-2 bg-black rounded-full animate-bounce"></div>
      </div>
    </div>
  )
}
