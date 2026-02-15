interface RoverRow {
  name: string;
  type: string;
  price: string;
  status: "Available" | "Booked";
}

interface DataTableProps {
  rows: RoverRow[];
}

function StatusBadge({ status }: { status: RoverRow["status"] }) {
  const colorClass =
    status === "Available"
      ? "text-[var(--color-success-foreground)]"
      : "text-[var(--color-error-foreground)]";

  return (
    <span className={`font-body text-[14px] font-normal ${colorClass}`}>
      {status}
    </span>
  );
}

export function DataTable({ rows }: DataTableProps) {
  return (
    <div className="flex flex-1 flex-col gap-4 overflow-hidden">
      {/* Data Table Header */}
      <div className="flex items-center justify-between">
        {/* Search Input */}
        <div className="flex w-[274px] flex-col gap-[6px]">
          <div className="flex h-10 items-center rounded-full border border-[var(--border)] bg-[var(--background)] px-4 py-2">
            <span className="font-secondary text-[14px] font-normal leading-[1.43] text-[var(--muted-foreground)]">
              Search...
            </span>
          </div>
        </div>

        {/* Add Button */}
        <button className="flex h-10 items-center justify-center gap-[6px] rounded-full border border-[var(--border)] bg-[var(--background)] px-4 py-[10px] shadow-sm">
          <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none">
            <path
              d="M10 5v10M5 10h10"
              className="stroke-[var(--foreground)]"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-primary text-[14px] font-medium leading-[1.43] text-center text-[var(--foreground)]">
            Button
          </span>
        </button>
      </div>

      {/* Table Content */}
      <div className="flex flex-1 flex-col overflow-auto">
        {rows.map((row) => (
          <div
            key={row.name}
            className="flex items-center gap-2 border-b border-[var(--border)] py-3 px-2"
          >
            <span className="font-body flex-1 text-[14px] font-normal text-[var(--foreground)]">
              {row.name}
            </span>
            <span className="font-body flex-1 text-[14px] font-normal text-[var(--foreground)]">
              {row.type}
            </span>
            <span className="font-body flex-1 text-[14px] font-semibold text-[var(--primary)]">
              {row.price}
            </span>
            <span className="flex-1">
              <StatusBadge status={row.status} />
            </span>
          </div>
        ))}
      </div>

      {/* Data Table Footer */}
      <div className="flex items-center justify-between">
        <span className="font-secondary text-[14px] font-normal leading-[1.43] text-[var(--muted-foreground)]">
          Showing {rows.length} records
        </span>
        <div className="flex items-center gap-2">
          <button className="font-secondary rounded-full px-4 py-2 text-[14px] font-normal text-[var(--foreground)] hover:bg-[var(--secondary)]">
            Previous
          </button>
          <button className="font-secondary rounded-full px-4 py-2 text-[14px] font-normal text-[var(--foreground)] hover:bg-[var(--secondary)]">
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
