import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import LoginPage from './pages/LoginPage';
import ExecutiveOverview from './pages/ExecutiveOverview';
import SalesTradeMarketing from './pages/SalesTradeMarketing';
import Marketing from './pages/Marketing';
import Finance from './pages/Finance';
import SupplyChainQuality from './pages/SupplyChainQuality';
import HumanResources from './pages/HumanResources';
import LegalAffairs from './pages/LegalAffairs';
import ProductionOperation from './pages/ProductionOperation';
import Settings from './pages/Settings';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<ExecutiveOverview />} />
            <Route path="sales" element={<SalesTradeMarketing />} />
            <Route path="marketing" element={<Marketing />} />
            <Route path="finance" element={<Finance />} />
            <Route path="supply-chain" element={<SupplyChainQuality />} />
            <Route path="production" element={<ProductionOperation />} />
            <Route path="hr" element={<HumanResources />} />
            <Route path="legal" element={<LegalAffairs />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
    </AuthProvider>
    </ThemeProvider>
  );
}
