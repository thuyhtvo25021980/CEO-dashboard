import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import GlobalProductFilter from './GlobalProductFilter';

export default function Layout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Swipe gesture handlers
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const minSwipeDistance = 50;

  const handleTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    // Open when swiping right starting near the left edge (x < 60)
    if (isRightSwipe && touchStart < 60) {
      setMobileOpen(true);
    }
    // Close when swiping left anywhere
    if (isLeftSwipe && mobileOpen) {
      setMobileOpen(false);
    }
  };

  return (
    <div 
      className="min-h-screen bg-surface"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar - hidden on mobile unless toggled */}
      <div className="hidden lg:block peer">
        <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      </div>
      <div className={`lg:hidden fixed z-40 transition-all duration-300 ${mobileOpen ? 'translate-x-0 w-[68px] hover:w-[240px] opacity-100' : '-translate-x-full w-[68px] pointer-events-none opacity-0 invisible'}`}>
        <Sidebar collapsed={true} onToggle={() => setMobileOpen(false)} />
      </div>

      {/* Main content */}
      <div className={`transition-all duration-300 ${collapsed ? 'lg:ml-[68px] peer-hover:lg:ml-[240px]' : 'lg:ml-[240px]'}`}>
        <Header onMenuToggle={() => setMobileOpen(!mobileOpen)} />
        <GlobalProductFilter />
        <main className="p-2 sm:p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
