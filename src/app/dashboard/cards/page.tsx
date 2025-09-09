"use client";

import React, { useEffect, useState } from 'react';
import ActionCard from "@/components/ActionCard";
import CardList from "@/components/CardList";
import { getCards, deleteCard } from '@/services/card-service';

function CardsPage() {
    const [cards , setCards]= useState<[]>([])

    useEffect(()=>{
        fetchCards();
    },[]);

    const fetchCards = async () => {
        try {
            const data = await getCards(1);
            setCards(data);
        } catch (error) {
            console.error('Error fetching cards:', error);
        }
    };

    const handleDeleteCard = async (cardId: string) => {
        if (confirm('¿Estás seguro de que quieres eliminar esta tarjeta?')) {
            try {
                await deleteCard(1, parseInt(cardId)); // accountId = 1
                await fetchCards(); // Recargar la lista de tarjetas
            } catch (error) {
                console.error('Error deleting card:', error);
                alert('Error al eliminar la tarjeta. Por favor, intenta de nuevo.');
            }
        }
    }

    return (
        <div>
            <ActionCard href="/dashboard/cards/add" />
            <CardList
                cards={cards}
                onDeleteAction={handleDeleteCard}
            />

        </div>
    );
}

export default CardsPage;