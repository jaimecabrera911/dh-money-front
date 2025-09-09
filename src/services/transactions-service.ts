import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { env } from "@/config/env";

/**
 * Obtiene las transacciones de una cuenta específica
 * @param accountId - ID de la cuenta
 * @param page - Número de página (por defecto 1)
 * @param limit - Límite de transacciones por página (por defecto 10)
 * @returns Promise con las transacciones de la cuenta
 */
export async function getTransactions(accountId: number, page: number = 1, limit: number = 10) {
  const session = await getServerSession(authOptions);
  
  if (!session?.user?.accessToken) {
    throw new Error("No hay token de autenticación disponible");
  }

  const url = `${env.externalApi.url}/accounts/${accountId}/transactions?page=${page}&limit=${limit}`;
  
  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Authorization": `Bearer ${session.user.accessToken}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch transactions: ${response.statusText}`);
  }

  return response.json();
}