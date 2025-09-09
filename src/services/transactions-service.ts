/**
 * Obtiene las transacciones de una cuenta específica
 * @param accountId - ID de la cuenta
 * @param page - Número de página (por defecto 1)
 * @param limit - Límite de transacciones por página (por defecto 10)
 * @returns Promise con las transacciones de la cuenta
 */
export async function getTransactions(accountId: number, page: number = 1, limit: number = 10) {
  const url = `/api/transactions?accountId=${accountId}&page=${page}&limit=${limit}`;
  
  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
    throw new Error(errorData.error || `Failed to fetch transactions: ${response.statusText}`);
  }

  return response.json();
}