"use client";

import { useRouter } from 'next/navigation';

export default function Header() {
    const router = useRouter();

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
                <a
                    onClick={() => handleNavigation('/mis-grupos')}
                    className="text-[#b45f17] hover:text-[#8a4912] transition-colors cursor-pointer font-medium"
                >
                    Mis Grupos
                </a>
                <a
                    onClick={() => handleNavigation('/perfil')}
                    className="text-[#b45f17] hover:text-[#8a4912] transition-colors cursor-pointer font-medium"
                >
                    Perfil
                </a>
                <div className="flex items-center gap-2 ml-4">
                    <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                    <span className="text-sm text-gray-600">Carlos M.</span>
                </div>
            </div>
        </div>
    );
}