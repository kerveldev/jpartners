"use client";

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function PerfilDashboard() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = () => {
    // Aquí iría la lógica para actualizar el perfil
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      address: user?.address || ''
    });
    setIsEditing(false);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="bg-white shadow-lg rounded-lg">
        <CardContent className="p-8">
          <div className="text-center mb-8">
            <div className="w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold" style={{backgroundColor: '#B7804F'}}>
              {(user?.name || user?.email || 'U').charAt(0).toUpperCase()}
            </div>
            <h1 className="text-3xl font-bold mb-2" style={{color: '#B7804F'}}>
              Mi Perfil
            </h1>
            <p className="text-gray-600">
              Gestiona tu información personal
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nombre completo
              </label>
              {isEditing ? (
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 outline-none transition-colors text-gray-900 bg-white focus:border-[#B7804F] focus:ring-[#B7804F]"
                />
              ) : (
                <p className="px-4 py-3 bg-gray-50 rounded-lg text-gray-900">
                  {formData.name || 'No especificado'}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Correo electrónico
              </label>
              {isEditing ? (
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 outline-none transition-colors text-gray-900 bg-white focus:border-[#B7804F] focus:ring-[#B7804F]"
                />
              ) : (
                <p className="px-4 py-3 bg-gray-50 rounded-lg text-gray-900">
                  {formData.email || 'No especificado'}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Teléfono
              </label>
              {isEditing ? (
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 outline-none transition-colors text-gray-900 bg-white focus:border-[#B7804F] focus:ring-[#B7804F]"
                  placeholder="Ingresa tu número de teléfono"
                />
              ) : (
                <p className="px-4 py-3 bg-gray-50 rounded-lg text-gray-900">
                  {formData.phone || 'No especificado'}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Dirección
              </label>
              {isEditing ? (
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 outline-none transition-colors text-gray-900 bg-white focus:border-[#B7804F] focus:ring-[#B7804F]"
                  placeholder="Ingresa tu dirección"
                />
              ) : (
                <p className="px-4 py-3 bg-gray-50 rounded-lg text-gray-900 min-h-[80px]">
                  {formData.address || 'No especificado'}
                </p>
              )}
            </div>
          </div>

          <div className="mt-8 flex gap-4">
            {isEditing ? (
              <>
                <Button
                  onClick={handleSave}
                  className="flex-1 py-3 text-white font-medium rounded-lg hover:opacity-90 transition-opacity"
                  style={{backgroundColor: '#B7804F'}}
                >
                  Guardar Cambios
                </Button>
                <Button
                  onClick={handleCancel}
                  className="flex-1 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </Button>
              </>
            ) : (
              <Button
                onClick={() => setIsEditing(true)}
                className="w-full py-3 text-white font-medium rounded-lg hover:opacity-90 transition-opacity"
                style={{backgroundColor: '#B7804F'}}
              >
                Editar Perfil
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}