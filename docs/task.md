# Task Tracker: CEO Dashboard Yến Việt

## Phase 1: Project Setup
- [x] Initialize Vite + React project
- [x] Install all dependencies
- [x] Configure TailwindCSS with brand theme
- [x] Set up Firebase config
- [x] Set up project structure (folders)

## Phase 2: Authentication & Layout
- [x] AuthContext (Firebase Auth + Google Sign-In)
- [x] LoginPage
- [x] ProtectedRoute
- [x] Layout (shell)
- [x] Sidebar (8 layers navigation)
- [x] Header (search, user, notifications)

## Phase 3: Shared UI Components
- [x] KpiCard (with trend indicators)
- [x] ChartCard
- [x] SkeletonLoader
- [x] AlertBadge
- [x] DataTable

## Phase 4: Dashboard Pages
- [x] Layer 1: Executive Overview
- [x] Layer 2: Sales & Trade Marketing (with 5 sub-tabs)
- [x] Layer 3: Marketing
- [x] Layer 4: Finance
- [x] Layer 5: Supply Chain & Quality
- [x] Layer 6: Procurement
- [x] Layer 7: Human Resources
- [x] Layer 8: Legal & Corporate Affairs

## Phase 5: Data & Real-time
- [x] Firestore hooks (useFirestoreCollection)
- [x] Mock data generators (all 8 layers)
- [x] Real-time onSnapshot integration with fallback

## Phase 6: Polish & Verify
- [x] Dev server running (http://127.0.0.1:5173/)
- [x] Toast notifications (react-toastify)
- [x] Loading skeletons integration
- [x] Save draft to 3.DRAFT
- [x] Create walkthrough

## Phase 7: Upgrades & Adjustments
- [ ] Implement LanguageContext and Theme/Time settings in ThemeContext
- [ ] Implement two-level time dropdown filter in Header
- [ ] Implement EN/VI translations across all layers
- [ ] Implement Settings page with role management & db connection
- [ ] Update Executive Overview (composed chart, absolute channel chart, cross-dept KPIs)
- [ ] Update Sales & Trade MKT (market share, region/NPP filter in GT, account filter in MT, Away from Home / KA tab)
- [ ] Update Marketing, Finance, Supply Chain, Procurement, HR (reorder KPIs & add sub-tabs)
- [ ] Verify HMR, console logs, and tooltips (explicit years)
