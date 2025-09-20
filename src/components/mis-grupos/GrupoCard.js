import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function GrupoCard({ grupo }) {
  const [showQR, setShowQR] = useState(false);
  const router = useRouter();

  // Formatear fecha
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  // Obtener texto del estado
  const getStatusText = (status) => {
    switch (status?.toLowerCase()) {
      case 'active':
        return 'Activo';
      case 'past':
        return 'Pasado';
      case 'cancelled':
        return 'Cancelado';
      default:
        return 'Activo';
    }
  };

  // Manejar click en la tarjeta
  const handleCardClick = (e) => {
    if (e.target.tagName === 'BUTTON' || e.target.closest('button')) {
      return;
    }
    router.push(`/mis-grupos/${grupo.id}`);
  };

  return (
    <div
      className="bg-white rounded-lg border border-gray-200 p-6 cursor-pointer hover:shadow-sm transition-shadow mb-4"
      onClick={handleCardClick}
    >
      <div className="flex items-start justify-between">
        {/* Información principal del grupo */}
        <div className="flex-1">
          <h3 className="font-semibold text-lg text-gray-900 mb-1">
            {grupo.group_name || 'Excursión Cascada El Salto'}
          </h3>
          <p className="text-sm text-gray-500 mb-6">
            Creado: {formatDate(grupo.created_at) || '15 mayo 2023'}
          </p>

          <div className="flex items-start gap-20 text-sm">
            <div>
              <div className="text-gray-500 mb-1">Visitantes</div>
              <div className="font-medium text-gray-900">{grupo.visitors_count || '32'}</div>
            </div>
            <div>
              <div className="text-gray-500 mb-1">Comisión</div>
              <div className="font-medium text-gray-900">${grupo.commission_total || '960'}</div>
            </div>
            <div>
              <div className="text-gray-500 mb-1">Fecha</div>
              <div className="font-medium text-gray-900">{formatDate(grupo.visit_date) || '28 mayo 2023'}</div>
            </div>
            <div>
              <div className="text-gray-500 mb-1">Status</div>
              <div className="font-medium text-orange-600">{getStatusText(grupo.status)}</div>
            </div>
          </div>
        </div>

        {/* Sección de código QR */}
        <div className="flex flex-col items-center gap-3 ml-8">
          {/* QR Code */}
          <div className="w-16 h-16 border-2 border-gray-900 flex items-center justify-center bg-white">
            <div className="w-12 h-12 grid grid-cols-8 gap-px">
              {/* Patrón QR más realista */}
              {[
                1,1,1,1,1,1,1,0,
                1,0,0,0,0,0,1,0,
                1,0,1,1,1,0,1,0,
                1,0,1,1,1,0,1,0,
                1,0,1,1,1,0,1,0,
                1,0,0,0,0,0,1,0,
                1,1,1,1,1,1,1,0,
                0,0,0,0,0,0,0,0
              ].map((cell, i) => (
                <div
                  key={i}
                  className={`w-1 h-1 ${cell ? 'bg-black' : 'bg-white'}`}
                />
              ))}
            </div>
          </div>

          {/* Botón Generar Código QR */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowQR(!showQR);
            }}
            className="bg-orange-600 hover:bg-orange-700 text-white px-3 py-1 rounded text-xs font-medium transition-colors whitespace-nowrap"
          >
            Generar código QR
          </button>
        </div>
      </div>
    </div>
  );
}
