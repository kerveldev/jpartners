"use client";

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SearchBar from '@/components/mis-grupos/SearchBar';
import GrupoCard from '@/components/mis-grupos/GrupoCard';
import Pagination from '@/components/mis-grupos/Pagination';

export default function MisGruposDashboard() {
  const [grupos, setGrupos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  // Mock promoter ID - en producción debería venir del contexto de autenticación
  const promoterId = 1;

  const fetchGrupos = async (page = 1) => {
    try {
      setLoading(true);
      const response = await fetch(
        `https://lasjaras-api.kerveldev.com/api/promoter-groups?promoter_id=${promoterId}&status=${statusFilter}&per_page=10&page=${page}`
      );

      if (!response.ok) {
        throw new Error('Error al cargar los grupos');
      }

      const data = await response.json();

      setGrupos(data.data || []);
      setTotalPages(data.meta?.last_page || 1);
      setTotalItems(data.meta?.total || 0);
      setCurrentPage(data.meta?.current_page || 1);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching grupos:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGrupos(currentPage);
  }, [statusFilter, currentPage]);

  const handleSearch = (term) => {
    setSearchTerm(term);
    // Implementar búsqueda local o llamar al API con parámetro de búsqueda
  };

  const handleStatusChange = (status) => {
    setStatusFilter(status);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const filteredGrupos = grupos.filter(grupo =>
    grupo.group_name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Header de la página con buscador */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            {/* Título a la izquierda */}
            <div>
              <h1 className="text-2xl font-medium text-[#b45f17] mb-2">
                Lista de Mis Grupos
              </h1>
              <div className="text-sm text-gray-600">
                Mis grupos
              </div>
            </div>

            {/* Buscador a la derecha */}
            <div className="md:min-w-0 md:flex-shrink-0">
              <SearchBar
                onSearch={handleSearch}
              />
            </div>
          </div>
        </div>

        {/* Loading state */}
        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="text-gray-500">Cargando grupos...</div>
          </div>
        )}

        {/* Error state */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-md p-4 mb-6">
            <div className="text-red-800">Error: {error}</div>
          </div>
        )}

        {/* Lista de grupos */}
        {!loading && !error && (
          <>
            <div className="space-y-0 mb-8">
              {filteredGrupos.length > 0 ? (
                filteredGrupos.map((grupo) => (
                  <GrupoCard key={grupo.id} grupo={grupo} />
                ))
              ) : (
                <div className="text-center py-12 text-gray-500">
                  No se encontraron grupos
                </div>
              )}
            </div>

            {/* Información de paginación y controles */}
            {totalPages > 1 && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  {/* Información de elementos */}
                  <div className="text-sm text-gray-700">
                    Mostrando{" "}
                    <span className="font-medium">
                      {((currentPage - 1) * 10) + 1}
                    </span>{" "}
                    a{" "}
                    <span className="font-medium">
                      {Math.min(currentPage * 10, totalItems)}
                    </span>{" "}
                    de{" "}
                    <span className="font-medium">{totalItems}</span> grupos
                  </div>

                  {/* Controles de paginación */}
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                  />
                </div>
              </div>
            )}

            {/* Resumen cuando hay elementos */}
            {!loading && !error && totalItems > 0 && (
              <div className="text-center text-sm text-gray-500 mt-4">
                Total de grupos: {totalItems}
              </div>
            )}
          </>
        )}

        {/* Botón crear nuevo grupo */}
        <div className="mt-12 mb-8">
          <button
            className="w-full bg-[#b45f17] hover:bg-[#8a4912] text-white py-4 rounded-lg font-medium shadow-sm transition-colors"
            onClick={() => {
              // Navegar a la página de crear grupo
              window.location.href = '/asociado/crear';
            }}
          >
            Crear nuevo grupo
          </button>

          {/* Leyenda del botón */}
          <div className="text-center text-xs text-gray-500 mt-3">
            Al finalizar, se generarán los pases y se enviará la confirmación
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
