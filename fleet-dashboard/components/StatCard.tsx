interface StatCardProps {
  label: string;
  value: string;
}

export function StatCard({ label, value }: StatCardProps) {
  return (
    <div className="flex flex-1 flex-col overflow-hidden rounded-none border border-[var(--border)] bg-[var(--card)] shadow-sm">
      {/* Card Header */}
      <div className="flex h-[68px] items-center px-6 py-6">
        <span className="font-secondary text-[12px] font-normal text-[var(--muted-foreground)]">
          {label}
        </span>
      </div>

      {/* Card Content */}
      <div className="flex items-center px-6 py-6">
        <span className="font-primary text-[32px] font-bold text-[var(--primary)]">
          {value}
        </span>
      </div>
    </div>
  );
}
