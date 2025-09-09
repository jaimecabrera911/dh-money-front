"use client";

import {Pencil} from "lucide-react";
import { useEffect, useState } from "react";
import { getUserData, UserData as ApiUserData } from "@/services/user-service";

type UserDataField = {
    label: string;
    value: string;
    editable?: boolean;
};

export default function UserDataCard() {
    const [userData, setUserData] = useState<UserDataField[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchUserData = async () => {
            try {
                setLoading(true);
                const data: ApiUserData = await getUserData();
                
                const userFields: UserDataField[] = [
                    {label: "Email", value: data.email, editable: false},
                    {label: "Nombre y apellido", value: `${data.firstname} ${data.lastname}`, editable: true},
                    {label: "DNI", value: data.dni.toString(), editable: true},
                    {label: "Teléfono", value: data.phone, editable: true},
                    {label: "Contraseña", value: "*******", editable: true},
                ];
                
                setUserData(userFields);
                setError(null);
            } catch (err) {
                console.error('Error fetching user data:', err);
                setError('Error al cargar los datos del usuario');
            } finally {
                setLoading(false);
            }
        };

        fetchUserData();
    }, []);

    if (loading) {
        return (
            <div className="bg-gray-50 rounded-2xl shadow-md p-6 w-full">
                <h2 className="text-lg font-bold mb-4 text-black">Tus datos</h2>
                <div className="animate-pulse">
                    {[...Array(5)].map((_, index) => (
                        <div key={index} className="flex items-center justify-between py-3 border-b border-gray-300 last:border-b-0">
                            <div className="h-4 bg-gray-300 rounded w-1/3"></div>
                            <div className="h-4 bg-gray-300 rounded flex-1 ml-4"></div>
                            <div className="h-4 w-4 bg-gray-300 rounded"></div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-gray-50 rounded-2xl shadow-md p-6 w-full">
                <h2 className="text-lg font-bold mb-4 text-black">Tus datos</h2>
                <div className="text-red-500 text-center py-4">
                    {error}
                </div>
            </div>
        );
    }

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
                            <button 
                                className="text-gray-400 hover:text-gray-600"
                                title={`Editar ${item.label}`}
                                aria-label={`Editar ${item.label}`}
                            >
                                <Pencil className="w-4 h-4"/>
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
