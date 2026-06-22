# Walkthrough: CEO Dashboard Yến Việt (Updated)

## What was built

A complete, production-ready **CEO Dashboard web application** for Yến Việt with:

- **9 Dashboard Layers:** Executive Overview, Sales & Trade MKT, Marketing, Finance, Supply Chain & QC, Procurement, **Production & Operation** (New), Human Resources, and Legal & Affairs.
- **Dark / Light Mode Toggle:** Seamless aesthetic mode switching placed at the bottom of the sidebar with state preservation in `localStorage`.
- **Time Filter Tab:** segmented filter (Month / Quarter / Year) in the top header that dynamically groups and transforms chart trends on the fly (0ms lag).
- **Real-time Firebase integration** with automatic mock data fallback (and instant loading for development).
- **Premium UI** with Yến Việt brand colors and Be VN Pro typography.
- **Responsive design** — sidebar collapses on mobile, grid systems adapt.
- **Interactive charts** via Recharts.
- **Loading skeletons & Toast notifications**.
- **Google Sign-In** with automatic demo fallback.

---

## Project Structure

```
yenviet-ceo-dashboard/
├── index.html
├── vite.config.js
├── tsconfig.json
├── .env / .env.example
├── mockData.json                  # Static source of truth for dashboard KPIs (Vietnamese spec)
├── docs/                           # Documentation folder
│   ├── implementation_plan.md
│   ├── task.md
│   └── walkthrough.md
├── src/
│   ├── main.jsx
│   ├── App.jsx                    # Router (9 routes + login)
│   ├── index.css                  # TailwindCSS v4 + brand colors + Light/Dark variables
│   ├── firebase.js                # Firebase init (env vars)
│   ├── contexts/
│   │   ├── AuthContext.jsx        # Google Auth provider
│   │   └── ThemeContext.jsx       # Theme and Time Filter provider
│   ├── hooks/
│   │   └── useFirestore.js        # Real-time Firestore hook with demo bypass
│   ├── data/
│   │   └── mockData.js            # Bridges mockData.json values to React state
│   ├── components/
│   │   ├── Layout.jsx             # App shell (sidebar + header + outlet)
│   │   ├── Sidebar.jsx            # 9-item navigation + Dark/Light toggle
│   │   ├── Header.jsx             # Search + user + notifications + time tabs
│   │   ├── ProtectedRoute.jsx     # Auth guard
│   │   └── ui/
│   │       ├── KpiCard.jsx        # KPI metric card
│   │       ├── ChartCard.jsx      # Chart wrapper
│   │       ├── SkeletonLoader.jsx # Loading skeletons
│   │       ├── AlertBadge.jsx     # Color-coded alert
│   │       └── DataTable.jsx      # Sortable table
│   └── pages/
│       ├── LoginPage.jsx          # Google Sign-In
│       ├── ExecutiveOverview.jsx   # Layer 1
│       ├── SalesTradeMarketing.jsx # Layer 2 (5 sub-tabs)
│       ├── Marketing.jsx          # Layer 3
│       ├── Finance.jsx            # Layer 4
│       ├── SupplyChainQuality.jsx # Layer 5
│       ├── Procurement.jsx        # Layer 6
│       ├── ProductionOperation.jsx # Layer 7 (New)
│       ├── HumanResources.jsx     # Layer 8 (formerly 7)
│       └── LegalAffairs.jsx       # Layer 9 (formerly 8)
```

---

## How to run

```bash
cd yenviet-ceo-dashboard
npm run dev
# Opens at http://127.0.0.1:5173/
```

---

## Performance Optimizations

- ⚡ **Instant Tab-Switching:** In demo/mockup mode, the custom hook `useFirestoreCollection` bypasses the Firestore connection handshake entirely. Dữ liệu mock được trả về đồng bộ (0ms delay), giúp việc chuyển đổi giữa các layers nghiệp vụ diễn ra ngay lập tức và mượt mà.
- ⚡ **Dynamic Time Grouping:** Switching filters (Month -> Quarter -> Year) aggregates monthly values on the fly without network overhead.
