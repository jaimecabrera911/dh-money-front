"use client";

import { ArrowRight } from "lucide-react";

type ActivityItem = {
  id: number;
  title: string;
  amount: string;
  date: string;
};

const activities: ActivityItem[] = [
  { id: 1, title: "Transferiste a Rodrigo", amount: "-$ 1265,57", date: "sábado" },
  { id: 2, title: "Transfereriste a Consorcio", amount: "-$ 1265,57", date: "sábado" },
  { id: 3, title: "Ingresaste dinero", amount: "-$ 1265,57", date: "sábado" },
  { id: 4, title: "Te transfirieron dinero", amount: "-$ 1265,57", date: "sábado" },
];

export default function ActivityCard() {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 w-full">
      {/* Header */}
      <h2 className="text-lg font-bold mb-2 text-black">Tu actividad</h2>
      <hr className="mb-4" />

      {/* Lista de actividades */}
      <ul className="space-y-4">
        {activities.map((item) => (
          <li
            key={item.id}
            className="flex items-center justify-between border-b pb-4 last:border-b-0 last:pb-0"
          >
            <div className="flex items-center space-x-3">
              <span className="w-6 h-6 rounded-full bg-[#c1fd35]" />
              <span className="text-sm text-black">{item.title}</span>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-black">{item.amount}</p>
              <p className="text-xs text-gray-400">{item.date}</p>
            </div>
          </li>
        ))}
      </ul>

      {/* Footer */}
      <div className="flex items-center justify-between mt-4">
        <span className="font-bold text-sm cursor-pointer text-black">Ver toda tu actividad</span>
        <ArrowRight className="w-5 h-5 text-black" />
      </div>
    </div>
  );
}
