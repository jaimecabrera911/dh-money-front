import React from 'react';
import UserDataCard from "@/components/UserDataCard";
import ActionButton from "@/components/ActionButton";
import BankTransferCard from '@/components/BankTransferCard';

function ProfilePage() {
    return (
        <div className="space-y-6">
            <UserDataCard/>
            <ActionButton text="Gestioná los medios de pago" href="/dashboard" className="h-[106px]"/>
            <BankTransferCard />
        </div>
    );
}

export default ProfilePage;