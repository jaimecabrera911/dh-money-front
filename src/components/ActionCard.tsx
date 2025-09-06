import { ArrowRight, Plus } from "lucide-react";
import Link from "next/link";

type NewCardProps = {
    href: string;
};

export default function NewCard({ href }: NewCardProps) {
    return (
        <Link
            href={href}
            className="w-full flex items-center justify-between rounded-xl bg-[#1f1e1f] p-6 text-white shadow-md hover:bg-[#2a292a] transition"
        >
            {/* Texto principal */}
            <div className="flex flex-col">
                <p className="text-sm text-gray-300">
                    Agregá tu tarjeta de débito o crédito
                </p>

                {/* Sección de Nueva tarjeta */}
                <div className="flex items-center gap-2 mt-2">
          <span className="flex items-center justify-center w-6 h-6 border border-[#c1fd35] rounded-full">
            <Plus className="w-4 h-4 text-[#c1fd35]" />
          </span>
                    <span className="text-[#c1fd35] font-bold">Nueva tarjeta</span>
                </div>
            </div>

            {/* Flecha */}
            <ArrowRight className="w-6 h-6 text-[#c1fd35]" />
        </Link>
    );
}
