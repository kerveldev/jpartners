import ListaVisitantes from '@/components/pages/asociado/ListaVisitantes'
import ProtectedRoute from "@/components/auth/ProtectedRoute";

export default function Page() {
    return (
        <ProtectedRoute>
            <ListaVisitantes />
        </ProtectedRoute>
    )
}
