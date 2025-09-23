import CrearGrupo from '@/components/pages/asociado/CrearGrupo'
import ProtectedRoute from "@/components/auth/ProtectedRoute";

export default function Page() {
    return (
        <ProtectedRoute>
            <CrearGrupo />
        </ProtectedRoute>
    )
}
