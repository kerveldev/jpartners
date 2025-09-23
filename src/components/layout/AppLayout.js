"use client";

import Header from "@/components/Header";
import FooterNavigation from "@/components/FooterNavigation";

export default function AppLayout({ children }) {
    return (
        <div className="min-h-screen bg-gray-50">
            <Header />
            <main className="pb-20 px-4">
                {children}
            </main>
            <FooterNavigation />
        </div>
    );
}