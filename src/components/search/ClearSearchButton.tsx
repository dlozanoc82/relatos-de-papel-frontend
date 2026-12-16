import { X } from "lucide-react";

export function ClearSearchButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      className="search-clear"
      aria-label="Limpiar búsqueda"
      onClick={onClick}
    >
      <X size={18} />
    </button>
  );
}
