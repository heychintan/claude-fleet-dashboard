# Fleet Dashboard

A dark-themed fleet management dashboard built with **React** and **Tailwind CSS v4**, generated from a Pencil design file.

## Preview

The dashboard includes:

- **Sidebar** — Navigation with Material Symbols Sharp icons, user profile footer, and Lunaris branding
- **Stat Cards** — Available Rovers (24), Active Bookings (12), Total Revenue ($4,250)
- **Data Table** — Searchable rover listing with name, type, pricing, and availability status

## Tech Stack

- React (TSX)
- Tailwind CSS v4
- Google Fonts (JetBrains Mono, Inter, Geist)
- Material Symbols Sharp (icon font)

## Project Structure

```
fleet-dashboard/
├── globals.css                 # CSS variables, theme tokens, font utilities
├── layout.tsx                  # Root layout with font loading
├── FleetDashboard.tsx          # Main dashboard page
└── components/
    ├── LunarisLogo.tsx         # SVG star logo + brand text
    ├── Sidebar.tsx             # Navigation sidebar
    ├── StatCard.tsx            # Metric display card
    └── DataTable.tsx           # Searchable data table with pagination
```

## Theming

Supports light and dark themes via CSS variables. Apply the `dark` class to the root element to switch themes. All colors reference CSS custom properties for easy customization.
