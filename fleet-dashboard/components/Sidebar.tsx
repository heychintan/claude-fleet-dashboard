import { LunarisLogo } from "./LunarisLogo";

interface NavItem {
  icon: string;
  label: string;
  active?: boolean;
}

interface SidebarProps {
  navItems: NavItem[];
  userName: string;
  userEmail: string;
}

function SidebarNavItem({ icon, label, active }: NavItem) {
  return (
    <button
      className={`flex w-full items-center gap-4 rounded-full px-4 py-3 ${
        active
          ? "bg-[var(--sidebar-accent)]"
          : "hover:bg-[var(--sidebar-accent)]/50"
      }`}
    >
      <span className="material-icon text-[var(--sidebar-foreground)]">
        {icon}
      </span>
      <span className="font-secondary text-[16px] font-normal leading-[1.5] text-[var(--sidebar-foreground)]">
        {label}
      </span>
    </button>
  );
}

export function Sidebar({ navItems, userName, userEmail }: SidebarProps) {
  return (
    <aside className="flex h-full w-[280px] shrink-0 flex-col bg-[var(--sidebar)] border-r border-[var(--sidebar-border)]">
      {/* Sidebar Header */}
      <div className="flex h-[88px] items-center px-8 py-6 border-b border-[var(--sidebar-border)]">
        <LunarisLogo />
      </div>

      {/* Sidebar Content */}
      <nav className="flex flex-1 flex-col gap-1 overflow-auto px-4 py-4">
        {navItems.map((item) => (
          <SidebarNavItem key={item.label} {...item} />
        ))}
      </nav>

      {/* Sidebar Footer */}
      <div className="flex items-center gap-2 px-8 py-6">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="font-secondary truncate text-[16px] font-normal leading-[1.5] text-[var(--sidebar-foreground)]">
            {userName}
          </span>
          <span className="font-secondary truncate text-[16px] font-normal leading-[1.5] text-[var(--sidebar-foreground)]">
            {userEmail}
          </span>
        </div>
        <span className="material-icon text-[var(--sidebar-foreground)]">
          keyboard_arrow_down
        </span>
      </div>
    </aside>
  );
}
