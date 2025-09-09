"use client";

import { Copy } from "lucide-react";
import { useState } from "react";

type AccountDataProps = {
    cvu: string;
    alias: string;
};

export default function AccountData({ cvu, alias }: AccountDataProps) {
    const [copied, setCopied] = useState("");

    const handleCopy =async (text: string, label: string) => {
        await navigator.clipboard.writeText(text);
        setCopied(label);
        setTimeout(() => setCopied(""), 2000);
    };

    return (
        <div className="w-full rounded-2xl bg-[#1f1e1f] p-6 text-white shadow-md">
            <h2 className="font-bold text-lg mb-6">
                Copia tu cvu o alias para ingresar o transferir dinero desde otra cuenta
            </h2>

            {/* CVU */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <p className="font-bold text-[#c1fd35] text-lg">CVU</p>
                    <p className="text-gray-300">{cvu}</p>
                </div>
                <button
                    title="Copiar CVU"
                    onClick={() => handleCopy(cvu, "CVU")}
                    className="text-[#c1fd35] hover:scale-110 transition"
                >
                    <Copy className="w-6 h-6" />
                </button>
            </div>

            {/* Alias */}
            <div className="flex items-center justify-between">
                <div>
                    <p className="font-bold text-[#c1fd35] text-lg">Alias</p>
                    <p className="text-gray-300">{alias}</p>
                </div>
                <button
                    title="Copiar Alias"
                    onClick={() => handleCopy(alias, "Alias")}
                    className="text-[#c1fd35] hover:scale-110 transition"
                >
                    <Copy className="w-6 h-6" />
                </button>
            </div>

            {/* Mensaje de copiado */}
            {copied && (
                <p className="mt-4 text-sm text-[#c1fd35] font-semibold">
                    {copied} copiado al portapapeles ✅
                </p>
            )}
        </div>
    );
}
