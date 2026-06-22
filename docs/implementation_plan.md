# Implementation Plan: CEO Dashboard Upgrades & Detailed Analytics

This plan outlines the implementation details for upgrading the Yến Việt CEO Dashboard to support multi-language toggle (EN/VI), detailed Month/Quarter/Year dropdown selections, year-on-year tooltip corrections, a settings page, and specific KPI/chart adjustments for Executive Overview and all 8 departmental layers.

---

## User Review Required

> [!IMPORTANT]
> 1. **Data Granularity:** The new filters (e.g. region-specific GT sales, account-specific MT sales, category-specific marketing) will run on mock data seeded into `mockData.json`. Please confirm if the mock structure and values match your expectations.
> 2. **Translation Scope:** We will translate all UI text (headers, tabs, labels, chart legends, tooltips) dynamically based on the EN/VI toggle.
> 3. **Settings Actions:** The Settings tab will include mock role permissions, mock DB connection configurations, and a simulated database seed/reset button.

---

## Proposed Changes

### 1. Global State & Contexts

#### [MODIFY] [ThemeContext.jsx](file:///Users/vivianvo/Library/CloudStorage/GoogleDrive-thuyhtvo@gmail.com/My%20Drive/AI%20understanding/AI%20Work%20space/Projects%20&%20Clients/Y%E1%BA%BFn%20Vi%E1%BB%87t/Yen%20Viet%20dashboard/yenviet-ceo-dashboard/src/contexts/ThemeContext.jsx)
- Rename or expand to support:
  - `language`: `'en'` or `'vi'`
  - `timePeriod`: `'Month'`, `'Quarter'`, `'Year'`
  - `timeValue`: selected month (e.g. `'2026-05'`), quarter (e.g. `'2026-Q2'`), or year (e.g. `'2026'`)
- Provide translations dictionary helper.

---

### 2. Layout & UI Controls

#### [MODIFY] [Header.jsx](file:///Users/vivianvo/Library/CloudStorage/GoogleDrive-thuyhtvo@gmail.com/My%20Drive/AI%20understanding/AI%20Work%20space/Projects%20&%20Clients/Y%E1%BA%BFn%20Vi%E1%BB%87t/Yen%20Viet%20dashboard/yenviet-ceo-dashboard/src/components/Header.jsx)
- Add language switcher toggle `EN / VI` next to notifications.
- Transform the time filter into a two-level control:
  1. Buttons to select **Period Type** (Month, Quarter, Year).
  2. A dropdown select box next to it to choose the **Specific Value**:
     - Months: `Jan 2026` to `Dec 2026` (and historical 2023-2025).
     - Quarters: `Q1 2026` to `Q4 2026` (and historical 2023-2025).
     - Years: `2023`, `2024`, `2025`, `2026`.

#### [MODIFY] [Sidebar.jsx](file:///Users/vivianvo/Library/CloudStorage/GoogleDrive-thuyhtvo@gmail.com/My%20Drive/AI%20understanding/AI%20Work%20space/Projects%20&%20Clients/Y%E1%BA%BFn%20Vi%E1%BB%87t/Yen%20Viet%20dashboard/yenviet-ceo-dashboard/src/components/Sidebar.jsx)
- Translate navigation labels.
- Add a new **Settings** tab at the bottom above the theme toggle.

---

### 3. Page Adjustments & Additions

#### [NEW] [Settings.jsx](file:///Users/vivianvo/Library/CloudStorage/GoogleDrive-thuyhtvo@gmail.com/My%20Drive/AI%20understanding/AI%20Work%20space/Projects%20&%20Clients/Y%E1%BA%BFn%20Vi%E1%BB%87t/Yen%20Viet%20dashboard/yenviet-ceo-dashboard/src/pages/Settings.jsx)
- Form control for Role Management (CEO, CFO, Sales Director) which adjusts the visible layers.
- Database settings placeholders (Firestore Project ID, Connection State).
- Button to reset mock data.

#### [MODIFY] [ExecutiveOverview.jsx](file:///Users/vivianvo/Library/CloudStorage/GoogleDrive-thuyhtvo@gmail.com/My%20Drive/AI%20understanding/AI%20Work%20space/Projects%20&%20Clients/Y%E1%BA%BFn%20Vi%E1%BB%87t/Yen%20Viet%20dashboard/yenviet-ceo-dashboard/src/pages/ExecutiveOverview.jsx)
- **Revenue Trend:** Reconfigure to `ComposedChart` showing monthly revenue as Bars and growth % as a Line.
- **Revenue by Channel:** Add a secondary `BarChart` showing absolute revenue in B VND.
- **Cross-Dept KPIs:** Add a grid displaying 2 main KPIs for each of the 8 other departments.

