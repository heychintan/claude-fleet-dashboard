import { Sidebar } from "./components/Sidebar";
import { StatCard } from "./components/StatCard";
import { DataTable } from "./components/DataTable";

const navItems = [
  { icon: "dashboard", label: "Dashboard", active: true },
  { icon: "directions_boat", label: "Available Rovers" },
  { icon: "calendar_month", label: "My Bookings" },
  { icon: "directions_car", label: "Fleet Management" },
  { icon: "analytics", label: "Analytics" },
  { icon: "settings", label: "Settings" },
];

const statsCards = [
  { label: "Available Rovers", value: "24" },
  { label: "Active Bookings", value: "12" },
  { label: "Total Revenue", value: "$4,250" },
];

const roverData = [
  { name: "Rover-X1", type: "Desert Explorer", price: "$150/day", status: "Available" as const },
  { name: "Rover-Pro2", type: "Mountain Climber", price: "$200/day", status: "Booked" as const },
  { name: "Rover-Air", type: "All-Terrain", price: "$180/day", status: "Available" as const },
];

export default function FleetDashboard() {
  return (
    <div className="dark flex h-full w-full bg-[var(--background)]">
      {/* Sidebar */}
      <Sidebar
        navItems={navItems}
        userName="Joe Doe"
        userEmail="joe@acmecorp.com"
      />

      {/* Main Content */}
      <main className="flex flex-1 flex-col gap-6 overflow-auto p-6">
        {/* Header */}
        <div className="flex flex-col gap-2">
          <h1 className="font-primary text-[28px] font-bold text-[var(--foreground)]">
            Fleet Dashboard
          </h1>
          <p className="font-secondary text-[14px] font-normal text-[var(--muted-foreground)]">
            Manage your rovers and track bookings
          </p>
        </div>

        {/* Stats Cards */}
        <div className="flex gap-4">
          {statsCards.map((card) => (
            <StatCard key={card.label} label={card.label} value={card.value} />
          ))}
        </div>

        {/* Table Section */}
        <div className="flex flex-1 flex-col gap-4 overflow-hidden">
          <h2 className="font-body text-[18px] font-semibold text-[var(--foreground)]">
            Available Rovers for Rent
          </h2>
          <DataTable rows={roverData} />
        </div>
      </main>
    </div>
  );
}
