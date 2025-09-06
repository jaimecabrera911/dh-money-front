'use client'

import React from 'react';
import { Eye, EyeOff, CreditCard, Copy } from 'lucide-react';

interface FinancialDashboardProps {
  availableAmount: number;
  currency?: string;
  cardNumber?: string;
  cvu?: string;
  className?: string;
  hideAmountByDefault?: boolean;
}

const FinancialDashboard: React.FC<FinancialDashboardProps> = ({
  availableAmount,
  currency = '$',
  cardNumber = '**** **** **** 1234',
  cvu = '0000003100010000000001',
  className = '',
  hideAmountByDefault = false
}) => {
  const [isAmountVisible, setIsAmountVisible] = React.useState(!hideAmountByDefault);
  const [copiedField, setCopiedField] = React.useState<string | null>(null);

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('es-AR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
  };

  const copyToClipboard = async (text: string, fieldName: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(fieldName);
      setTimeout(() => setCopiedField(null), 2000);
    } catch (err) {
      console.error('Error al copiar:', err);
    }
  };

  return (
    <div className={`bg-gray-900 rounded-lg p-6 text-white ${className}`}>
      {/* Dinero Disponible */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm text-gray-400 font-medium">Dinero disponible</h3>
          <button
            onClick={() => setIsAmountVisible(!isAmountVisible)}
            className="p-1 hover:bg-gray-800 rounded transition-colors"
          >
            {isAmountVisible ? (
              <EyeOff className="w-4 h-4 text-gray-400" />
            ) : (
              <Eye className="w-4 h-4 text-gray-400" />
            )}
          </button>
        </div>
        <div className="text-2xl font-bold">
          {isAmountVisible ? (
            `${currency} ${formatAmount(availableAmount)}`
          ) : (
            '•••••••'
          )}
        </div>
      </div>

      {/* Separador */}
      <div className="border-t border-gray-700 my-4"></div>

      {/* Tarjetas */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-400 font-medium">Ver tarjetas</span>
          </div>
          <button
            onClick={() => copyToClipboard(cardNumber.replace(/\s/g, ''), 'card')}
            className="p-1 hover:bg-gray-800 rounded transition-colors"
          >
            <Copy className="w-4 h-4 text-gray-400" />
          </button>
        </div>
        <div className="text-sm font-mono text-gray-300">
          {copiedField === 'card' ? (
            <span className="text-green-400">¡Copiado!</span>
          ) : (
            cardNumber
          )}
        </div>
      </div>

      {/* CVU */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-400 font-medium">Ver CVU</span>
          <button
            onClick={() => copyToClipboard(cvu, 'cvu')}
            className="p-1 hover:bg-gray-800 rounded transition-colors"
          >
            <Copy className="w-4 h-4 text-gray-400" />
          </button>
        </div>
        <div className="text-sm font-mono text-gray-300">
          {copiedField === 'cvu' ? (
            <span className="text-green-400">¡Copiado!</span>
          ) : (
            cvu
          )}
        </div>
      </div>
    </div>
  );
};

export default FinancialDashboard;
