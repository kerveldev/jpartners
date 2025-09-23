import VisitanteIndividual from '@/components/pages/asociado/VisitanteIndividual'
import ProtectedRoute from "@/components/auth/ProtectedRoute";

export default function Page() {
    return (
        <ProtectedRoute>
            <VisitanteIndividual />
        </ProtectedRoute>
    )
}
