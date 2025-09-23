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
        <div className="flex items-center justify-between mb-6 px-4 py-3 bg-white shadow-sm">
            <h1
                className="text-2xl font-medium text-[#b45f17] cursor-pointer hover:text-[#8a4912] transition-colors"
                style={{ fontFamily: 'Roboto Serif, serif' }}
                onClick={() => handleNavigation('/')}
            >
                LAS JARAS
            </h1>
            <div className="flex items-center gap-6">
                <a
                    onClick={() => handleNavigation('/estado-cuenta')}
                    className="text-[#b45f17] hover:text-[#8a4912] transition-colors cursor-pointer font-medium"
                >
                    Estado de Cuenta
                </a>
                <button
                    onClick={() => handleNavigation('/mis-grupos')}
                    className="text-[#b45f17] hover:text-[#8a4912] transition-colors cursor-pointer font-medium"
                >
                    Mis Grupos
                </button>
                <button
                    onClick={() => handleNavigation('/perfil')}
                    className="text-[#b45f17] hover:text-[#8a4912] transition-colors cursor-pointer font-medium"
                >
                    Perfil
                </button>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                        <span className="text-sm text-gray-600">
                            {user?.name || user?.email || 'Usuario'}
                        </span>
                    </div>
                    <button
                        onClick={logout}
                        className="text-red-600 hover:text-red-800 transition-colors text-sm"
                    >
                        Cerrar Sesión
                    </button>
                </div>
            </div>
        </div>
    );
}