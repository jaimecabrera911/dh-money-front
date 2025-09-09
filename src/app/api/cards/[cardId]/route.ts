import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../../auth/[...nextauth]/route';
import { env } from '@/config/env';

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ cardId: string }> }) {
  try {
    // Verificar autenticación
    const session = await getServerSession(authOptions);
    if (!session?.user?.accessToken) {
      return NextResponse.json(
        { error: "No hay token de autenticación disponible" },
        { status: 401 }
      );
    }

    // Obtener cardId de los parámetros de la URL
    const { cardId } = await params;
    
    // Obtener accountId de los query parameters
    const { searchParams } = new URL(request.url);
    const accountId = searchParams.get('accountId');

    if (!accountId) {
      return NextResponse.json(
        { error: "Account ID es requerido" },
        { status: 400 }
      );
    }

    // Hacer petición DELETE a la API externa
    const url = `${env.externalApi.url}/accounts/${accountId}/cards/${cardId}`;
    
    const response = await fetch(url, {
      method: "DELETE",
      headers: {
        "Authorization": `Bearer ${session.user.accessToken}`,
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: `Failed to delete card: ${response.statusText}` },
        { status: response.status }
      );
    }

    return NextResponse.json({ message: "Card deleted successfully" });
  } catch (error) {
    console.error('Error deleting card:', error);
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    );
  }
}