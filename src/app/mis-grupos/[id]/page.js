import InformacionGrupo from "@/components/pages/mis-grupos/InformacionGrupo";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

export default function DetalleGrupoPage({ params }) {
  return (
    <ProtectedRoute>
      <InformacionGrupo groupId={params.id} />
    </ProtectedRoute>
  );
}