import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, ShoppingCart, Megaphone, DollarSign,
  Truck, PackageSearch, Factory, Users, Scale, ChevronLeft, ChevronRight,
  Sun, Moon, Settings
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import logoUrl from '../assets/Sunext_logo.jpg';

const navItems = [
  { path: '/', label: 'Executive Overview', icon: LayoutDashboard },
  { path: '/sales', label: 'Sales & Trade MKT', icon: ShoppingCart },
  { path: '/marketing', label: 'Marketing', icon: Megaphone },
  { path: '/finance', label: 'Finance', icon: DollarSign },
  { path: '/supply-chain', label: 'Supply Chain', icon: Truck },
  { path: '/production', label: 'Manufacturing', icon: Factory },
  { path: '/hr', label: 'Human Resources', icon: Users },
  { path: '/legal', label: 'Legal & Affairs', icon: Scale },
  { path: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ collapsed, onToggle }) {
  const location = useLocation();
  const { isDark, toggleTheme, userRole, t } = useTheme();

  const handleNavClick = () => {
    if (window.innerWidth < 1024) {
      onToggle(); // Closes the drawer on mobile
    }
  };

  const filteredNavItems = navItems.filter(item => {
    if (item.path === '/settings' || item.path === '/') return true;
    if (userRole === 'CFO') {
      return item.path === '/finance';
    }
    if (userRole === 'Sales Director') {
      return item.path === '/sales' || item.path === '/marketing';
    }
    return true; // CEO sees all layers
  });

  return (
    <aside className={`fixed top-0 left-0 h-screen z-40 bg-surface-card border-r border-border-subtle flex flex-col transition-all duration-300 group/sidebar ${collapsed ? 'w-[68px] hover:w-[240px]' : 'w-[240px]'}`}>
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-border-subtle shrink-0">
        <div className="w-9 h-9 rounded-lg overflow-hidden flex items-center justify-center shrink-0 border border-border-subtle bg-white">
          <img src={logoUrl} alt="Sunext" className="w-full h-full object-contain" />
        </div>
        <div className={`overflow-hidden ${collapsed ? 'hidden group-hover/sidebar:block' : 'block'}`}>
          <p className="text-sm font-bold text-text-primary leading-tight">Sunext</p>
          <p className="text-[10px] text-text-muted">CEO Dashboard</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-3 overflow-y-auto">
        {filteredNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={handleNavClick}
              className={`flex items-center gap-3 mx-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group
                ${isActive
                  ? 'bg-teal-dark/15 text-teal-light border-l-2 border-teal-light'
                  : 'text-text-secondary hover:bg-surface-hover hover:text-text-primary border-l-2 border-transparent'
                }`}
            >
              <Icon size={18} className={`shrink-0 ${isActive ? 'text-teal-light' : 'text-text-muted group-hover:text-text-primary'}`} />
              <span className={`truncate ${collapsed ? 'hidden group-hover/sidebar:inline' : 'inline'}`}>{t(item.label)}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Theme toggle & Collapse toggle */}
      <div className="border-t border-border-subtle p-2 flex flex-col gap-1">
        <button
          onClick={toggleTheme}
          title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-text-secondary hover:bg-surface-hover hover:text-text-primary transition-all duration-150 group cursor-pointer mx-0`}
        >
          {isDark ? (
            <Sun size={18} className="text-text-muted group-hover:text-text-primary shrink-0" />
          ) : (
            <Moon size={18} className="text-text-muted group-hover:text-text-primary shrink-0" />
          )}
          <span className={`${collapsed ? 'hidden group-hover/sidebar:inline' : 'inline'}`}>{isDark ? t('Light Mode') : t('Dark Mode')}</span>
        </button>

        <button
          onClick={onToggle}
          className={`mx-0 p-2.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-hover transition-colors flex items-center justify-center cursor-pointer ${collapsed ? 'lg:flex hidden' : 'flex'}`}
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>
    </aside>
  );
}
