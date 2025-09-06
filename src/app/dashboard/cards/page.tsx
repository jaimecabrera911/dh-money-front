"use client";

import React from 'react';
import ActionCard from "@/components/ActionCard";
import CardList from "@/components/CardList";

function CardsPage() {
    return (
        <div>
            <ActionCard href="/dashboard" />
            <CardList
                cards={[
                    { id: "1", last4: "0000" },
                    { id: "2", last4: "4067" },
                    { id: "3", last4: "8040" },
                    { id: "4", last4: "9006" },
                ]}
                onDeleteAction={(id) => alert("Eliminar tarjeta con id: " + id)}
            />

        </div>
    );
}

export default CardsPage;