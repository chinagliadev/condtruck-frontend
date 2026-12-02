import React from "react";
import { Clock, CheckCircle2, Undo2, AlertTriangle } from "lucide-react";

export default function StatusBadge({ status }) {
  const estilos = {
    Aguardando: { cor: "text-yellow-600", icone: Clock },
    Entregue: { cor: "text-green-600", icone: CheckCircle2 },
    Devolvido: { cor: "text-red-600", icone: Undo2 },
    Recebido: { cor: "text-gray-500", icone: AlertTriangle },
  };

  const { cor, icone: Icone } = estilos[status] ?? {
    cor: "text-gray-500",
    icone: Clock,
  };

  return (
    <span className={`flex items-center gap-1.5 font-semibold ${cor}`}>
      <Icone size={16} />
      {status}
    </span>
  );
}