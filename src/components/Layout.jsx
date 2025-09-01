"use client"
import { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import MobileNav from './MobileNav';

export default function Layout({ children }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-slate-950">
            <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
            <div className="lg:ml-64">
                <Header toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
                <main className="p-4 lg:p-6 pt-28">
                    {children}
                </main>
            </div>
            <MobileNav />
        </div>
    );
}