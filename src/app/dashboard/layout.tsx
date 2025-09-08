'use client'
import React, { useEffect } from 'react';
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import Footer from "@/components/Footer";
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { LoadingScreen } from '@/components/LoadinfScreen';


interface DashboardLayoutProps {
    children: React.ReactNode;
    userName?: string;
}

function DashboardLayout({ children, userName = "Mauricio Brito" }: DashboardLayoutProps) {

    const router = useRouter()
    const { status } = useSession()

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/login')
        }
    }, [status, router])

    // Mostrar loading mientras se verifica la sesión
    if (status === 'loading') {
        return (
            <LoadingScreen />
        )
    }

    // Si no hay sesión, no mostrar nada (se redirigirá)
    if (status === 'unauthenticated') {
        return null
    }
    return (
        <div className="h-screen flex flex-col overflow-hidden">
            <Header isAuthenticated={true} userName={userName} homeHref="/dashboard" />
            <div className="flex flex-1 overflow-hidden">
                <Sidebar />
                <main className="flex-1 ml-64 pt-16 bg-gray-50 overflow-y-auto">
                    <div className="p-6">
                        {children}
                    </div>
                </main>
            </div>
            <Footer />
        </div>
    );
}

export default DashboardLayout;