import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function ListaVisitantes() {
    const visitantes = [
        { id: "V-2023-0458", nombre: "Miguel Rodríguez", tipo: "Adulto", edad: 45, monto: 200 },
        { id: "V-2023-0459", nombre: "Ana Rodríguez", tipo: "Adulto", edad: 42, monto: 200 },
        { id: "V-2023-0460", nombre: "Laura Rodríguez", tipo: "Adolescente", edad: 16, monto: 150 },
        { id: "V-2023-0461", nombre: "Carlos Rodríguez", tipo: "Niño", edad: 10, monto: 100 },
        { id: "V-2023-0462", nombre: "Martín González", tipo: "Adulto", edad: 68, monto: 180 },
    ];

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('es-MX', {
            style: 'currency',
            currency: 'MXN'
        }).format(amount);
    };

    const getTipoBadgeColor = (tipo) => {
        switch (tipo) {
            case 'Adulto':
                return 'bg-blue-600 text-white';
            case 'Adolescente':
                return 'bg-purple-600 text-white';
            case 'Niño':
                return 'bg-green-600 text-white';
            default:
                return 'bg-gray-600 text-white';
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <Card className="bg-white border border-gray-200 shadow-lg rounded-lg">
                    <CardContent className="p-8">
                        {/* Header */}
                        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-4">
                            <div>
                                <h1 className="text-2xl md:text-3xl font-semibold text-[#62380e] mb-2">
                                    Lista de Visitantes Registrados
                                </h1>
                                <p className="text-gray-600 text-sm">
                                    Grupo: Familia Rodríguez • 24 de Junio, 2023
                                </p>
                            </div>
                            <div className="flex gap-3">
                                <Button
                                    variant="outline"
                                    className="text-[#62380e] border-[#e4d1b0] hover:bg-[#fff9f3]"
                                >
                                    📄 Imprimir
                                </Button>
                                <Button
                                    className="bg-[#8c4a11] text-white hover:bg-[#a9641e]"
                                >
                                    📥 Descargar
                                </Button>
                            </div>
                        </div>

                        {/* Summary Cards */}
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                            <Card className="border border-gray-200 bg-gray-50 shadow-sm">
                                <CardContent className="p-5">
                                    <p className="text-sm font-medium text-[#B7804F]">Total visitantes</p>
                                    <p className="text-2xl font-bold text-[#B7804F]">5</p>
                                    <p className="text-xs text-gray-600">personas registradas</p>
                                </CardContent>
                            </Card>
                            <Card className="border border-gray-200 bg-gray-50 shadow-sm">
                                <CardContent className="p-5">
                                    <p className="text-sm font-medium text-[#B7804F]">Precio total</p>
                                    <p className="text-2xl font-bold text-[#B7804F]">{formatCurrency(1030)}</p>
                                    <p className="text-xs text-gray-600">estimado del grupo</p>
                                </CardContent>
                            </Card>
                            <Card className="border border-gray-200 bg-gray-50 shadow-sm">
                                <CardContent className="p-5">
                                    <p className="text-sm font-medium text-[#B7804F]">Comisión</p>
                                    <p className="text-2xl font-bold text-[#B7804F]">{formatCurrency(154.5)}</p>
                                    <p className="text-xs text-gray-600">15% del total</p>
                                </CardContent>
                            </Card>
                            <Card className="border border-gray-200 bg-gray-50 shadow-sm">
                                <CardContent className="p-5">
                                    <p className="text-sm font-medium text-[#B7804F]">Estado</p>
                                    <Badge className="bg-green-600 text-white mt-1">Confirmado</Badge>
                                    <p className="text-xs text-gray-600 mt-1">grupo activo</p>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Visitors Table */}
                        <div className="bg-white rounded-xl shadow overflow-hidden">
                            <div className="bg-[#fff4e3] px-6 py-4">
                                <h3 className="text-lg font-semibold text-[#62380e]">Visitantes del Grupo</h3>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-4 text-left text-sm font-semibold text-[#62380e]">Visitante</th>
                                            <th className="px-6 py-4 text-left text-sm font-semibold text-[#62380e]">Tipo</th>
                                            <th className="px-6 py-4 text-left text-sm font-semibold text-[#62380e]">Edad</th>
                                            <th className="px-6 py-4 text-right text-sm font-semibold text-[#62380e]">Precio</th>
                                            <th className="px-6 py-4 text-center text-sm font-semibold text-[#62380e]">QR Code</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200">
                                        {visitantes.map((visitante, index) => (
                                            <tr key={visitante.id} className={`${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-[#fff9f3] transition-colors`}>
                                                <td className="px-6 py-4">
                                                    <div>
                                                        <p className="font-medium text-[#62380e]">{visitante.nombre}</p>
                                                        <p className="text-xs text-gray-500">ID: {visitante.id}</p>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <Badge className={`${getTipoBadgeColor(visitante.tipo)} text-xs font-medium`}>
                                                        {visitante.tipo}
                                                    </Badge>
                                                </td>
                                                <td className="px-6 py-4 text-[#62380e] font-medium">
                                                    {visitante.edad} años
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <span className="font-semibold text-[#8c4a11]">
                                                        {formatCurrency(visitante.monto)}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex justify-center">
                                                        <div className="w-10 h-10 bg-gray-200 border-2 border-gray-300 rounded-md flex items-center justify-center">
                                                            <div className="w-6 h-6 bg-gray-800 rounded-sm opacity-70"></div>
                                                        </div>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="mt-8 flex flex-col sm:flex-row gap-4">
                            <Button
                                className="flex-1 bg-[#8c4a11] text-white hover:bg-[#a9641e] py-3 text-base font-semibold"
                            >
                                ✅ Finalizar Grupo
                            </Button>
                            <Button
                                variant="outline"
                                className="flex-1 text-[#62380e] border-[#e4d1b0] hover:bg-[#fff9f3] py-3 text-base"
                            >
                                ✏️ Editar Visitantes
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
