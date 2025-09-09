//import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { env } from "@/config/env";
import { getServerSession } from "next-auth";

export const getAccount = async () => {
    const session = await getServerSession(authOptions);
    if (!session?.user?.accessToken) {
        throw new Error('No hay token de autenticación disponible');
    }

    const accountData = await fetch(`${env.externalApi.url}/account`, {
        method: 'GET',
        headers: {
            "Authorization": `Bearer ${session.user.accessToken}`,
            "Content-Type": "application/json"
        }
    });
    
    const data = await accountData.json();
    return data;
};

export const getTransactions = async (accountId: number, page: number = 1, limit: number = 10) => {
    const session = await getServerSession(authOptions);
    if (!session?.user?.accessToken) {
        throw new Error('No hay token de autenticación disponible');
    }

    const transactionsData = await fetch(`${env.externalApi.url}/accounts/${accountId}/transactions?page=${page}&limit=${limit}`, {
        method: 'GET',
        headers: {
            "Authorization": `Bearer ${session.user.accessToken}`,
            "Content-Type": "application/json"
        }
    });
    
    const data = await transactionsData.json();
    return data;
}

/**
 * Obtiene los datos de la cuenta desde el cliente
 * @returns Promise con los datos de la cuenta
 */
export async function getAccountClient() {
  const response = await fetch('/api/account', {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
    throw new Error(errorData.error || `Failed to fetch account: ${response.statusText}`);
  }

  return response.json();
}
