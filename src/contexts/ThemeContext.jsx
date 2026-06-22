import { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext(null);

const dictionary = {
  en: {
    // Sidebar
    'Executive Overview': 'Executive Overview',
    'Sales & Trade MKT': 'Sales & Trade MKT',
    'Marketing': 'Marketing',
    'Finance': 'Finance',
    'Supply Chain': 'Supply Chain',
    'Procurement': 'Procurement',
    'Manufacturing': 'Manufacturing',
    'Human Resources': 'Human Resources',
    'Legal & Affairs': 'Legal & Affairs',
    'Settings': 'Settings',
    
    // Header & Common
    'Search KPIs...': 'Search KPIs...',
    'Month': 'Month',
    'Quarter': 'Quarter',
    'Year': 'Year',
    'Last updated: just now': 'Last updated: just now',
    'Logged in with Demo Account!': 'Logged in with Demo Account!',
    'Signed in with Google!': 'Signed in with Google!',
    'Sign in with Google': 'Sign in with Google',
    'Authorized personnel only. All access is logged.': 'Authorized personnel only. All access is logged.',
    'Yến Việt Executive Intelligence Platform': 'Yến Việt Executive Intelligence Platform',
    
    // Executive Overview Page
    'Real-time business health at a glance': 'Real-time business health at a glance',
    'Active Alerts': 'Active Alerts',
    'Revenue Trend': 'Revenue Trend',
    'Revenue by Channel': 'Revenue by Channel',
    'Monthly Growth vs Target': 'Monthly Growth vs Target',
    'Actual (%) vs Target (15%)': 'Actual (%) vs Target (15%)',
    'Actual (%) vs Target (94%)': 'Actual (%) vs Target (94%)',
    'Distribution (%)': 'Distribution (%)',
    'Absolute Value (B VND)': 'Absolute Value (B VND)',
    'Active Alerts Details': 'Active Alerts Details',
    'Department KPIs Quick View': 'Department KPIs Quick View',
    
    // Sales Page
    'Market Share': 'Market Share',
    'Overview': 'Overview',
    'Away from Home / KA': 'Away from Home / KA',
    'Select Region': 'Select Region',
    'Select Account': 'Select Account',
    'In-store metrics': 'In-store metrics',
    'Revenue by Account Segment': 'Revenue by Account Segment',
    'Distributors (NPP) performance': 'Distributors (NPP) performance',
    'OSA (On-Shelf Availability)': 'OSA (On-Shelf Availability)',
    'SOS (Share of Shelf)': 'SOS (Share of Shelf)',
    'Total Revenue': 'Total Revenue',
    'vs Target': 'vs Target',
    'vs LY': 'vs LY',
    'GT Net Sales': 'GT Net Sales',
    'MT Net Sales': 'MT Net Sales',
    'Coverage': 'Coverage',
    'Active Selling Outlet': 'Active Selling Outlet',
    'SKU / Bill': 'SKU / Bill',
    'Bill / Day': 'Bill / Day',
    'Numeric Distribution (ND)': 'Numeric Distribution (ND)',
    'Weighted Distribution (WD)': 'Weighted Distribution (WD)',
    'New Outlets': 'New Outlets',
    'Must-Sell SKU Compliance': 'Must-Sell SKU Compliance',
    'Visit / Day': 'Visit / Day',
    'Strike Rate': 'Strike Rate',
    'Channel Contribution by Area': 'Channel Contribution by Area',
    'SAMBC Score': 'SAMBC Score',
    'OTIF': 'OTIF',
    'Perfect Store': 'Perfect Store',
    'POSM Count': 'POSM Count',
    'Display Count': 'Display Count',
    'Display Audit': 'Display Audit',
    'Active Accounts': 'Active Accounts',
    'Average Order Value': 'Average Order Value',
    'Away from Home / KA Net Sales': 'Away from Home / KA Net Sales',
    
    // Marketing Page
    'Brand Awareness': 'Brand Awareness',
    'TOM Awareness': 'TOM Awareness',
    'Brand Sentiment': 'Brand Sentiment',
    'Brand Equity': 'Brand Equity',
    'Brand Penetration': 'Brand Penetration',
    'Brand Power Index': 'Brand Power Index',
    'Marketing ROI': 'Marketing ROI',
    'CAC': 'CAC',
    'CLV': 'CLV',
    'Share of Voice': 'Share of Voice',
    'Share of Search': 'Share of Search',
    'Category / Brand KPIs': 'Category / Brand KPIs',
    
    // Finance Page
    'Gross Margin': 'Gross Margin',
    'Net Margin': 'Net Margin',
    'Gross Profit': 'Gross Profit',
    'Net Profit': 'Net Profit',
    'EBIT': 'EBIT',
    'EBITDA': 'EBITDA',
    'Cash Flow': 'Cash Flow',
    'CCC': 'CCC',
    'AR Outstanding': 'AR Outstanding',
    'AP Outstanding': 'AP Outstanding',
    
    // Supply Chain Page
    'Forecast Accuracy': 'Forecast Accuracy',
    'Forecast Error': 'Forecast Error',
    'Near-Expiry Inv.': 'Near-Expiry Inv.',
    'OTD Rate': 'OTD Rate',
    'Quality Defect': 'Quality Defect',
    'Slow-Moving %': 'Slow-Moving %',
    'Slow-Moving Value': 'Slow-Moving Value',
    'Complaint Rate': 'Complaint Rate',
    
    // Procurement Page
    'Cost Saving': 'Cost Saving',
    'PPV': 'PPV',
    'Supplier Quality': 'Supplier Quality',
    'PO Accuracy': 'PO Accuracy',
    'Lead Time': 'Lead Time',
    'Defect Rate': 'Defect Rate',
    'Procurement ROI': 'Procurement ROI',
    
    // HR Page
    'Headcount': 'Headcount',
    'Turnover Rate': 'Turnover Rate',
    'Time to Fill': 'Time to Fill',
    'Labor Cost / Revenue': 'Labor Cost / Revenue',
    'Cost / Hire': 'Cost / Hire',
    'Training Spend': 'Training Spend',
    'Courses': 'Courses',
    // Sub-tabs
    'Accounting': 'Accounting',
    'FP&A': 'FP&A',
    'Treasury': 'Treasury',
    'AR/AP': 'AR/AP',
    'Internal control / Internal audit': 'Internal Control / Audit',
    'Demand Planning': 'Demand Planning',
    'Supply Planning': 'Supply Planning',
    'Logistic': 'Logistics',
    'Customer Service': 'Customer Service',
    'Production': 'Production',
    'Engineering / Maintenance': 'Engineering / Maintenance',
    'Quality Assurance (QA)': 'Quality Assurance (QA)',
    'Quality Control (QC)': 'Quality Control (QC)',
    'Production Planning': 'Production Planning',
    'Sustainability / ESG': 'Sustainability / ESG',
    'Talent Acquisition': 'Talent Acquisition',
    'C&B': 'C&B',
    'HRBP': 'HRBP',
    'Learning & Development': 'Learning & Development',
    'Adminstration': 'Administration',

    // Settings Page
    'Role Management': 'Role Management',
    'Database Settings': 'Database Settings',
    'Data Actions': 'Data Actions',
    'Reset mock data to default': 'Reset mock data to default',
    'Active Role': 'Active Role',
    'System Logs': 'System Logs',
    'Connection Status': 'Connection Status',
    'Connected': 'Connected'
  },
  vi: {
    // Sidebar
    'Executive Overview': 'Tổng quan điều hành',
    'Sales & Trade MKT': 'Sales & Trade MKT',
    'Marketing': 'Marketing & Thương hiệu',
    'Finance': 'Tài chính',
    'Supply Chain': 'Chuỗi cung ứng',
    'Procurement': 'Mua sắm',
    'Manufacturing': 'Sản xuất',
    'Human Resources': 'Nhân sự',
    'Legal & Affairs': 'Pháp lý & Đối ngoại',
    'Settings': 'Cài đặt',
    
    // Header & Common
    'Search KPIs...': 'Tìm kiếm chỉ số...',
    'Month': 'Tháng',
    'Quarter': 'Quý',
    'Year': 'Năm',
    'Last updated: just now': 'Cập nhật: Vừa xong',
    'Logged in with Demo Account!': 'Đăng nhập thành công với tài khoản Demo!',
    'Signed in with Google!': 'Đăng nhập thành công qua Google!',
    'Sign in with Google': 'Đăng nhập bằng Google',
    'Authorized personnel only. All access is logged.': 'Chỉ nhân viên được ủy quyền. Tất cả lượt truy cập được ghi nhật ký.',
    'Yến Việt Executive Intelligence Platform': 'Hệ thống Quản trị Điều hành Yến Việt',
    
    // Executive Overview Page
    'Real-time business health at a glance': 'Tổng quan sức khỏe doanh nghiệp thời gian thực',
    'Active Alerts': 'Cảnh báo kích hoạt',
    'Revenue Trend': 'Xu hướng doanh thu',
    'Revenue by Channel': 'Doanh thu theo kênh',
    'Monthly Growth vs Target': 'Tăng trưởng tháng so với mục tiêu',
    'Actual (%) vs Target (15%)': 'Thực tế (%) so với Mục tiêu (15%)',
    'Actual (%) vs Target (94%)': 'Thực tế (%) so với Mục tiêu (94%)',
    'Distribution (%)': 'Tỷ lệ phân bổ (%)',
    'Absolute Value (B VND)': 'Giá trị tuyệt đối (Tỷ VND)',
    'Active Alerts Details': 'Chi tiết cảnh báo kích hoạt',
    'Department KPIs Quick View': 'Xem nhanh KPIs các phòng ban',
    
    // Sales Page
    'Market Share': 'Thị phần',
    'Overview': 'Tổng quan',
    'Away from Home / KA': 'Khách hàng trọng điểm / KA',
    'Select Region': 'Chọn Vùng',
    'Select Account': 'Chọn Siêu thị / Chuỗi',
    'In-store metrics': 'Chỉ số tại điểm bán',
    'Revenue by Account Segment': 'Doanh số theo phân khúc chuỗi',
    'Distributors (NPP) performance': 'Hiệu suất Nhà phân phối (NPP)',
    'OSA (On-Shelf Availability)': 'OSA (Tỷ lệ có hàng trên kệ)',
    'SOS (Share of Shelf)': 'SOS (Tỷ lệ diện tích trưng bày kệ)',
    'Total Revenue': 'Tổng doanh thu',
    'vs Target': 'So với mục tiêu',
    'vs LY': 'So với cùng kỳ năm ngoái',
    'GT Net Sales': 'Doanh thu thuần kênh truyền thống (GT)',
    'MT Net Sales': 'Doanh thu thuần kênh hiện đại (MT)',
    'Coverage': 'Độ phủ điểm bán',
    'Active Selling Outlet': 'Điểm bán hoạt động (ASO)',
    'SKU / Bill': 'Số SKU trên mỗi đơn',
    'Bill / Day': 'Số đơn hàng mỗi ngày',
    'Numeric Distribution (ND)': 'Độ bao phủ số lượng (ND)',
    'Weighted Distribution (WD)': 'Độ bao phủ chất lượng (WD)',
    'New Outlets': 'Số điểm bán mới',
    'Must-Sell SKU Compliance': 'Độ tuân thủ bán SKU trọng tâm',
    'Visit / Day': 'Số cuộc viếng thăm / ngày',
    'Strike Rate': 'Tỷ lệ chốt đơn thành công',
    'Channel Contribution by Area': 'Đóng góp doanh số theo khu vực',
    'SAMBC Score': 'Điểm đánh giá SAMBC',
    'OTIF': 'Tỷ lệ giao hàng đúng hạn đầy đủ (OTIF)',
    'Perfect Store': 'Độ tuân thủ Cửa hàng hoàn hảo',
    'POSM Count': 'Số lượng vật phẩm POSM',
    'Display Count': 'Số điểm trưng bày phụ',
    'Display Audit': 'Điểm đánh giá trưng bày',
    'Active Accounts': 'Số tài khoản hoạt động',
    'Average Order Value': 'Giá trị đơn hàng trung bình',
    'Away from Home / KA Net Sales': 'Doanh số thuần kênh KA / Away from Home',

    // Marketing Page
    'Brand Awareness': 'Nhận diện thương hiệu',
    'TOM Awareness': 'Nhận diện đầu tiên (TOM)',
    'Brand Sentiment': 'Chỉ số cảm xúc thương hiệu',
    'Brand Equity': 'Tài sản thương hiệu',
    'Brand Penetration': 'Tỷ lệ thâm nhập thương hiệu',
    'Brand Power Index': 'Chỉ số sức mạnh thương hiệu',
    'Marketing ROI': 'Hiệu quả đầu tư Marketing (ROI)',
    'CAC': 'Chi phí thu hút khách hàng (CAC)',
    'CLV': 'Giá trị vòng đời khách hàng (CLV)',
    'Share of Voice': 'Mức độ hiện diện truyền thông (SOV)',
    'Share of Search': 'Tỷ lệ tìm kiếm (SOS)',
    'Category / Brand KPIs': 'Chỉ số KPIs theo Danh mục / Thương hiệu',

    // Finance Page
    'Gross Margin': 'Biên lợi nhuận gộp',
    'Net Margin': 'Biên lợi nhuận ròng',
    'Gross Profit': 'Lợi nhuận gộp',
    'Net Profit': 'Lợi nhuận ròng',
    'EBIT': 'Lợi nhuận trước thuế & lãi vay',
    'EBITDA': 'EBITDA (LN trước thuế, khấu hao)',
    'Cash Flow': 'Dòng tiền hoạt động',
    'CCC': 'Chu kỳ chuyển đổi tiền mặt (CCC)',
    'AR Outstanding': 'Phải thu khách hàng (AR)',
    'AP Outstanding': 'Phải trả nhà cung cấp (AP)',

    // Supply Chain Page
    'Forecast Accuracy': 'Độ chính xác dự báo',
    'Forecast Error': 'Sai số dự báo',
    'Near-Expiry Inv.': 'Hàng tồn cận date',
    'OTD Rate': 'Tỷ lệ giao hàng đúng hạn (OTD)',
    'Quality Defect': 'Tỷ lệ hàng lỗi QC',
    'Slow-Moving %': 'Tỷ lệ hàng chậm luân chuyển',
    'Slow-Moving Value': 'Giá trị hàng chậm luân chuyển',
    'Complaint Rate': 'Tỷ lệ khiếu nại chất lượng',

    // Procurement Page
    'Cost Saving': 'Tiết kiệm chi phí mua hàng',
    'PPV': 'Chênh lệch giá mua vật tư (PPV)',
    'Supplier Quality': 'Điểm chất lượng nhà cung cấp',
    'PO Accuracy': 'Độ chính xác đơn mua hàng (PO)',
    'Lead Time': 'Thời gian cung ứng (Lead Time)',
    'Defect Rate': 'Tỷ lệ hàng lỗi từ nhà cung cấp',
    'Procurement ROI': 'Hiệu suất đầu tư mua hàng (ROI)',

    // HR Page
    'Headcount': 'Tổng số nhân sự',
    'Turnover Rate': 'Tỷ lệ nghỉ việc',
    'Time to Fill': 'Thời gian tuyển dụng trung bình',
    'Labor Cost / Revenue': 'Chi phí nhân sự / Doanh thu',
    'Cost / Hire': 'Chi phí tuyển dụng mới',
    'Training Spend': 'Ngân sách đào tạo',
    'Courses': 'Số khóa học hoàn thành',
    'Visit Adherence': 'Độ tuân thủ viếng thăm của sales',

    // Sub-tabs
    'Accounting': 'Kế toán',
    'FP&A': 'Lập KH & PT Tài chính',
    'Treasury': 'Nguồn vốn',
    'AR/AP': 'Phải thu / Phải trả',
    'Internal control / Internal audit': 'Kiểm soát / Kiểm toán nội bộ',
    'Demand Planning': 'Dự báo nhu cầu',
    'Supply Planning': 'KH Cung ứng',
    'Logistic': 'Vận tải & Kho bãi',
    'Customer Service': 'Dịch vụ khách hàng',
    'Production': 'Sản xuất',
    'Engineering / Maintenance': 'Kỹ thuật / Bảo trì',
    'Quality Assurance (QA)': 'Đảm bảo chất lượng (QA)',
    'Quality Control (QC)': 'Kiểm soát chất lượng (QC)',
    'Production Planning': 'Kế hoạch sản xuất',
    'Sustainability / ESG': 'Phát triển bền vững / ESG',
    'Talent Acquisition': 'Tuyển dụng',
    'C&B': 'Lương thưởng (C&B)',
    'HRBP': 'Nhân sự đối tác (HRBP)',
    'Learning & Development': 'Đào tạo & Phát triển',
    'Adminstration': 'Hành chính',
  }
};

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('yenviet_theme') || 'dark';
  });
  const [timePeriod, setTimePeriod] = useState(() => {
    return localStorage.getItem('yenviet_time_period') || 'Month';
  });
  const [timeValue, setTimeValue] = useState(() => {
    return localStorage.getItem('yenviet_time_value') || '2026';
  });
  const [selectedQuarters, setSelectedQuarters] = useState(['all']);
  const [selectedMonths, setSelectedMonths] = useState(['all']);
  const [selectedDays, setSelectedDays] = useState(['all']);
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('yenviet_lang') || 'vi';
  });
  const [userRole, setUserRole] = useState(() => {
    return localStorage.getItem('yenviet_role') || 'CEO';
  });
  
  // Global Product Filter States
  const [productFilter, setProductFilter] = useState({
    category: ['all'],
    subCategory: ['all'],
    brand: ['all'],
    subBrand: ['all'],
    segment: ['all'],
    subSegment: ['all'],
    sku: ['all']
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
    } else {
      root.classList.remove('light');
    }
    localStorage.setItem('yenviet_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('yenviet_time_period', timePeriod);
    // Automatically reset value on period type change to keep dropdown correct
    if (timePeriod === 'Month') setTimeValue('2026-05');
    if (timePeriod === 'Quarter') setTimeValue('2026-Q2');
    if (timePeriod === 'Year') setTimeValue('2026');
  }, [timePeriod]);

  useEffect(() => {
    localStorage.setItem('yenviet_time_value', timeValue);
  }, [timeValue]);

  useEffect(() => {
    localStorage.setItem('yenviet_lang', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('yenviet_role', userRole);
  }, [userRole]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const t = (key) => {
    return dictionary[language]?.[key] || key;
  };

  return (
    <ThemeContext.Provider value={{ 
      theme, 
      isDark: theme === 'dark', 
      toggleTheme,
      timePeriod,
      setTimePeriod,
      timeValue,
      setTimeValue,
      selectedQuarters,
      setSelectedQuarters,
      selectedMonths,
      setSelectedMonths,
      selectedDays,
      setSelectedDays,
      language,
      setLanguage,
      productFilter,
      setProductFilter,
      t,
      userRole,
      setUserRole
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
};
