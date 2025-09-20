"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import VisitanteCard from '@/components/mis-grupos/VisitanteCard';
import EditarGrupoModal from '@/components/mis-grupos/EditarGrupoModal';

export default function InformacionGrupo({ groupId }) {
  const [grupo, setGrupo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showEditModal, setShowEditModal] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const router = useRouter();

  // Mock promoter ID - en producción debería venir del contexto de autenticación
  const promoterId = 1;

  const fetchGrupoDetail = async () => {
    try {
      setLoading(true);
      const url = `https://lasjaras-api.kerveldev.com/api/promoter-groups/${groupId}?promoter_id=${promoterId}${searchTerm ? `&q=${searchTerm}` : ''}`;

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error('Error al cargar la información del grupo');
      }

      const data = await response.json();
      setGrupo(data);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching grupo detail:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (groupId) {
      fetchGrupoDetail();
    }
  }, [groupId, searchTerm]);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleBack = () => {
    router.push('/mis-grupos');
  };

  // Eliminar visitante
  const handleDeleteVisitor = async (visitorId) => {
    if (!confirm('¿Estás seguro de que deseas eliminar este visitante?')) {
      return;
    }

    try {
      setActionLoading(true);
      const response = await fetch(
        `https://lasjaras-api.kerveldev.com/api/promoter-groups/${groupId}/visitors/${visitorId}`,
        {
          method: 'DELETE',
        }
      );

      if (!response.ok) {
        if (response.status === 422) {
          throw new Error('No se puede eliminar el visitante. El grupo no puede quedar vacío.');
        }
        throw new Error('Error al eliminar el visitante');
      }

      // Recargar información del grupo
      await fetchGrupoDetail();
      alert('Visitante eliminado correctamente');
    } catch (err) {
      alert(err.message);
      console.error('Error deleting visitor:', err);
    } finally {
      setActionLoading(false);
    }
  };

  // Finalizar grupo
  const handleFinalizeGroup = async () => {
    // Validaciones básicas en el cliente
    if ((grupo?.visitors_count || 0) === 0) {
      alert('No se puede finalizar el grupo. Debe tener al menos 1 visitante.');
      return;
    }

    if (grupo?.settlement_status !== 'none') {
      alert('El grupo ya ha sido finalizado anteriormente.');
      return;
    }

    if (!confirm('¿Estás seguro de que deseas finalizar este grupo? Esta acción no se puede deshacer.')) {
      return;
    }

    try {
      setActionLoading(true);
      const response = await fetch(
        `https://lasjaras-api.kerveldev.com/api/promoter-groups/${groupId}/finalize`,
        {
          method: 'PUT',
        }
      );

      if (!response.ok) {
        if (response.status === 422) {
          const errorData = await response.json().catch(() => ({}));
          const errorMessage = errorData.message || 'No se puede finalizar el grupo. Verifica que tenga al menos 1 visitante y no esté ya finalizado.';
          throw new Error(errorMessage);
        }
        throw new Error(`Error al finalizar el grupo: ${response.status}`);
      }

      const data = await response.json();
      setGrupo(data);
      alert('Grupo finalizado correctamente. La comisión ha sido congelada.');
    } catch (err) {
      alert(err.message);
      console.error('Error finalizing group:', err);
    } finally {
      setActionLoading(false);
    }
  };

  // Manejar actualización del grupo
  const handleUpdateGroup = async (updateData) => {
    try {
      setActionLoading(true);
      const response = await fetch(
        `https://lasjaras-api.kerveldev.com/api/promoter-groups/${groupId}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(updateData),
        }
      );

      if (!response.ok) {
        if (response.status === 422) {
          throw new Error('No se puede editar el grupo. Es posible que esté finalizado o cancelado.');
        }
        throw new Error(`Error al actualizar el grupo: ${response.status}`);
      }

      // Recargar información del grupo
      await fetchGrupoDetail();
      setShowEditModal(false);
      alert('Grupo actualizado correctamente');
    } catch (err) {
      alert(err.message);
      console.error('Error updating group:', err);
    } finally {
      setActionLoading(false);
    }
  };

  // Manejar añadir visitante - redirigir a página existente
  const handleAddVisitor = () => {
    // Guardar el ID del grupo actual para regresar después
    sessionStorage.setItem('currentGroupId', groupId);
    sessionStorage.setItem('addingToExistingGroup', 'true');

    // Guardar datos del grupo actual para el contexto
    const groupContext = {
      group_name: grupo.group_name,
      visit_date: grupo.visit_date,
      origin_city: grupo.origin_city || 'Zapopan',
      payment_method: grupo.payment_method || 'cash',
      promoter_id: promoterId
    };
    sessionStorage.setItem('groupData', JSON.stringify(groupContext));

    // Redirigir a la página de añadir visitante
    router.push('/asociado/visitante');
  };

  // Formatear fecha
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  // Obtener color del estado
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'active':
        return 'text-[#b45f17] bg-[#b45f17]/10';
      case 'past':
        return 'text-gray-600 bg-gray-50';
      case 'cancelled':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const getStatusText = (status) => {
    switch (status?.toLowerCase()) {
      case 'active':
        return 'Activo';
      case 'past':
        return 'Pasado';
      case 'cancelled':
        return 'Cancelado';
      default:
        return status || 'Sin estado';
    }
  };

  // Verificar si el grupo se puede editar
  const canEditGroup = () => {
    return grupo?.settlement_status === 'none' && grupo?.status !== 'cancelled';
  };

  // Verificar si se pueden añadir visitantes
  const canAddVisitors = () => {
    return grupo?.status === 'active' && grupo?.status !== 'cancelled' && grupo?.status !== 'past';
  };

  // Verificar si el grupo se puede finalizar
  const canFinalizeGroup = () => {
    return grupo?.status === 'active' && grupo?.settlement_status === 'none' && (grupo?.visitors_count || 0) > 0;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="flex justify-center items-center py-12">
          <div className="text-gray-500">Cargando información del grupo...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-4xl mx-auto px-6 py-8">
          <div className="bg-red-50 border border-red-200 rounded-md p-4">
            <div className="text-red-800">Error: {error}</div>
          </div>
        </div>
      </div>
    );
  }

  if (!grupo) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-4xl mx-auto px-6 py-8">
          <div className="text-center py-12 text-gray-500">
            No se encontró información del grupo
          </div>
        </div>
      </div>
    );
  }

  // Filtrar visitantes por búsqueda local
  const filteredVisitors = grupo.visitors?.filter(visitor =>
    visitor.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    visitor.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    `${visitor.first_name || ''} ${visitor.last_name || ''}`.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Header de la página */}
        <div className="mb-8">
          <h1 className="text-2xl font-medium text-[#b45f17] mb-2">
            Información del Grupo
          </h1>
          <div className="text-sm text-gray-600">
            Grupo: Excursión Cascada El Salto - 15 mayo 2023
          </div>
        </div>

        {/* Sección de información del grupo */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <div className="grid grid-cols-3 gap-8">
            {/* Columna 1 - Resumen del Grupo */}
            <div>
              <h3 className="text-sm font-medium text-[#b45f17] mb-4">Resumen del Grupo</h3>
              <div className="space-y-3">
                <div>
                  <div className="text-sm text-gray-500">Total visitantes</div>
                  <div className="text-lg font-semibold text-gray-900">{grupo.visitors_count || 5} personas</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Comisión estimada</div>
                  <div className="text-lg font-semibold text-gray-900">${grupo.commission_total || '180.00'} MXN</div>
                </div>
              </div>
            </div>

            {/* Columna 2 - Precio total estimado */}
            <div>
              <h3 className="text-sm font-medium text-[#b45f17] mb-4">Precio total estimado</h3>
              <div className="text-2xl font-bold text-gray-900 mb-2">${grupo.total_price || '1,200.00'} MXN</div>
              <div className="space-y-1">
                <div className="text-sm text-gray-500">
                  Fecha de visita
                </div>
                <div className="text-sm font-medium text-gray-900">
                  {formatDate(grupo.visit_date) || '24/06/2023'}
                </div>
              </div>
            </div>

            {/* Columna 3 - Botones de acción */}
            <div className="flex flex-col gap-3">
              <button className="bg-[#b45f17] hover:bg-[#9a4f14] text-white px-4 py-2 rounded text-sm font-medium transition-colors">
                Imprimir
              </button>
              <button className="bg-[#b45f17] hover:bg-[#9a4f14] text-white px-4 py-2 rounded text-sm font-medium transition-colors">
                Descargar
              </button>
            </div>
          </div>
        </div>

        {/* Botón añadir visitante - full width */}
        <div className="mb-4">
          <button
            onClick={handleAddVisitor}
            className="w-full bg-[#b45f17] hover:bg-[#8a4912] text-white px-4 py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Añadir Visitante
          </button>
        </div>

        {/* Título de Visitantes */}
        <div className="mb-4">
          <h2 className="text-lg font-medium text-[#b45f17]">Visitantes</h2>
        </div>

        {/* Lista de visitantes */}
        <div className="space-y-4 mb-8">
          {filteredVisitors.length > 0 ? (
            filteredVisitors.map((visitor, index) => (
              <div key={visitor.id || index} className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  {/* Información del visitante - izquierda */}
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg text-gray-900 mb-1">
                      {visitor.first_name || 'Miguel'} {visitor.last_name || 'Rodriguez'}
                    </h3>
                    <p className="text-sm text-gray-500 mb-2">
                      Adulto • {visitor.age || '42'} años
                    </p>
                    <div className="text-sm text-gray-500">
                      ID: {visitor.id || '2024-1001'}
                    </div>
                  </div>

                  {/* Precio - centro */}
                  <div className="text-center px-4">
                    <div className="font-medium text-gray-900 text-lg">
                      ${visitor.price || '240.00'} MXN
                    </div>
                  </div>

                  {/* Botón eliminar - centro */}
                  <div className="text-center px-4">
                    <button
                      onClick={() => handleDeleteVisitor(visitor.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded text-sm font-medium transition-colors"
                    >
                      Eliminar
                    </button>
                  </div>

                  {/* Código QR o placeholder - derecha */}
                  <div className="flex-shrink-0">
                    {visitor.qr_code ? (
                      <div className="w-16 h-16 border-2 border-gray-900 flex items-center justify-center bg-white">
                        <div className="w-12 h-12 grid grid-cols-8 gap-px">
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
                    ) : (
                      <div className="w-16 h-16 border-2 border-dashed border-gray-300 flex flex-col items-center justify-center bg-gray-50 rounded">
                        <svg className="w-6 h-6 text-gray-400 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                        </svg>
                        <span className="text-xs text-gray-400">QR</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-gray-500">
              No hay visitantes registrados
            </div>
          )}
        </div>

        {/* Botones de acción inferior */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setShowEditModal(true)}
            className="flex-1 bg-[#b45f17] hover:bg-[#9a4f14] text-white py-3 rounded-lg font-medium transition-colors"
          >
            Guardar cambios
          </button>
          <button
            onClick={handleFinalizeGroup}
            className="flex-1 bg-[#b45f17] hover:bg-[#9a4f14] text-white py-3 rounded-lg font-medium transition-colors"
          >
            Finalizar Grupo
          </button>
        </div>

        {/* Footer de confirmación */}
        <div className="text-center text-xs text-gray-500 mb-8">
          Al finalizar, se generarán los pases y se enviará la confirmación
        </div>

        {/* Modal de edición */}
        {showEditModal && (
          <EditarGrupoModal
            grupo={grupo}
            onSave={handleUpdateGroup}
            onClose={() => setShowEditModal(false)}
            loading={actionLoading}
          />
        )}
      </div>
      <Footer />
    </div>
  );
}
