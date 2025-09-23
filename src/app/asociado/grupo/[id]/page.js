"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function GroupDetailPage() {
    const router = useRouter();
    const params = useParams();
    const groupId = params.id;
    const [groupData, setGroupData] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchGroupDetail = async () => {
        setLoading(true);
        try {
            const response = await fetch(`https://lasjaras-api.kerveldev.com/api/promoter-groups/${groupId}`);
            const result = await response.json();
            setGroupData(result.data || result);
        } catch (error) {
            console.error("Error fetching group detail:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (groupId) {
            fetchGroupDetail();
        }
    }, [groupId]);

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString("es-ES", {
            day: "2-digit",
            month: "long",
            year: "numeric"
        });
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('es-MX', {
            style: 'currency',
            currency: 'MXN'
        }).format(amount);
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#8c4a11]"></div>
                <span className="ml-3 text-[#62380e]">Cargando detalle del grupo...</span>
            </div>
        );
    }

    if (!groupData) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <h2 className="text-xl font-semibold text-[#62380e] mb-4">Grupo no encontrado</h2>
                    <Button onClick={() => router.push('/asociado')} className="bg-[#8c4a11] text-white">
                        Volver al Dashboard
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="flex items-center justify-center min-h-screen p-4">
            <Card className="w-full max-w-4xl bg-white border border-gray-200 shadow-lg rounded-lg">
                <CardContent className="p-6 md:p-12">
                    {/* Header */}
                    <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                        <div>
                            <Button
                                onClick={() => router.push('/asociado')}
                                variant="outline"
                                className="mb-4 text-[#62380e] border-[#e4d1b0]"
                            >
                                ← Volver al Dashboard
                            </Button>
                            <h1 className="text-2xl md:text-3xl font-semibold" style={{color: '#B7804F'}}>
                                {groupData.group_name}
                            </h1>
                            <p className="text-sm text-gray-500 mt-1">Detalle del grupo</p>
                        </div>
                        <Badge
                            className={`px-4 py-2 text-sm font-semibold rounded-full ${
                                groupData.status === 'active'
                                    ? 'bg-green-600 text-white'
                                    : 'bg-gray-600 text-white'
                            }`}
                        >
                            {groupData.status === 'active' ? 'Activo' : groupData.status}
                        </Badge>
                    </header>

                    {/* Group Info Cards */}
                    <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <Card className="border border-gray-200 bg-gray-50 shadow-sm rounded-md">
                            <CardContent className="p-5">
                                <p className="text-sm font-medium" style={{color: '#B7804F'}}>Fecha de visita</p>
                                <p className="text-xl font-bold" style={{color: '#B7804F'}}>
                                    {formatDate(groupData.visit_date)}
                                </p>
                            </CardContent>
                        </Card>
                        <Card className="border border-gray-200 bg-gray-50 shadow-sm rounded-md">
                            <CardContent className="p-5">
                                <p className="text-sm font-medium" style={{color: '#B7804F'}}>Visitantes</p>
                                <p className="text-xl font-bold" style={{color: '#B7804F'}}>
                                    {groupData.visitors_count}
                                </p>
                            </CardContent>
                        </Card>
                        <Card className="border border-gray-200 bg-gray-50 shadow-sm rounded-md">
                            <CardContent className="p-5">
                                <p className="text-sm font-medium" style={{color: '#B7804F'}}>Comisión total</p>
                                <p className="text-xl font-bold" style={{color: '#B7804F'}}>
                                    {formatCurrency(groupData.commission_total)}
                                </p>
                            </CardContent>
                        </Card>
                    </section>

                    {/* Group Details */}
                    <section className="space-y-6">
                        <Card className="border border-[#ffe0b2] bg-white shadow-sm rounded-md">
                            <CardContent className="p-6">
                                <h3 className="text-lg font-semibold text-[#62380e] mb-4">Información del grupo</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-gray-600">ID del grupo</p>
                                        <p className="font-medium text-[#62380e]">{groupData.id}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-600">Fecha de creación</p>
                                        <p className="font-medium text-[#62380e]">
                                            {groupData.created_at ? formatDate(groupData.created_at) : 'No disponible'}
                                        </p>
                                    </div>
                                    {groupData.description && (
                                        <div className="md:col-span-2">
                                            <p className="text-sm text-gray-600">Descripción</p>
                                            <p className="font-medium text-[#62380e]">{groupData.description}</p>
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Actions */}
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button
                                onClick={() => router.push(`/asociado/grupo/${groupId}/visitantes`)}
                                className="bg-[#8c4a11] text-white hover:bg-[#a9641e]"
                            >
                                Ver visitantes
                            </Button>
                            <Button
                                variant="outline"
                                className="text-[#62380e] border-[#e4d1b0] hover:bg-[#fff9f3]"
                            >
                                Editar grupo
                            </Button>
                        </div>
                    </section>
                </CardContent>
            </Card>
        </div>
    );
}