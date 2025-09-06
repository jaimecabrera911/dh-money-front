"use client";

import {Search} from "lucide-react";

type SearchInputProps = {
    placeholder?: string;
    className?: string;
};

export default function SearchInput({placeholder = "Buscar en tu actividad", className}: SearchInputProps) {
    return (
        <div
            className={`flex items-center w-full h-[60px] px-4 rounded-2xl border border-green-200 shadow-md focus-within:ring-2 focus-within:ring-[#c1fd35] bg-white ${className}`}>
            <Search className="w-5 h-5 text-gray-400 mr-3"/>
            <input
                type="text"
                placeholder={placeholder}
                className="w-full outline-none text-gray-600 placeholder-gray-400"
            />
        </div>
    );
}
