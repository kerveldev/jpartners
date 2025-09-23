"use client";

import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

export default function Header() {
    const router = useRouter();
    const { user, logout } = useAuth();

    const handleNavigation = (path) => {
        router.push(path);
    };

    return (
        <div className="bg-white shadow-sm mb-6">
            <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
            <div
                className="cursor-pointer hover:opacity-80 transition-opacity"
                onClick={() => handleNavigation('/')}
            >
                <img
                    src="/Logotipo-LAS-JARAS-aguas-termales.svg"
                    alt="Las Jaras Aguas Termales"
                    className="h-8 w-auto mx-auto"
                />
            </div>
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{backgroundColor: '#B7804F'}}>
                        <span className="text-white text-sm font-medium">
                            {(user?.name || user?.email || 'U').charAt(0).toUpperCase()}
                        </span>
                    </div>
                    <span className="text-sm font-medium" style={{color: '#B7804F'}}>
                        {user?.name || user?.email || 'Usuario'}
                    </span>
                </div>
                <button
                    onClick={logout}
                    className="text-red-600 hover:text-red-800 transition-colors text-sm font-medium"
                >
                    Cerrar Sesión
                </button>
            </div>
        </div>
        </div>
    );
}