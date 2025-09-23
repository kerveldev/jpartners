import MisGruposDashboard from "@/components/pages/mis-grupos/MisGruposDashboard";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

export default function MisGruposPage() {
  return (
    <ProtectedRoute>
      <MisGruposDashboard />
    </ProtectedRoute>
  );
}