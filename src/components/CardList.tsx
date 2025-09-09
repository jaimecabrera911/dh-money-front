"use client";

type Card = {
    id: string;
    numberId: string;
};

type CardListProps = {
    cards: Card[];
    onDeleteAction?: (id: string) => void;
};

export default function CardList({ cards, onDeleteAction }: CardListProps) {

    const handleDelete = (id: string) => {
        if (onDeleteAction) {
            onDeleteAction(id);
        } else {
            console.log("Eliminar tarjeta con id:", id);
        }
    };

    return (
        <div className="w-full rounded-xl bg-white p-6 shadow">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Tus tarjetas</h2>

            <ul className="divide-y divide-gray-300">
                {cards.map((card) => (
                    <li
                        key={card.id}
                        className="flex items-center justify-between py-4"
                    >
                        <div className="flex items-center gap-3">
                            <span className="w-8 h-8 rounded-full bg-[#c1fd35]"></span>
                            <span className="text-gray-900">Terminada en {card.numberId.slice(-4)}</span>
                        </div>

                        <button
                            onClick={() => handleDelete(card.id)}
                            className="text-black font-bold hover:underline"
                        >
                            Eliminar
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
