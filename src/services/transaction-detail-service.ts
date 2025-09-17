/**
 * Obtiene los detalles de una transacción específica
 * @param accountId - ID de la cuenta
 * @param transactionId - ID de la transacción
 * @returns Promise con los detalles de la transacción
 */
export async function getTransactionDetail(accountId: number, transactionId: number) {
  const url = `/api/transactions/${transactionId}?accountId=${accountId}`;
  
  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
    throw new Error(errorData.error || `Failed to fetch transaction detail: ${response.statusText}`);
  }

  return response.json();
}