"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { getTransactions } from "@/services/transactions-service";
import Link from "next/link";
import SearchInput from "./Search";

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

export default function ActivityCard() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filteredTransactions, setFilteredTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const data: TransactionsResponse = await getTransactions(1, 1, 10);
        setTransactions(data.transactions);
        setFilteredTransactions(data.transactions);
      } catch (error) {
        console.error("Error fetching transactions:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  // Filtrar transacciones basándose en el término de búsqueda
  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredTransactions(transactions);
    } else {
      const filtered = transactions.filter((transaction) => {
        const searchLower = searchTerm.toLowerCase();
        return (
          transaction.description.toLowerCase().includes(searchLower) ||
          (transaction.origin && transaction.origin.toLowerCase().includes(searchLower)) ||
          (transaction.destination && transaction.destination.toLowerCase().includes(searchLower)) ||
          getTransactionTitle(transaction).toLowerCase().includes(searchLower)
        );
      });
      setFilteredTransactions(filtered);
    }
  }, [searchTerm, transactions]);

  const formatAmount = (amount: number) => {
    const sign = amount >= 0 ? "+" : "-";
    return `${sign}$ ${Math.abs(amount).toLocaleString("es-AR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("es-AR", { weekday: "long" });
  };

  const getTransactionTitle = (transaction: Transaction) => {
    switch (transaction.type) {
      case "transfer":
        return transaction.destination
          ? `Transferiste a ${transaction.destination}`
          : "Transferencia";
      case "deposit":
        return transaction.origin
          ? `Ingresaste dinero desde ${transaction.origin}`
          : "Ingresaste dinero";
      case "service_payment":
        return transaction.destination
          ? `Pago a ${transaction.destination}`
          : "Pago de servicio";
      default:
        return transaction.description || "Transacción";
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-md p-6 w-full">
        <h2 className="text-lg font-bold mb-2 text-black">Tu actividad</h2>
        <hr className="mb-4" />
        <div className="flex justify-center items-center h-32">
          <div className="text-gray-500">Cargando actividad...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 w-full">
      <SearchInput 
        className="mb-6"
        value={searchTerm}
        onChange={setSearchTerm}
      />
      {/* Header */}
      <h2 className="text-lg font-bold mb-2 text-black">Tu actividad</h2>
      <hr className="mb-4" />

      {/* Lista de actividades */}
      <ul className="space-y-4">
        {filteredTransactions.length === 0 && searchTerm.trim() ? (
          <li className="text-center text-gray-500 py-8">
            No se encontraron transacciones que coincidan con tu búsqueda
          </li>
        ) : (
          filteredTransactions.map((transaction) => (
          <li
            key={transaction.id}
            className="flex items-center justify-between border-b pb-4 last:border-b-0 last:pb-0"
          >
            <div className="flex items-center space-x-3">
              <span className="w-6 h-6 rounded-full bg-[#c1fd35]" />
              <span className="text-sm text-black">
                {getTransactionTitle(transaction)}
              </span>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-black">
                {formatAmount(transaction.amount)}
              </p>
              <p className="text-xs text-gray-400">
                {formatDate(transaction.dated)}
              </p>
            </div>
          </li>
          ))
        )}
      </ul>

      {/* Footer */}
      <Link href="/dashboard/ activities">
        <div className="flex items-center justify-between mt-4">
          <span className="font-bold text-sm cursor-pointer text-black">
            Ver toda tu actividad
          </span>
          <ArrowRight className="w-5 h-5 text-black" />
        </div>
      </Link>
    </div>
  );
}