#### [MODIFY] [SalesTradeMarketing.jsx](file:///Users/vivianvo/Library/CloudStorage/GoogleDrive-thuyhtvo@gmail.com/My%20Drive/AI%20understanding/AI%20Work%20space/Projects%20&%20Clients/Y%E1%BA%BFn%20Vi%E1%BB%87t/Yen%20Viet%20dashboard/yenviet-ceo-dashboard/src/pages/SalesTradeMarketing.jsx)
- **Overview:** Add `Market Share` KPI card.
- **GT:** Add region dropdown selection (Mekong, South, Central, North). Clicking region reveals detailed regional KPIs and lists of NPPs (distributors).
- **MT:** Add Account selection dropdown (Aeon, BHX, WinMart, Mega, Kingfood, GS25, 7-Eleven, Ministop). Move OSA to "In-Store Metrics". Split Revenue by Account into sub-tabs (HPM, SPM, Minimart, CVS, Others).
- **New sub-tab:** "Away from Home / KA".

#### [MODIFY] [Marketing.jsx](file:///Users/vivianvo/Library/CloudStorage/GoogleDrive-thuyhtvo@gmail.com/My%20Drive/AI%20understanding/AI%20Work%20space/Projects%20&%20Clients/Y%E1%BA%BFn%20Vi%E1%BB%87t/Yen%20Viet%20dashboard/yenviet-ceo-dashboard/src/pages/Marketing.jsx)
- Reorder KPIs (move awareness & brand power cards up).
- Add sub-tab/view to toggle detailed KPIs by Category/Brand.

#### [MODIFY] [Finance.jsx](file:///Users/vivianvo/Library/CloudStorage/GoogleDrive-thuyhtvo@gmail.com/My%20Drive/AI%20understanding/AI%20Work%20space/Projects%20&%20Clients/Y%E1%BA%BFn%20Vi%E1%BB%87t/Yen%20Viet%20dashboard/yenviet-ceo-dashboard/src/pages/Finance.jsx)
- Add segment filters (GT, MT, ECOM, KA) to filter finance metrics.

#### [MODIFY] [SupplyChainQuality.jsx](file:///Users/vivianvo/Library/CloudStorage/GoogleDrive-thuyhtvo@gmail.com/My%20Drive/AI%20understanding/AI%20Work%20space/Projects%20&%20Clients/Y%E1%BA%BFn%20Vi%E1%BB%87t/Yen%20Viet%20dashboard/yenviet-ceo-dashboard/src/pages/SupplyChainQuality.jsx)
- Reorder KPIs (Forecast error, slow moving metrics up).

#### [MODIFY] [Procurement.jsx](file:///Users/vivianvo/Library/CloudStorage/GoogleDrive-thuyhtvo@gmail.com/My%20Drive/AI%20understanding/AI%20Work%20space/Projects%20&%20Clients/Y%E1%BA%BFn%20Vi%E1%BB%87t/Yen%20Viet%20dashboard/yenviet-ceo-dashboard/src/pages/Procurement.jsx)
- Reorder KPIs (Lead time, OTIF, defect rates up).

#### [MODIFY] [HumanResources.jsx](file:///Users/vivianvo/Library/CloudStorage/GoogleDrive-thuyhtvo@gmail.com/My%20Drive/AI%20understanding/AI%20Work%20space/Projects%20&%20Clients/Y%E1%BA%BFn%20Vi%E1%BB%87t/Yen%20Viet%20dashboard/yenviet-ceo-dashboard/src/pages/HumanResources.jsx)
- Reorder KPIs (turnover, time to fill, visit adherence up).

---

### 4. Routing & Data Seed

#### [MODIFY] [App.jsx](file:///Users/vivianvo/Library/CloudStorage/GoogleDrive-thuyhtvo@gmail.com/My%20Drive/AI%20understanding/AI%20Work%20space/Projects%20&%20Clients/Y%E1%BA%BFn%20Vi%E1%BB%87t/Yen%20Viet%20dashboard/yenviet-ceo-dashboard/src/App.jsx)
- Register `/settings` route.

#### [MODIFY] [mockData.json](file:///Users/vivianvo/Library/CloudStorage/GoogleDrive-thuyhtvo@gmail.com/My%20Drive/AI%20understanding/AI%20Work%20space/Projects%20&%20Clients/Y%E1%BA%BFn%20Vi%E1%BB%87t/Yen%20Viet%20dashboard/yenviet-ceo-dashboard/mockData.json)
- Add detailed regional/account tables and nested categories.
- Update Recharts data items to explicitly include `year` fields (e.g. `2025`, `2026`) for tooltip renderings.

---

## Verification Plan

### Automated/Manual Tests
- Click EN/VI language switch and confirm all page texts instantly translate.
- Expand time dropdown and confirm proper items appear (Months 1-12, Quarters 1-4, Years 2023-2026).
- Hover over Year-on-Year chart items and verify tooltips show explicit year numbers.
- Confirm Settings page alters visible layers depending on role.
