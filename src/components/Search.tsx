"use client";

import {Search} from "lucide-react";

type SearchInputProps = {
    placeholder?: string;
    className?: string;
    value?: string;
    onChange?: (value: string) => void;
};

export default function SearchInput({placeholder = "Buscar en tu actividad", className, value, onChange}: SearchInputProps) {
    return (
        <div
            className={`flex items-center w-full h-[60px] px-4 rounded-2xl border border-green-200 shadow-md focus-within:ring-2 focus-within:ring-[#c1fd35] bg-white ${className}`}>
            <Search className="w-5 h-5 text-gray-400 mr-3"/>
            <input
                type="text"
                placeholder={placeholder}
                value={value}
                onChange={(e) => onChange?.(e.target.value)}
                className="w-full outline-none text-gray-600 placeholder-gray-400"
            />
        </div>
    );
}
