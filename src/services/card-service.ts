/**
 * Obtiene las tarjetas de una cuenta específica
 * @param accountId - ID de la cuenta
 * @returns Promise con las tarjetas de la cuenta
 */
export async function getCards(accountId: number) {
  const url = `/api/cards?accountId=${accountId}`;
  
  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
    throw new Error(errorData.error || `Failed to fetch cards: ${response.statusText}`);
  }

  return await response.json();
}

export interface CreateCardData {
  numberCard: string;
  firstLastName: string;
  expirationDate: string;
  cod: string;
}

export const createCard = async (accountId: number, cardData: CreateCardData): Promise<Card> => {
  try {
    const response = await fetch(`/api/cards`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        accountId,
        ...cardData
      })
    });
    
    if (!response.ok) {
      throw new Error(`Error creating card: ${response.status}`);
    }
    
    const data = await response.json();
    return data.data;
  } catch (error) {
    console.error('Error in createCard:', error);
    throw error;
  }
};

export const deleteCard = async (accountId: number, cardId: number): Promise<void> => {
  try {
    const response = await fetch(`/api/cards/${cardId}?accountId=${accountId}`, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      throw new Error(`Error deleting card: ${response.status}`);
    }
  } catch (error) {
    console.error('Error in deleteCard:', error);
    throw error;
  }
};

// Tipos para las tarjetas
export type Card = {
  id: number;
  accountId: number;
  numberId: string;
  cod: number;
  expirationDate: string;
  firstLastName: string;
  createdAt: string;
  updatedAt: string;
};

export type CardsResponse = Card[];

/**
 * Obtiene las tarjetas desde el cliente
 * @param accountId - ID de la cuenta
 * @returns Promise con las tarjetas de la cuenta
 */
export async function getCardsClient(accountId: number) {
  const response = await fetch(`/api/cards?accountId=${accountId}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
    throw new Error(errorData.error || `Failed to fetch cards: ${response.statusText}`);
  }

  return await response.json();
}