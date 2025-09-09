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
