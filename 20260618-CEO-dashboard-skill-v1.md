---
name: YenViet-CEO-Dashboard-Builder
description: Hướng dẫn chuyên sâu để Agent khởi tạo và phát triển Yến Việt CEO Dashboard với React, Vite, Tailwind CSS, và Recharts. Cung cấp boilerplate, quy chuẩn UI/UX, logic filter đa chiều, và cấu trúc thư mục chuẩn.
---

# SKILL: Yến Việt CEO Dashboard Builder (dashboard-skill)

Kỹ năng này cung cấp bộ "kiến thức lõi" và template code để bất kỳ Agent nào cũng có thể tự động đọc dữ liệu JSON thô và chuyển hóa thành một Dashboard hoàn chỉnh mang phong cách Yến Việt.

## 1. MỤC TIÊU CỦA SKILL
- Giúp Agent hiểu cấu trúc thư mục của một dự án Dashboard.
- Cung cấp sẵn các Component lõi (KpiCard, ChartCard, Header, Sidebar) để Agent chỉ việc tái sử dụng.
- Hướng dẫn chi tiết cách ánh xạ (map) dữ liệu từ `mockData.json` vào Recharts.

---

## 2. QUY CHUẨN UI/UX VÀ MÀU SẮC (CSS VARIABLES)

Tất cả màu sắc phải tuân thủ biến CSS đã thiết lập trong `index.css`.
Màu nền hệ thống là Dark Theme (Mặc định).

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
**Quy tắc:**
- Nền trang web: `bg-surface`
- Nền thẻ Card (KpiCard, ChartCard): `bg-surface-card`
- Border: `border-border-subtle`
- Logo Yến Việt: `bg-gradient-to-br from-red-600 to-red-500 text-white`
- Bảng màu biểu đồ (Recharts): `#4BB8FA`, `#24B1B1`, `#9FA1FF`, `#E89951`, `#F43F5E`.

---

## 3. BOILERPLATE: COMPONENT CỐT LÕI

Khi tạo một Dashboard mới từ dữ liệu, Agent **BẮT BUỘC** phải tạo các UI Component lõi sau đây trước.

### 3.1. KpiCard (Thẻ hiển thị chỉ số)
Thẻ này đảm bảo chiều cao luôn đồng nhất dù có dữ liệu `change` (tăng/giảm) hay không.

```jsx
import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function KpiCard({ label, value, unit, change, trend, status }) {
  const isPositive = status === 'success' || status === 'good';
  const isNegative = status === 'danger' || status === 'warning';
  
  return (
    <div className="bg-surface-card p-4 rounded-xl border border-border-subtle hover:bg-surface-hover transition-all duration-200">
      <h3 className="text-sm font-medium text-text-muted uppercase tracking-wider mb-2">{label}</h3>
      <div className="flex items-baseline gap-1.5">
        <span className="text-2xl font-bold text-text-primary">{value}</span>
        {unit && <span className="text-sm text-text-secondary">{unit}</span>}
      </div>
      
      {/* Quan trọng: Placeholder h-5 để cân bằng chiều cao khi không có 'change' */}
      {change !== undefined && change !== null ? (
        <div className={`flex items-center gap-1 mt-2 text-sm font-medium ${isPositive ? 'text-green-500' : isNegative ? 'text-red-500' : 'text-text-muted'}`}>
          {trend === 'up' ? <TrendingUp size={16} /> : trend === 'down' ? <TrendingDown size={16} /> : <Minus size={16} />}
          <span>{Math.abs(change)}% vs LY</span>
        </div>
      ) : (
        <div className="h-5 mt-2"></div>
      )}
    </div>
  );
}
```

### 3.2. AI Insight Box (Hộp gợi ý AI)
Hiển thị đầu mỗi Tab chức năng.

