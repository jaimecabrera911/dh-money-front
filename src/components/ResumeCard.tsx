import React from 'react';
import Link from "next/link";
import { getAccount } from '@/services/account-service';

const ResumeCard = async () => {
    const account = await getAccount();
    return (
        <div className="bg-black rounded-lg p-10 shadow-md">
            <div className="flex justify-end gap-4 mb-4 p-4">
                <Link href="/dashboard/cards">Ver Tarjetas</Link>
                <Link href="/dashboard/profile">Ver CVU</Link>
            </div>
            <div>
                <h2 className='font-bold mb-6 text-2xl'>Dinero Disponible</h2>
                <div className="inline-block border-4 border-solid rounded-full border-[#c1fd35] p-6">
                    <p className="text-white text-6xl font-bold">$ {account.availableAmount?.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                </div>
            </div>
        </div>
    );
};

export default ResumeCard;