import AsociadoDashboard from "@/components/pages/asociado/Dashboard";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

export default function Page() {
    return (
        <ProtectedRoute>
            <AsociadoDashboard />
        </ProtectedRoute>
    );
}