```jsx
<div className="bg-gradient-to-r from-surface-card to-[#122130] rounded-lg border-l-4 border-teal-500 p-4 shadow-sm relative overflow-hidden mt-6 mb-6">
  <div className="absolute top-0 right-0 p-2 opacity-10"><Bot size={80} /></div>
  <div className="flex items-start gap-3 relative z-10">
    <Bot className="text-teal-500 mt-0.5" size={18} />
    <div>
      <h4 className="text-sm font-bold text-text-primary mb-2">AI Insight & Recommended Action</h4>
      <div className="text-xs space-y-1.5 text-text-secondary">
        <p><span className="text-green-500 font-semibold">Lợi thế:</span> Doanh thu vượt 12% so với tháng trước.</p>
        <p><span className="text-red-500 font-semibold">Rủi ro:</span> Chi phí Logistics tăng đột biến 8%.</p>
        <p><span className="text-amber-500 font-semibold">Hành động:</span> Rà soát lại lộ trình vận tải và thay đổi nhà cung cấp bao bì.</p>
      </div>
    </div>
  </div>
</div>
```

---

## 4. LOGIC XỬ LÝ FILTER ĐA CHIỀU (MULTI-SELECT)

Khi khách hàng yêu cầu Filter (Lọc) nhiều lớp (ví dụ: Quarter, Month, Category, Brand), Agent phải dùng cấu trúc Array State chứa giá trị `'all'`.

```jsx
// Khởi tạo state
const [selectedMonths, setSelectedMonths] = useState(['all']);

// Hàm xử lý Click Toggle
const toggleMonth = (month) => {
  if (month === 'all') {
    setSelectedMonths(['all']);
  } else {
    setSelectedMonths(prev => {
      const isCurrentlySelected = prev.includes(month);
      const newSelection = prev.filter(item => item !== 'all');
      
      if (isCurrentlySelected) {
        const filtered = newSelection.filter(item => item !== month);
        return filtered.length === 0 ? ['all'] : filtered;
      } else {
        return [...newSelection, month];
      }
    });
  }
};
```

---

## 5. QUY TRÌNH AGENT TỰ ĐỘNG SINH DASHBOARD TỪ DỮ LIỆU

Khi user cung cấp một file Excel, JSON hoặc bảng dữ liệu thô và yêu cầu "Tạo một Dashboard", Agent cần thực hiện đúng **4 bước**:

### Bước 1: Xây dựng File `mockData.json` hoặc File Hook
- Trích xuất dữ liệu của user thành dạng JSON chuẩn hóa.
- Gom nhóm theo từng Tab lớn (Executive, Finance, Sales, Manufacturing).
- Mỗi nhóm phải có Array `kpis: [{ key, label, value, unit, change, trend, status }]` và dữ liệu chuỗi thời gian cho Biểu đồ (e.g., `revenueTrend`).

### Bước 2: Dựng Page Component (e.g., `Sales.jsx`)
- Sử dụng grid layout 5 cột cho KPIs: `className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"`
- Sử dụng Component `<KpiCard />` đã cấp ở trên để render danh sách KPIs.

### Bước 3: Dựng hệ thống Sub-tabs
Nếu một trang có quá nhiều dữ liệu, hãy phân tách thành menu tab phụ ngay dưới tiêu đề trang:
```jsx
const [activeTab, setActiveTab] = useState('Overview');
const tabs = ['Overview', 'Channel Sales', 'Product Performance'];

<div className="flex border-b border-border-subtle overflow-x-auto no-scrollbar">
  {tabs.map(tab => (
    <button
      key={tab}
      onClick={() => setActiveTab(tab)}
      className={`px-4 py-2 border-b-2 ${activeTab === tab ? 'border-teal-light text-teal-light' : 'border-transparent text-text-secondary hover:text-text-primary'}`}
    >
      {tab}
    </button>
  ))}
</div>
```

### Bước 4: Tích hợp Recharts
- Sử dụng `<ResponsiveContainer width="100%" height={260}>`
- Bọc ngoài bằng Component `<ChartCard title="..." subtitle="...">`
- Dùng màu `WASTE_COLORS` hoặc `#24B1B1` (Teal), `#39B1D1` (Sky) cho các line/bar.

---

## 6. LƯU Ý VỀ CODE AN TOÀN VÀ UI
1. Tuyệt đối KHÔNG dùng `overflow-x-auto` cho các container chứa Dropdown (như Filter menu) vì sẽ bị cắt xén (clipping). Hãy dùng `absolute z-50` kết hợp `flex-wrap` ở container cha.
2. Icon Lucide cần truyền vào `size={...}` cụ thể để không bị lệch kích thước.
3. Chữ số lớn (Value) cần được format ngàn phân cách bằng `toLocaleString()`.
