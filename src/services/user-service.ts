/**
 * Obtiene los datos del usuario actual
 * @returns Promise con los datos del usuario
 */
export async function getUserData() {
  const response = await fetch('/api/users', {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
    throw new Error(errorData.error || `Failed to fetch user data: ${response.statusText}`);
  }

  return response.json();
}

// Tipos para los datos del usuario
export interface UserData {
  id: number;
  email: string;
  firstname: string;
  lastname: string;
  phone: string;
  dni: number;
  createdAt: string;
  updatedAt: string;
}