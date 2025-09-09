"use client"

import { Copy } from "lucide-react"
import { useState, useEffect } from "react"
import { getAccountClient } from "@/services/account-service"

type Account = {
  id: number;
  userId: number;
  cvu: string;
  alias: string;
  availableAmount: number;
  createdAt: string;
  updatedAt: string;
  user: {
    id: number;
    email: string;
    firstname: string;
    lastname: string;
    phone: string;
    dni: number;
  };
};

export default function BankTransferPage() {
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState("")
  const [account, setAccount] = useState<Account | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text)
    setToastMessage(`${type} copiado`)
    setShowToast(true)
  }

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => {
        setShowToast(false)
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [showToast])

  useEffect(() => {
    const fetchAccount = async () => {
      try {
        setLoading(true)
        const accountData = await getAccountClient()
        setAccount(accountData)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error al cargar los datos de la cuenta')
      } finally {
        setLoading(false)
      }
    }

    fetchAccount()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen p-6">
        <div className="max-w-2xl mx-auto">
          <div className="bg-black rounded-xl p-8 text-white">
            <div className="animate-pulse">
              <div className="h-4 bg-gray-700 rounded mb-8"></div>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="h-6 bg-gray-700 rounded w-12 mb-2"></div>
                    <div className="h-4 bg-gray-700 rounded w-48"></div>
                  </div>
                  <div className="h-9 w-9 bg-gray-700 rounded"></div>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="h-6 bg-gray-700 rounded w-12 mb-2"></div>
                    <div className="h-4 bg-gray-700 rounded w-32"></div>
                  </div>
                  <div className="h-9 w-9 bg-gray-700 rounded"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen p-6">
        <div className="max-w-2xl mx-auto">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            <p className="font-bold">Error</p>
            <p>{error}</p>
          </div>
        </div>
      </div>
    )
  }

  if (!account) {
    return (
      <div className="min-h-screen p-6">
        <div className="max-w-2xl mx-auto">
          <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded">
            <p>No se pudieron cargar los datos de la cuenta.</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-6">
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
                <div className="text-gray-300 text-sm">{account.cvu}</div>
              </div>
              <button
                type="button"
                title="Copiar CVU"
                onClick={() => handleCopy(account.cvu, "CVU")}
                className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
              >
                <Copy className="w-5 h-5 text-lime-400" />
              </button>
            </div>

            {/* Alias Section */}
            <div className="flex items-center justify-between">
              <div>
                <div className="text-lime-400 font-semibold text-lg mb-1">Alias</div>
                <div className="text-gray-300 text-sm">{account.alias}</div>
              </div>
              <button
                type="button"
                title="Copiar Alias"
                onClick={() => handleCopy(account.alias, "Alias")}
                className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
              >
                <Copy className="w-5 h-5 text-lime-400" />
              </button>
            </div>
          </div>
        </div>

        {/* Toast */}
        {showToast && (
          <div className="fixed top-4 left-1/2 transform -translate-x-1/2 bg-lime-400 text-black px-4 py-2 rounded-lg shadow-lg z-50 animate-in slide-in-from-top-2 duration-300">
            {toastMessage}
          </div>
        )}
      </div>
    </div>
  )
}
