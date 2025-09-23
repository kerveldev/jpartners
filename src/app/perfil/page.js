import ProtectedRoute from "@/components/auth/ProtectedRoute";
import PerfilDashboard from "@/components/pages/perfil/PerfilDashboard";

export default function PerfilPage() {
  return (
    <ProtectedRoute>
      <PerfilDashboard />
    </ProtectedRoute>
  );
}