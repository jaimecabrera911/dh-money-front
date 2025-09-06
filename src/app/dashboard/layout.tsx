'use client'
import React from 'react';
import Link from 'next/link';
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import Footer from "@/components/Footer";

interface DashboardLayoutProps {
    children: React.ReactNode;
    userName?: string;
}

function DashboardLayout({ children, userName = "Mauricio Brito" }: DashboardLayoutProps) {
    return (
        <div className="min-h-screen flex flex-col">
            <Header isAuthenticated={true} userName={userName} />
            <div className="flex flex-1">
                <Sidebar />
                <main className="flex-1 ml-64 pt-16 bg-gray-50">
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