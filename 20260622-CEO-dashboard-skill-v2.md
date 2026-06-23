---
name: YenViet-CEO-Dashboard-Builder
description: Hướng dẫn chuyên sâu để Agent khởi tạo và phát triển Yến Việt / Sunext CEO Dashboard với React, Vite, Tailwind CSS, Recharts, bộ lọc phân cấp (cascading), và thiết kế Responsive nâng cao cho thiết bị di động (vuốt chạm, hover sidebar).
---

# SKILL: Yến Việt / Sunext CEO Dashboard Builder (dashboard-skill) - Version 2

Kỹ năng này cung cấp bộ "kiến thức lõi", boilerplate và các phương pháp nâng cao để khởi tạo, tối ưu hóa giao diện di động (Mobile) và xử lý logic bộ lọc phân cấp đa chiều cho Dashboard.

---

## 1. MỤC TIÊU CỦA SKILL
- Giúp Agent hiểu cấu trúc thư mục và quy chuẩn thiết kế của Dashboard.
- Hướng dẫn triển khai bộ lọc phân cấp (Cascading Dropdowns) từ cấp Sản phẩm đến cấp Kênh phân phối.
- Cung cấp giải pháp tối ưu hóa di động nâng cao: tự động ẩn/hiện, vuốt chạm (swipe gestures), sidebar tự co giãn (hover-expansion) và giao diện co giãn theo dòng.
- Đóng gói kiến thức tái cấu trúc thương hiệu (Rebranding).

---

## 2. QUY CHUẨN UI/UX VÀ MÀU SẮC (CSS VARIABLES)

Tất cả màu sắc phải tuân thủ biến CSS đã thiết lập trong `index.css`.
Màu nền hệ thống mặc định là Dark Theme.

```css
/* src/index.css */
:root {
  --color-teal-dark: #007979;
  --color-teal-light: #24B1B1;
  --color-sky-brand: #39B1D1;
  --color-amber-brand: #E89951;
  --color-red-alert: #FF6060;
  
  --color-surface: #0F1923;
  --color-surface-card: #162230;
  --color-border-subtle: #1E3348;
  --color-text-primary: #F1F5F9;
  --color-text-muted: #64748B;
}
```
**Quy chuẩn thương hiệu:**
- **Sunext Logo / Brand**: Sử dụng gradient màu cam đất/hổ phách: `from-orange-500 to-amber-500` hoặc logo hình ảnh tại `src/assets/Sunext_logo.jpg`.
- **Yến Việt Logo / Brand**: Sử dụng gradient đỏ chuẩn: `from-red-600 to-red-500`.
- Bảng màu biểu đồ (Recharts): `#4BB8FA` (Sky Blue), `#24B1B1` (Teal), `#9FA1FF` (Purple), `#E89951` (Amber), `#F43F5E` (Rose).

---

## 3. BOILERPLATE: COMPONENT CỐT LÕI RESPONSIVE

### 3.1. KpiCard (Thẻ hiển thị chỉ số)
Thẻ này đảm bảo kích thước text và padding tự động co giãn theo thiết bị (Mobile vs Desktop) để tránh bị tràn chữ khi hiển thị nhiều cột trên màn hình hẹp.

```jsx
import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function KpiCard({ label, value, unit, change, trend, status, className = '' }) {
  const trendColor = trend === 'up' ? 'text-positive' : trend === 'down' ? 'text-negative' : 'text-text-muted';
  const statusBorder = status === 'warning' ? 'border-l-red-alert' : status === 'good' ? 'border-l-positive' : 'border-l-teal-dark';

  return (
    <div className={`bg-surface-card rounded-xl p-3 sm:p-5 border border-border-subtle border-l-4 ${statusBorder} hover:bg-surface-hover transition-all duration-200 ${className}`}>
      <p className="text-text-secondary text-[10px] sm:text-xs font-medium uppercase tracking-wider mb-2">{label}</p>
      <div className="flex items-end gap-2">
        <span className="text-xl sm:text-2xl font-bold text-text-primary">
          {typeof value === 'number' ? value.toLocaleString() : value}
        </span>
        {unit && <span className="text-text-muted text-xs sm:text-sm mb-0.5">{unit}</span>}
      </div>
      {change !== undefined ? (
        <div className={`flex items-center gap-1 mt-2 text-sm ${trendColor}`}>
          {trend === 'up' ? <TrendingUp size={14} /> : trend === 'down' ? <TrendingDown size={14} /> : <Minus size={14} />}
          <span className="font-medium">{change > 0 ? '+' : ''}{change}%</span>
          <span className="text-text-muted text-xs ml-1">vs LY</span>
        </div>
      ) : (
        <div className="h-5 mt-2"></div>
      )}
    </div>
  );
}
```

---

## 4. LOGIC BỘ LỌC PHÂN CẤP (CASCADING FILTERS)

Khi xử lý lọc đa cấp (ví dụ: Vùng miền -> Nhà Phân Phối -> Quản lý Vùng (ASM) -> Giám sát (SS) -> Nhân viên (SM)), Agent phải viết hàm lấy danh sách tùy chọn động dựa trên giá trị đã chọn ở cấp cha và tự động reset các cấp con về `['all']`.

```javascript
// Hàm cập nhật filter phân cấp
const updateFilter = (level, valueArray) => {
  const levels = ['region', 'npp', 'asm', 'ss', 'sm'];
  const levelIndex = levels.indexOf(level);

  setFilters(prev => {
    const next = { ...prev };
    next[level] = valueArray;

    // Tự động reset toàn bộ các cấp con phía dưới về ['all']
    for (let i = levelIndex + 1; i < levels.length; i++) {
      next[levels[i]] = ['all'];
    }
    return next;
  });
};
```

