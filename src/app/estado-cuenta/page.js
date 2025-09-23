import EstadoCuentaDashboard from "@/components/estado-cuenta/EstadoCuentaDashboard";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

export default function Page() {
    return (
        <ProtectedRoute>
            <EstadoCuentaDashboard />
        </ProtectedRoute>
    );
}
