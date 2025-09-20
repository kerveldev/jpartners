"use client";
import { useRouter, usePathname } from "next/navigation";

export default function Footer() {
    const router = useRouter();
    const pathname = usePathname();

    const menuItems = [
        {
            id: 'inicio',
            label: 'Inicio',
            icon: (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
                </svg>
            ),
            path: '/asociado'
        },
        {
            id: 'grupos',
            label: 'Grupos',
            icon: (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zm4 18v-6h2.5l-2.54-7.63A1.5 1.5 0 0 0 18.54 7h-.79l-.28-.9C17.18 5.46 16.69 5 16 5s-1.18.46-1.47 1.1L14.25 7h-.79c-.69 0-1.29.56-1.42 1.37L9.5 16H12v6h8zM12.5 11.5c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5S11 9.17 11 10s.67 1.5 1.5 1.5zM5.5 6c1.11 0 2-.89 2-2s-.89-2-2-2-2 .89-2 2 .89 2 2 2zm2.5 16v-7H6l1.96-6.76C8.23 7.52 8.77 7 9.5 7h.76L9.5 8.5v.5h1.29L9.5 16H10v6H8z"/>
                </svg>
            ),
            path: '/mis-grupos'
        },
        {
            id: 'crear',
            label: 'Crear',
            icon: (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                </svg>
            ),
            path: '/asociado/crear'
        },
        {
            id: 'pagos',
            label: 'Pagos',
            icon: (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"/>
                </svg>
            ),
            path: '/pagos'
        },
        {
            id: 'perfil',
            label: 'Perfil',
            icon: (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                </svg>
            ),
            path: '/perfil'
        }
    ];

    const isActive = (path) => {
        if (path === '/asociado') {
            return pathname === '/asociado';
        }
        return pathname.startsWith(path);
    };

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 z-50">
            <div className="flex justify-around items-center max-w-md mx-auto">
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => router.push(item.path)}
                        className={`flex flex-col items-center gap-1 transition-colors ${
                            isActive(item.path) ? 'text-[#B7804F]' : 'text-gray-400'
                        }`}
                    >
                        <div className="w-6 h-6">
                            {item.icon}
                        </div>
                        <span className="text-xs" style={{ fontFamily: 'Encode Sans, sans-serif' }}>
                            {item.label}
                        </span>
                    </button>
                ))}
            </div>
        </div>
    );
}