import { Check, Table2 } from "lucide-react";
import type { RestaurantTable } from "../types";

type TableSelectorProps = {
  tables: RestaurantTable[];
  selectedTableId: string;
  onSelectTable: (tableId: string) => void;
};

export function TableSelector({ tables, selectedTableId, onSelectTable }: TableSelectorProps) {
  const selectedTable = tables.find((table) => table.id === selectedTableId);

  return (
    <section className="table-panel" aria-label="Select table">
      <div className="section-heading">
        <div>
          <p className="eyebrow dark"><Table2 size={16} /> One QR for this branch</p>
          <h2>Select your table</h2>
        </div>
        {selectedTable && (
          <span className="selected-table">
            <Check size={16} /> {selectedTable.label} selected
          </span>
        )}
      </div>

      <div className="table-grid">
        {tables.map((table) => (
          <button
            className={table.id === selectedTableId ? "selected" : ""}
            key={table.id}
            onClick={() => onSelectTable(table.id)}
          >
            <strong>{table.label}</strong>
            <span>{table.capacity} seats</span>
          </button>
        ))}
      </div>
    </section>
  );
}
