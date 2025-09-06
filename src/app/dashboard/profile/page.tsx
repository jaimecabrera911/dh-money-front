import React from 'react';
import UserDataCard from "@/components/UserDataCard";
import ActionButton from "@/components/ActionButton";
import AccountData from "@/components/AccountData";

function ProfilePage() {
    return (
        <div className="space-y-6">
            <UserDataCard/>
            <ActionButton text="Gestioná los medios de pago" href="/dashboard" className="h-[106px]"/>
            <AccountData cvu="0000002100075320000000" alias="estealiasnoexiste"/>
        </div>
    );
}

export default ProfilePage;