---

## 5. THIẾT KẾ RESPONSIVE CHO THIẾT BỊ DI ĐỘNG

### 5.1. Header tự co giãn theo dòng
Thay vì ép cứng chiều cao `h-16` làm vỡ layout trên mobile, sử dụng `min-h-[4rem] h-auto md:h-16 py-2 md:py-0` phối hợp `flex-col md:flex-row`.
- Tách làm 2 phần: Dòng trên là thanh Điều hướng & Người dùng; Dòng dưới là dải Bộ lọc thời gian.
- Loại bỏ các nút không cần thiết trên mobile (như nút "Cả năm") để dồn các bộ lọc Năm, Quý, Tháng, Ngày lên cùng một hàng nằm ngang.

### 5.2. Sidebar co giãn khi Hover (Laptop) và ẩn sâu kèm vuốt chạm (Mobile)

#### A. Cấu trúc Layout.jsx hỗ trợ Sidebar:
Sử dụng `peer` và `peer-hover` để đẩy nội dung giao diện chính sang phải khi Sidebar mở rộng ở màn hình Desktop, đồng thời dùng các thuộc tính ẩn triệt để (`pointer-events-none opacity-0 invisible`) và lắng nghe sự kiện Vuốt Chạm (`Touch Events`) trên Mobile.

```jsx
// src/components/Layout.jsx
import React, { useState } from 'react';
import Sidebar from './Sidebar';

export default function Layout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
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

    // Vuốt từ mép trái (x < 60) sang phải để mở Sidebar trên mobile
    if (isRightSwipe && touchStart < 60) setMobileOpen(true);
    // Vuốt từ phải sang trái để đóng
    if (isLeftSwipe && mobileOpen) setMobileOpen(false);
  };

  return (
    <div 
      className="min-h-screen bg-surface"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Desktop Sidebar Wrapper - Sử dụng class peer để đẩy Main Content */}
      <div className="hidden lg:block peer">
        <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      </div>

      {/* Mobile Sidebar Wrapper - Cần set cứng w-[68px] để thuộc tính translate-x hoạt động chính xác */}
      <div className={`lg:hidden fixed z-40 transition-all duration-300 ${mobileOpen ? 'translate-x-0 w-[68px] hover:w-[240px] opacity-100' : '-translate-x-full w-[68px] pointer-events-none opacity-0 invisible'}`}>
        <Sidebar collapsed={true} onToggle={() => setMobileOpen(false)} />
      </div>

      {/* Main Content - Tự dịch sang phải khi hover sidebar bằng peer-hover */}
      <div className={`transition-all duration-300 ${collapsed ? 'lg:ml-[68px] peer-hover:lg:ml-[240px]' : 'lg:ml-[240px]'}`}>
        <main className="p-2 sm:p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
```

#### B. Component Sidebar.jsx với hiệu ứng Hover:
Sử dụng class `group/sidebar` và các lớp `hidden group-hover/sidebar:inline` để ẩn chữ mặc định và chỉ hiển thị khi rê chuột vào Sidebar. Trên mobile, khi người dùng click chọn tab xong, Sidebar sẽ gọi `onToggle` để tự động thu hồi/đóng ẩn menu.

```jsx
// src/components/Sidebar.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Sidebar({ collapsed, onToggle }) {
  const handleNavClick = () => {
    if (window.innerWidth < 1024) {
      onToggle(); // Tự động đóng sidebar drawer trên thiết bị di động sau khi chọn tab
    }
  };

  return (
    <aside className={`fixed top-0 left-0 h-screen z-40 bg-surface-card border-r border-border-subtle flex flex-col transition-all duration-300 group/sidebar ${collapsed ? 'w-[68px] hover:w-[240px]' : 'w-[240px]'}`}>
      <div className="flex items-center gap-3 px-4 h-16 border-b border-border-subtle shrink-0">
        <img src={logoUrl} alt="Logo" className="w-9 h-9 object-contain" />
        <div className={`overflow-hidden ${collapsed ? 'hidden group-hover/sidebar:block' : 'block'}`}>
          <span className="text-sm font-bold text-text-primary">Sunext</span>
        </div>
      </div>

      <nav className="flex-1 py-3 overflow-y-auto">
        {filteredNavItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={handleNavClick}
            className="..."
          >
            <item.icon size={18} />
            <span className={`truncate ${collapsed ? 'hidden group-hover/sidebar:inline' : 'inline'}`}>
              {item.label}
            </span>
          </NavLink>
        ))}
      </nav>

      {/* Ẩn nút chevron thu gọn trên mobile */}
      <button className={`p-2.5 ${collapsed ? 'lg:flex hidden' : 'flex'}`} onClick={onToggle}>
        ...
      </button>
    </aside>
  );
}
```

---

## 6. LƯU Ý VỀ AN TOÀN VÀ ĐỒ BỘ HÓA
1. **Tránh lỗi đè giao diện**: Luôn gán chiều rộng rõ ràng cho các phần tử cha dùng hiệu ứng dịch chuyển `translate-x`, tránh thiết kế trôi tự do trên thiết bị di động.
2. **Tránh lỗi cắt dropdown (clipping)**: Không gán `overflow-x-auto` cho container cha chứa dropdown menu tuyệt đối nếu muốn nó trượt ra ngoài rìa. Thay vào đó hãy dùng `flex flex-wrap` để tự xếp dòng.
3. **Cập nhật LocalStorage**: Khi thực hiện Rebranding toàn cục (ví dụ Yến Việt sang Sunext), hãy đảm bảo thay thế hoặc lọc các chuỗi lưu trong bộ nhớ tạm (localStorage) của người dùng để tránh hiển thị tên nhãn cũ.
