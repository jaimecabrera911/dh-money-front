"use client";

import {Pencil} from "lucide-react";

type UserData = {
    label: string;
    value: string;
    editable?: boolean;
};

const userData: UserData[] = [
    {label: "Email", value: "mauriciobrito@digitalhouse.com", editable: false},
    {label: "Nombre y apellido", value: "Mauricio Brito", editable: true},
    {label: "CUIT", value: "20350269798", editable: true},
    {label: "Teléfono", value: "1146730989", editable: true},
    {label: "Contraseña", value: "*******", editable: true},
];

export default function UserDataCard() {
    return (
        <div className="bg-gray-50 rounded-2xl shadow-md p-6 w-full">
            {/* Header */}
            <h2 className="text-lg font-bold mb-4 text-black">Tus datos</h2>

            {/* Campos */}
            <div className="divide-y divide-gray-300">
                {userData.map((item, index) => (
                    <div
                        key={index}
                        className="flex items-center justify-between py-3"
                    >
            <span className="text-sm text-gray-700 font-medium w-1/3">
              {item.label}
            </span>
                        <span className="text-sm text-gray-500 flex-1">
              {item.value}
            </span>
                        {item.editable && (
                            <button className="text-gray-400 hover:text-gray-600">
                                <Pencil className="w-4 h-4"/>
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
