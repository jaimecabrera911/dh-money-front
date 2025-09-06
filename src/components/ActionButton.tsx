"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

type ActionButtonProps = {
    text: string;
    href: string;
    className?: string;
};

export default function ActionButton({ text, href, className }: ActionButtonProps) {
    const baseClasses = "flex items-center justify-between w-full h-[80px] px-6 rounded-2xl bg-[#c1fd35] font-bold text-black text-lg shadow-md hover:brightness-110 transition-all";
    
    return (
        <Link
            href={href}
            className={className ? `${baseClasses} ${className}` : baseClasses}
        >
            <span>{text}</span>
            <ArrowRight className="w-6 h-6" />
        </Link>
    );
}
