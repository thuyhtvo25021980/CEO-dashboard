import { useCallback, useState, Fragment, useMemo } from 'react';
import { ComposedChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useFirestoreCollection } from '../hooks/useFirestore';
import { mockSalesTradeMarketing } from '../data/mockData';
import KpiCard from '../components/ui/KpiCard';
import ChartCard from '../components/ui/ChartCard';
import DataTable from '../components/ui/DataTable';
import AiInsight from '../components/ui/AiInsight';
import SubTabs from '../components/ui/SubTabs';
import { SkeletonCard, SkeletonChart } from '../components/ui/SkeletonLoader';
import { useTheme } from '../contexts/ThemeContext';
import { MapPin, Building2, Store, Briefcase, Plus, Check, ChevronDown, ChevronRight } from 'lucide-react';

const COLORS = ['#4BB8FA', '#24B1B1', '#9FA1FF', '#E89951', '#F43F5E', '#AEE2FF'];

function MetricRow({ label, value, unit = '', extra }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-border-subtle/50 last:border-0">
      <span className="text-sm text-text-secondary">{label}</span>
      <div className="text-right">
        <span className="text-sm font-semibold text-text-primary">
          {typeof value === 'number' ? value.toLocaleString() : value}
          {unit && ` ${unit}`}
        </span>
        {extra && <span className="text-xs text-text-muted ml-2">{extra}</span>}
      </div>
    </div>
  );
}

function AccountFormatTable({ data, language }) {
  const [expanded, setExpanded] = useState({});
  const toggle = (idx) => setExpanded(prev => ({...prev, [idx]: !prev[idx]}));
  
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left">
        <thead>
          <tr className="border-b border-border-subtle text-text-muted font-medium text-xs uppercase">
            <th className="py-3 px-3">{language === 'vi' ? 'Account / Format' : 'Account / Format'}</th>
            <th className="py-3 px-3">{language === 'vi' ? 'Doanh số (Tỷ)' : 'Revenue (B)'}</th>
            <th className="py-3 px-3">{language === 'vi' ? 'Mục tiêu (Tỷ)' : 'Target (B)'}</th>
            <th className="py-3 px-3">OSA</th>
            <th className="py-3 px-3">SOS</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <Fragment key={idx}>
              <tr className="border-b border-border-subtle/50 hover:bg-surface-hover/50 cursor-pointer font-bold transition-colors" onClick={() => toggle(idx)}>
                <td className="py-3 px-3 flex items-center gap-2 text-text-primary">
                  {expanded[idx] ? <ChevronDown size={14}/> : <ChevronRight size={14}/>}
                  {row.accountName}
                </td>
                <td className="py-3 px-3 text-teal-light">{row.revenue}B</td>
                <td className="py-3 px-3 text-text-primary">{row.target}B</td>
                <td className="py-3 px-3 text-text-primary">{row.osa}</td>
                <td className="py-3 px-3 text-text-primary">{row.sos}</td>
              </tr>
              {expanded[idx] && row.formats.map((f, fIdx) => (
                <tr key={`${idx}-${fIdx}`} className="border-b border-border-subtle/30 bg-surface/30">
                  <td className="py-2 px-3 pl-8 text-text-secondary font-medium">{f.name}</td>
                  <td className="py-2 px-3 text-text-primary">{f.revenue}B</td>
                  <td className="py-2 px-3 text-text-secondary">{f.target}B</td>
                  <td className="py-2 px-3 text-text-secondary">{f.osa}</td>
                  <td className="py-2 px-3 text-text-secondary">{f.sos}</td>
                </tr>
              ))}
            </Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const getAiInsights = (tabIndex) => {
  switch(tabIndex) {
    case 1: return { adv: 'Hệ thống NPP duy trì độ phủ ND & WD ở mức cao, tăng trưởng tốt ở khu vực Mekong.', risk: 'Tỷ lệ đơn hàng thành công (Strike Rate) ở nhóm cửa hàng nhỏ lẻ có dấu hiệu chững lại.', action: 'Triển khai chương trình thi đua (Trade Contest) cho Salesmen tập trung vào SKU chiến lược để kích sale.' };
    case 2: return { adv: 'Tăng trưởng doanh thu từ nhóm siêu thị lớn (HPM) rất ấn tượng, đặc biệt tại thị trường miền Nam.', risk: 'Tỷ lệ đứt hàng (OOS) cục bộ tại hệ thống Mini-mart tăng vào cuối tuần.', action: 'Phối hợp với Supply Chain tối ưu lại lịch giao hàng (delivery schedule) cho kênh Mini-mart vào các ngày thứ 5.' };
    case 3: return { adv: 'Chi phí trên mỗi lượt mua (CPA) giảm mạnh nhờ tối ưu chiến dịch quảng cáo Livestream.', risk: 'Tỷ lệ hoàn hàng (Return rate) cao hơn mức trung bình ngành đối với ngành hàng đồ hộp.', action: 'Tăng cường chất lượng đóng gói, đồng thời tặng kèm mã giảm giá nhỏ cho lần mua sau để xoa dịu khách hàng.' };
    case 4: return { adv: 'Sản lượng tiêu thụ tại chuỗi nhà hàng - khách sạn (HoReCa) đang trong đà hồi phục mạnh mẽ.', risk: 'Chi phí trade-spend cho việc làm menu/bảng biển (POSM) đang vượt ngân sách dự kiến.', action: 'Chuyển đổi một phần ngân sách POSM sang các gói tài trợ trực tiếp cho đại lý đạt chỉ tiêu sản lượng.' };
    case 5: return { adv: 'Độ phủ ở các trạm dừng chân và canteen trường học đã đạt mục tiêu quý.', risk: 'Doanh số phụ thuộc quá nhiều vào một vài SKU giải khát cốt lõi, dễ bị ảnh hưởng bởi tính mùa vụ.', action: 'Đẩy mạnh chương trình combo sản phẩm để đa dạng hóa doanh thu.' };
    case 0:
    default: return { adv: 'Doanh thu mảng GT và ECOM duy trì mức độ tăng trưởng ổn định, hiệu suất bao phủ điểm bán GT rất tốt.', risk: 'Tỷ lệ bao phủ (Coverage) ở kênh MT đang giảm nhẹ do mức độ cạnh tranh gay gắt trên quầy kệ.', action: 'Tung các chương trình khuyến mãi chớp nhoáng (flash sales) và tăng chiết khấu thương mại ngắn hạn cho kênh MT để giành lại thị phần.' };
  }
};

export default function SalesTradeMarketing() {
  const { language, t, timeValue, productFilter } = useTheme();
  const { category: selectedCategory, subCategory: selectedSubCategory, brand: selectedBrand, subBrand: selectedSubBrand, segment: selectedVariant } = productFilter;
  const [tab, setTab] = useState(0);

  const currentYear = timeValue ? timeValue.substring(0, 4) : '2026';
  const prevYear = String(Number(currentYear) - 1);

  // GT States
  const [selectedRegion, setSelectedRegion] = useState('Total GT');
  const [selectedNPP, setSelectedNPP] = useState('all');
  const [selectedASM, setSelectedASM] = useState('all');
  const [selectedSS, setSelectedSS] = useState('all');
  const [selectedSM, setSelectedSM] = useState('all');
  
  // MT States
  const [selectedMtRegion, setSelectedMtRegion] = useState('all');
  const [selectedAccount, setSelectedAccount] = useState('all');
  const [selectedMtFormat, setSelectedMtFormat] = useState('all');
  const [mtSegment, setMtSegment] = useState('all');

  // KA States
  const [selectedKaChannel, setSelectedKaChannel] = useState('all');
  const [selectedKaNpp, setSelectedKaNpp] = useState('all');

  const mockFn = useCallback(() => mockSalesTradeMarketing(), []);
  const { data, loading } = useFirestoreCollection('sales_trade_mkt', mockFn);
  const originalD = data[0];
  
  const filterFactor = useMemo(() => {
    let f = 1;
    if (!selectedCategory.includes('all')) f *= 0.6;
    if (!selectedSubCategory.includes('all')) f *= 0.7;
    if (!selectedBrand.includes('all')) f *= 0.4;
    if (!selectedSubBrand.includes('all')) f *= 0.8;
    if (!selectedVariant.includes('all')) f *= 0.9;
    if (selectedMtFormat !== 'all') f *= 0.8;
    if (selectedAccount !== 'all') f *= 0.7;
    if (selectedKaChannel !== 'all') f *= 0.8;
    if (selectedKaNpp !== 'all') f *= 0.7;
    if (selectedRegion !== 'Total GT') f *= 0.6;
    if (selectedNPP !== 'all') f *= 0.5;
    if (selectedASM !== 'all') f *= 0.8;
    if (selectedSS !== 'all') f *= 0.9;
    if (selectedSM !== 'all') f *= 0.9;
    return Math.max(0.05, f); // Prevent dropping to 0
  }, [selectedCategory, selectedSubCategory, selectedBrand, selectedSubBrand, selectedVariant, selectedMtFormat, selectedAccount, selectedKaChannel, selectedKaNpp, selectedRegion, selectedNPP, selectedASM, selectedSS, selectedSM]);

  const d = useMemo(() => {
    if (!originalD) return null;
    const newD = JSON.parse(JSON.stringify(originalD));
    
    const applyFactor = (obj) => {
      if (!obj) return;
      if (obj.netSales) obj.netSales = (obj.netSales * filterFactor).toFixed(1);
      if (obj.revenue) obj.revenue = (obj.revenue * filterFactor).toFixed(1);
      if (obj.growth) obj.growth = (obj.growth * (0.8 + filterFactor*0.2)).toFixed(1);
      if (obj.marketShare) obj.marketShare = (obj.marketShare * (0.8 + filterFactor*0.2)).toFixed(1);
      if (obj.vsTarget) obj.vsTarget = (parseFloat(obj.vsTarget) * (1 + (Math.random() * 0.1 - 0.05))).toFixed(1);
      if (obj.osa) obj.osa = Math.min(100, Math.max(80, parseFloat(obj.osa) - (1-filterFactor)*5)).toFixed(1);
      if (obj.sos) obj.sos = (parseFloat(obj.sos) * (0.9 + filterFactor*0.1)).toFixed(1);
    };

    applyFactor(newD.gt);
    applyFactor(newD.mt);
    applyFactor(newD.ecom);
    applyFactor(newD.tradeMkt);

    if (newD.mt) {
      newD.mt.soo = (45 * (0.8 + filterFactor*0.2)).toFixed(1);
      if (newD.mt.offShelfDisplay) {
        newD.mt.offShelfDisplay.ge = Math.round(newD.mt.offShelfDisplay.ge * filterFactor);
        newD.mt.offShelfDisplay.ss = Math.round(newD.mt.offShelfDisplay.ss * filterFactor);
        newD.mt.offShelfDisplay.coc = Math.round(newD.mt.offShelfDisplay.coc * filterFactor);
      }
    }
    return newD;
  }, [originalD, filterFactor]);

  const TABS = [
    { id: 0, label: t('Overview') },
    { id: 1, label: 'GT' },
    { id: 2, label: 'MT' },
    { id: 3, label: t('Away from Home / KA') },
    { id: 4, label: 'ECOM' },
    { id: 5, label: t('Trade MKT') }
  ];

  // GT Regions Mock Data
  const regionalData = {
    'North': {
      netSales: 62.3, growth: 8.5, vsTarget: 94.0, coverage: 5100, ASO: 3900, newOutlets: 180,
      npps: [
        { name: 'NPP Hà Nội 1', revenue: 30.1, target: 30.0, performance: '100%' },
        { name: 'NPP Hải Phòng', revenue: 18.2, target: 17.5, performance: '104%' },
        { name: 'NPP Quảng Ninh', revenue: 14.0, target: 14.8, performance: '95%' }
      ]
    },
    'Central': {
      netSales: 38.8, growth: 18.0, vsTarget: 97.0, coverage: 3800, ASO: 2900, newOutlets: 110,
      npps: [
        { name: 'NPP Đà Nẵng', revenue: 18.2, target: 18.0, performance: '101%' },
        { name: 'NPP Nha Trang', revenue: 12.6, target: 12.0, performance: '105%' },
        { name: 'NPP Quy Nhơn', revenue: 8.0, target: 8.8, performance: '91%' }
      ]
    },
    'East': {
      netSales: 45.2, growth: 12.4, vsTarget: 99.2, coverage: 4200, ASO: 3100, newOutlets: 150,
      npps: [
        { name: 'NPP Bình Dương (Yến Việt)', revenue: 20.4, target: 19.0, performance: '107%' },
        { name: 'NPP Đồng Nai', revenue: 15.2, target: 16.0, performance: '95%' },
        { name: 'NPP Vũng Tàu', revenue: 9.6, target: 9.0, performance: '106%' }
      ]
    },
    'HCM': {
      netSales: 85.6, growth: 15.3, vsTarget: 98.2, coverage: 6200, ASO: 4800, newOutlets: 250,
      npps: [
        { name: 'NPP HCM 1', revenue: 35.4, target: 34.0, performance: '104%' },
        { name: 'NPP HCM 2', revenue: 28.2, target: 30.0, performance: '94%' },
        { name: 'NPP Thủ Đức', revenue: 22.0, target: 21.5, performance: '102%' }
      ]
    },
    'Mekong': {
      netSales: 42.1, growth: 10.2, vsTarget: 95.5, coverage: 4500, ASO: 3200, newOutlets: 120,
      npps: [
        { name: 'NPP Tiền Giang (Yến Việt)', revenue: 15.2, target: 16.0, performance: '95%' },
        { name: 'NPP Cần Thơ (Yến Việt)', revenue: 18.5, target: 18.0, performance: '103%' },
        { name: 'NPP Bến Tre', revenue: 5.4, target: 6.0, performance: '90%' },
        { name: 'NPP An Giang', revenue: 3.0, target: 3.5, performance: '86%' }
      ]
    },
    'Total GT': {
      netSales: 274.0, growth: 12.8, vsTarget: 96.5, coverage: 23800, ASO: 17900, newOutlets: 810,
      npps: [
        { name: 'NPP HCM 1', revenue: 35.4, target: 34.0, performance: '104%' },
        { name: 'NPP Hà Nội 1', revenue: 30.1, target: 30.0, performance: '100%' },
        { name: 'NPP Bình Dương (Yến Việt)', revenue: 20.4, target: 19.0, performance: '107%' },
        { name: 'NPP Cần Thơ (Yến Việt)', revenue: 18.5, target: 18.0, performance: '103%' }
      ]
    }
  };

  // MT Accounts Segments
  const mtAccounts = {
    HPM: [
      { name: 'Aeon Mall', revenue: 28.5, target: 30.0, osa: '96.5%', sos: '22%' },
      { name: 'Mega Market', revenue: 15.2, target: 16.0, osa: '94.0%', sos: '18%' },
      { name: 'Lotte Mart', revenue: 12.3, target: 12.0, osa: '95.0%', sos: '20%' }
    ],
    SPM: [
      { name: 'Co.opmart', revenue: 35.8, target: 38.0, osa: '93.0%', sos: '19%' },
      { name: 'WinMart', revenue: 28.3, target: 30.0, osa: '92.0%', sos: '17%' },
      { name: 'Emart', revenue: 8.5, target: 8.0, osa: '96.0%', sos: '21%' }
    ],
    Minimart: [
      { name: 'Bach Hoa Xanh', revenue: 24.5, target: 22.0, osa: '97.2%', sos: '21%' },
      { name: 'WinMart+', revenue: 18.2, target: 18.0, osa: '95.0%', sos: '18%' },
      { name: 'Co.op Food', revenue: 10.1, target: 11.0, osa: '94.0%', sos: '16%' }
    ],
    CVS: [
      { name: 'Circle K', revenue: 12.8, target: 12.0, osa: '97.0%', sos: '16%' },
      { name: 'GS25', revenue: 8.5, target: 8.0, osa: '96.2%', sos: '15%' },
      { name: '7-Eleven', revenue: 6.2, target: 6.0, osa: '95.0%', sos: '14%' },
      { name: 'Ministop', revenue: 5.8, target: 5.5, osa: '94.1%', sos: '13%' }
    ]
  };

  // ECOM Detailed Metrics
  const ecomFunnel = [
    { metric: language === 'vi' ? 'Lưu lượng truy cập (Traffic)' : 'Penetration / Traffic', value: '1.5M', target: '1.2M' },
    { metric: language === 'vi' ? 'Lượt xem trang sp (Product page view)' : 'Product Page View', value: '850K', target: '800K' },
    { metric: language === 'vi' ? 'Tỷ lệ thêm vào giỏ (Add-to-cart rate)' : 'Add-to-cart rate', value: '12.5%', target: '10%' },
    { metric: language === 'vi' ? 'Tỷ lệ bỏ giỏ (Cart abandonment rate)' : 'Cart abandonment rate', value: '65%', target: '60%' },
    { metric: language === 'vi' ? 'Tỷ lệ chuyển đổi (CVR)' : 'Conversion Rate (CVR)', value: '3.8%', target: '3.5%' },
    { metric: language === 'vi' ? 'Khách hàng tiềm năng (Lead)' : 'Lead', value: '15K', target: '12K' }
  ];

  const ecomOrderCustomer = [
    { metric: language === 'vi' ? 'Tổng số đơn (Orders)' : 'Total Orders', value: '57,000', target: '50,000' },
    { metric: language === 'vi' ? 'GTTB đơn hàng (AOV)' : 'AOV (Average Order Value)', value: '325K', target: '300K' },
    { metric: language === 'vi' ? 'Quy mô giỏ (Basket Size)' : 'Basket Size', value: '1.8 items', target: '1.5 items' },
    { metric: language === 'vi' ? 'Số sp/đơn (UPT)' : 'Unit per transaction (UPT)', value: '2.1', target: '2.0' },
    { metric: language === 'vi' ? 'Tỷ lệ mua chéo/kèm (Cross-sell/Bundle)' : 'Cross-sell / Bundle attach rate', value: '18%', target: '15%' },
    { metric: language === 'vi' ? 'Khách mới / Cũ' : 'New buyer vs Return buyer', value: '60% / 40%', target: '50% / 50%' },
    { metric: language === 'vi' ? 'Tỷ lệ mua lại (Re-purchase)' : 'Re-purchase rate', value: '25%', target: '30%' }
  ];

  const ecomAds = [
    { metric: language === 'vi' ? 'Chi phí QC (Ad spend)' : 'Ad spend', value: '1.2B', target: '1.5B' },
    { metric: language === 'vi' ? 'Lượt hiển thị (Impression)' : 'Impression', value: '15M', target: '12M' },
    { metric: language === 'vi' ? 'Tỷ lệ click (CTR)' : 'CTR (Click-through-rate)', value: '2.5%', target: '2.0%' },
    { metric: language === 'vi' ? 'Chi phí/click (CPC)' : 'CPC (Cost-per-click)', value: '4,500đ', target: '5,000đ' },
    { metric: language === 'vi' ? 'Chi phí/1000 hiển thị (CPM)' : 'CPM (Cost-per-Mille)', value: '35,000đ', target: '40,000đ' },
    { metric: language === 'vi' ? 'Tỷ lệ chuyển đổi QC (Ad conversion)' : 'Ad conversion rate', value: '4.2%', target: '3.8%' },
    { metric: language === 'vi' ? 'Doanh thu / Chi phí QC (ROAS)' : 'ROAS', value: '8.5x', target: '7.0x' },
    { metric: language === 'vi' ? 'Chi phí có 1 KH (CAC)' : 'CAC', value: '85K', target: '100K' }
  ];

  const ecomOps = [
    { metric: language === 'vi' ? 'Sẵn sàng trên kệ ảo (OSA)' : 'OSA', value: '98%', target: '95%' },
    { metric: language === 'vi' ? 'Hết hàng (OOS)' : 'OOS', value: '2%', target: '<5%' },
    { metric: language === 'vi' ? 'Hiển thị / Thị phần tìm kiếm' : 'Visibility / Share of search', value: '25%', target: '20%' },
    { metric: language === 'vi' ? 'Thứ hạng tìm kiếm' : 'Search ranking', value: 'Top 3', target: 'Top 5' },
    { metric: language === 'vi' ? 'Điểm đánh giá (Review)' : 'Review score', value: '4.8/5.0', target: '>4.5' },
    { metric: language === 'vi' ? 'Chi phí phục vụ (CTS)' : 'Cost-to-serve (CTS)', value: '12%', target: '15%' },
    { metric: language === 'vi' ? 'Phí vận chuyển/đơn' : 'Logistic cost per order', value: '25K', target: '30K' }
  ];

  const ecomPlatforms = [
    { name: 'Shopee', revenue: 10.2, target: 9.5, share: '55%', gm: '45%', nm: '15%' },
    { name: 'Tiktok Shop', revenue: 5.5, target: 5.0, share: '30%', gm: '42%', nm: '12%' },
    { name: 'Lazada', revenue: 2.8, target: 3.5, share: '15%', gm: '40%', nm: '10%' }
  ];

  if (loading || !d) {
    return (
      <div className="space-y-6">
        <h1 className="text-xl font-bold text-text-primary">{t('Sales & Trade MKT')}</h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{[...Array(4)].map((_, i) => <SkeletonCard key={i} />)}</div>
        <SkeletonChart />
      </div>
    );
  }

  // Get current region details
  const rDetails = regionalData[selectedRegion] || regionalData['Total GT'];

  // Mock team logic for cascading GT
  const getTeamForNPP = (nppName) => {
    const shortName = nppName === 'all' ? 'All' : nppName.replace('NPP ', '');
    return {
      asms: [`ASM 1 (${shortName})`, `ASM 2 (${shortName})`],
      sss: [`SS 1 (${shortName})`, `SS 2 (${shortName})`, `SS 3 (${shortName})`],
      sms: [`SM 1 (${shortName})`, `SM 2 (${shortName})`, `SM 3 (${shortName})`, `SM 4 (${shortName})`]
    };
  };
  const currentTeam = getTeamForNPP(selectedNPP);

  // MT Formats mapping
  const mtFormatsMap = {
    'Co.opmart': ['Co.opXtra', 'Co.opmart', 'Co.op Food', 'Co.op Smile', 'Finelife'],
    'Win': ['WinMart', 'WinMart+'],
    'Aeon': ['Aeon Mall', 'Aeon Citimart', 'MaxValu'],
    'Lotte': ['Lotte Mart', 'Lotte Department Store'],
    'BHX': ['Bach Hoa Xanh Standard', 'Bach Hoa Xanh Large'],
    'Go': ['Go!', 'Tops', 'Go! mini']
  };
  const availableFormats = selectedAccount === 'all' ? Object.values(mtFormatsMap).flat() : (mtFormatsMap[selectedAccount] || []);

  // Filter MT accounts list based on segment and dropdown
  let displayMtAccounts = [];
  if (mtSegment === 'all') {
    displayMtAccounts = Object.values(mtAccounts).flat();
  } else {
    displayMtAccounts = mtAccounts[mtSegment] || [];
  }

  if (selectedAccount !== 'all') {
    displayMtAccounts = displayMtAccounts.filter(acc => acc.name.toLowerCase().includes(selectedAccount.toLowerCase()));
  }

  // Account Contribution data
  const accountRevenueData = displayMtAccounts.map(acc => ({
    name: acc.name,
    revenue: (acc.revenue * filterFactor).toFixed(1),
    target: (acc.target * filterFactor).toFixed(1),
    growth: Math.round(((acc.revenue / acc.target) * 100) - 100 + 15) // Mock growth % vs LY
  }));

  const expandableAccountData = [
    {
      accountName: 'Win', revenue: 46.5, target: 48.0, osa: '93.5%', sos: '17.5%',
      formats: [ { name: 'WinMart', revenue: 28.3, target: 30.0, osa: '92.0%', sos: '17%' }, { name: 'WinMart+', revenue: 18.2, target: 18.0, osa: '95.0%', sos: '18%' } ]
    },
    {
      accountName: 'Co.op', revenue: 45.9, target: 49.0, osa: '93.5%', sos: '17.5%',
      formats: [ { name: 'Co.opXtra', revenue: 15.0, target: 16.0, osa: '95.0%', sos: '18%' }, { name: 'Co.opmart', revenue: 20.8, target: 22.0, osa: '93.0%', sos: '19%' }, { name: 'Co.op Food', revenue: 7.1, target: 8.0, osa: '94.0%', sos: '16%' }, { name: 'Co.op Smile', revenue: 2.0, target: 2.0, osa: '95.0%', sos: '17%' }, { name: 'Finelife', revenue: 1.0, target: 1.0, osa: '96.0%', sos: '18%' } ]
    },
    {
      accountName: 'Aeon', revenue: 28.5, target: 30.0, osa: '96.5%', sos: '22%',
      formats: [ { name: 'Aeon Mall', revenue: 18.5, target: 20.0, osa: '97.0%', sos: '23%' }, { name: 'Aeon Citimart', revenue: 6.0, target: 6.0, osa: '95.0%', sos: '20%' }, { name: 'MaxValu', revenue: 4.0, target: 4.0, osa: '96.0%', sos: '21%' } ]
    },
    {
      accountName: 'Go', revenue: 22.0, target: 24.0, osa: '95.0%', sos: '20%',
      formats: [ { name: 'Go!', revenue: 15.0, target: 16.0, osa: '96.0%', sos: '21%' }, { name: 'Tops', revenue: 4.0, target: 5.0, osa: '94.0%', sos: '19%' }, { name: 'Go! mini', revenue: 3.0, target: 3.0, osa: '93.0%', sos: '18%' } ]
    },
    {
      accountName: 'BHX', revenue: 24.5, target: 22.0, osa: '97.2%', sos: '21%',
      formats: [ { name: 'BHX Standard', revenue: 15.0, target: 14.0, osa: '97.0%', sos: '20%' }, { name: 'BHX Large', revenue: 9.5, target: 8.0, osa: '97.5%', sos: '22%' } ]
    }
  ];

  const displayExpandableData = selectedAccount === 'all' 
    ? expandableAccountData 
    : expandableAccountData.filter(acc => acc.accountName.toLowerCase().includes(selectedAccount.toLowerCase()));

  const dynamicExpandableData = displayExpandableData.map(acc => {
    let filteredFormats = acc.formats;
    if (selectedMtFormat !== 'all') {
      filteredFormats = filteredFormats.filter(f => f.name === selectedMtFormat);
    }
    return {
      ...acc,
      revenue: (acc.revenue * filterFactor).toFixed(1),
      target: (acc.target * filterFactor).toFixed(1),
      formats: filteredFormats.map(f => ({
        ...f,
        revenue: (f.revenue * filterFactor).toFixed(1),
        target: (f.target * filterFactor).toFixed(1)
      }))
    };
  }).filter(acc => acc.formats.length > 0);

  // GT Regional absolute revenue chart data
  const gtRegionChartData = Object.keys(regionalData).map(region => ({
    name: t(region),
    keyName: region,
    value: parseFloat((regionalData[region].netSales * filterFactor).toFixed(1)),
    target: parseFloat((regionalData[region].netSales * filterFactor * (regionalData[region].vsTarget / 100)).toFixed(1)),
    growth: parseFloat((regionalData[region].growth * (0.8 + filterFactor*0.2)).toFixed(1)),
    vsTarget: parseFloat((regionalData[region].vsTarget * (1 + (Math.random() * 0.1 - 0.05))).toFixed(1))
  }));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-text-primary">{t('Sales & Trade Marketing')}</h1>
          <p className="text-sm text-text-muted mt-0.5">
            {language === 'vi' 
              ? 'Chi tiết doanh thu, KPI đội ngũ bán hàng và hiệu suất các kênh phân phối' 
              : 'Detailed revenue, sales force KPIs, and channel performance'}
          </p>
        </div>
      </div>

      {/* AI Insight Comment */}
      <AiInsight 
        advantage={getAiInsights(tab).adv}
        risk={getAiInsights(tab).risk}
        action={getAiInsights(tab).action}
      />

      {/* Tabs */}
      <SubTabs 
        tabs={TABS}
        activeTab={tab}
        onChange={setTab}
      />

      {/* 1. Overview Tab */}
      {tab === 0 && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <KpiCard label={t('Total Revenue')} value={d.overview.totalRevenue} unit="B VND" change={12.3} trend="up" />
            <KpiCard label={t('vs Target')} value={d.overview.vsTarget} unit="%" change={-3.8} trend="down" />
            <KpiCard label={t('vs LY')} value={d.overview.vsLY} unit="%" change={12.3} trend="up" />
            <KpiCard label={t('Market Share')} value={18.5} unit="%" change={1.2} trend="up" status="good" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <ChartCard title={t('Revenue by Channel')} subtitle={language === 'vi' ? 'So sánh với cùng kỳ năm trước (Tỷ VND)' : 'Year-on-Year Comparison (B VND)'}>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={d.overview.byChannel} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E3348" />
                  <XAxis type="number" stroke="#64748B" fontSize={11} />
                  <YAxis dataKey="name" type="category" stroke="#64748B" fontSize={11} width={100} />
                  <Tooltip contentStyle={{ backgroundColor: '#162230', border: '1px solid #1E3348', borderRadius: 8, fontSize: 12 }} />
                  <Bar dataKey="revenue" fill="#24B1B1" radius={[0, 4, 4, 0]} name={language === 'vi' ? `Năm nay (${currentYear})` : `This Year (${currentYear})`} />
                  <Bar dataKey="ly" fill="#E89951" radius={[0, 4, 4, 0]} name={language === 'vi' ? `Năm trước (${prevYear})` : `Last Year (${prevYear})`} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title={language === 'vi' ? 'Doanh thu theo vùng địa lý' : 'Revenue by Area'} subtitle="B VND">
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={d.overview.byArea}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E3348" />
                  <XAxis dataKey="name" stroke="#64748B" fontSize={11} />
                  <YAxis stroke="#64748B" fontSize={11} />
                  <Tooltip contentStyle={{ backgroundColor: '#162230', border: '1px solid #1E3348', borderRadius: 8, fontSize: 12 }} />
                  <Bar dataKey="revenue" fill="#007979" radius={[4, 4, 0, 0]} name={language === 'vi' ? 'Doanh thu' : 'Revenue'} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>

          <ChartCard title={language === 'vi' ? 'Top SKU có doanh thu cao nhất' : 'Top SKU Performance'}>
            <DataTable
              columns={[
                { key: 'name', label: language === 'vi' ? 'Tên SKU' : 'SKU Name' },
                { key: 'revenue', label: language === 'vi' ? 'Doanh thu (Tỷ)' : 'Revenue (B)', render: (v) => `${v}B` },
                { key: 'growth', label: language === 'vi' ? 'Tăng trưởng' : 'Growth', render: (v) => <span className={v >= 0 ? 'text-positive' : 'text-negative'}>{v > 0 ? '+' : ''}{v}%</span> },
                { key: 'margin', label: language === 'vi' ? 'Biên gộp' : 'Margin', render: (v) => `${v}%` },
              ]}
              data={d.overview.topSKUs}
            />
          </ChartCard>
        </div>
      )}

      {/* 2. GT Tab */}
      {tab === 1 && (
        <div className="space-y-4">
          {/* Controls: Cascading GT filters */}
          <div className="flex flex-col gap-3 bg-surface-card p-4 rounded-xl border border-border-subtle">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 border-r border-border-subtle pr-3">
                <MapPin className="text-teal-light" size={16} />
                <span className="text-xs font-semibold text-text-muted">{t('Region')}:</span>
                <select
                  value={selectedRegion}
                  onChange={(e) => {
                    setSelectedRegion(e.target.value);
                    setSelectedNPP('all'); setSelectedASM('all'); setSelectedSS('all'); setSelectedSM('all');
                  }}
                  className="bg-surface text-xs font-bold text-text-primary border border-border-subtle rounded-md px-2 py-1 focus:outline-none focus:border-teal-dark cursor-pointer"
                >
                  <option value="Total GT">{language === 'vi' ? 'Toàn Quốc' : 'Total GT'}</option>
                  <option value="North">{language === 'vi' ? 'Miền Bắc' : 'North'}</option>
                  <option value="Central">{language === 'vi' ? 'Miền Trung' : 'Central'}</option>
                  <option value="East">{language === 'vi' ? 'Miền Đông' : 'East'}</option>
                  <option value="HCM">HCM</option>
                  <option value="Mekong">{language === 'vi' ? 'Mekong' : 'Mekong'}</option>
                </select>
              </div>

              <div className="flex items-center gap-2 border-r border-border-subtle pr-3">
                <span className="text-xs font-semibold text-text-muted">NPP:</span>
                <select
                  value={selectedNPP}
                  onChange={(e) => {
                    setSelectedNPP(e.target.value);
                  }}
                  className="bg-surface text-xs font-bold text-text-primary border border-border-subtle rounded-md px-2 py-1 focus:outline-none cursor-pointer disabled:opacity-50"
                >
                  <option value="all">{language === 'vi' ? 'Tất cả NPP' : 'All NPP'}</option>
                  {rDetails.npps.map(n => (
                    <option key={n.name} value={n.name}>{n.name}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2 border-r border-border-subtle pr-3">
                <span className="text-xs font-semibold text-text-muted">ASM:</span>
                <select
                  value={selectedASM}
                  onChange={(e) => setSelectedASM(e.target.value)}
                  className="bg-surface text-xs font-bold text-text-primary border border-border-subtle rounded-md px-2 py-1 focus:outline-none cursor-pointer disabled:opacity-50"
                >
                  <option value="all">{language === 'vi' ? 'Tất cả ASM' : 'All ASM'}</option>
                  {currentTeam.asms.map(a => <option key={a} value={a}>{a}</option>)}
                </select>
              </div>

              <div className="flex items-center gap-2 border-r border-border-subtle pr-3">
                <span className="text-xs font-semibold text-text-muted">SS:</span>
                <select
                  value={selectedSS}
                  onChange={(e) => setSelectedSS(e.target.value)}
                  className="bg-surface text-xs font-bold text-text-primary border border-border-subtle rounded-md px-2 py-1 focus:outline-none cursor-pointer disabled:opacity-50"
                >
                  <option value="all">{language === 'vi' ? 'Tất cả SS' : 'All SS'}</option>
                  {currentTeam.sss.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-text-muted">SM:</span>
                <select
                  value={selectedSM}
                  onChange={(e) => setSelectedSM(e.target.value)}
                  className="bg-surface text-xs font-bold text-text-primary border border-border-subtle rounded-md px-2 py-1 focus:outline-none cursor-pointer disabled:opacity-50"
                >
                  <option value="all">{language === 'vi' ? 'Tất cả SM' : 'All SM'}</option>
                  {currentTeam.sms.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
          </div>

          <div className="bg-surface-card rounded-xl border border-border-subtle p-5">
            <h3 className="text-sm font-semibold text-text-primary mb-3">⚡ {language === 'vi' ? 'Chỉ số trưng bày & Đội ngũ Sales' : 'GT Distribution & Sales Force KPIs'}</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-3 bg-surface rounded-lg border border-border-subtle">
                <p className="text-[11px] text-text-muted uppercase tracking-wider">{t('Numeric Distribution (ND)')}</p>
                <p className="text-lg font-bold text-text-primary mt-1">{d.gt.nd}%</p>
              </div>
              <div className="p-3 bg-surface rounded-lg border border-border-subtle">
                <p className="text-[11px] text-text-muted uppercase tracking-wider">{t('Weighted Distribution (WD)')}</p>
                <p className="text-lg font-bold text-text-primary mt-1">{d.gt.wd}%</p>
              </div>
              <div className="p-3 bg-surface rounded-lg border border-border-subtle">
                <p className="text-[11px] text-text-muted uppercase tracking-wider">{t('Must-Sell SKU Compliance')}</p>
                <p className="text-lg font-bold text-text-primary mt-1">{d.gt.mustSellSKU}%</p>
              </div>
              <div className="p-3 bg-surface rounded-lg border border-border-subtle">
                <p className="text-[11px] text-text-muted uppercase tracking-wider">{t('New Outlets')}</p>
                <p className="text-lg font-bold text-text-primary mt-1">+{rDetails.newOutlets}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <KpiCard label={t('GT Net Sales')} value={(rDetails.netSales * filterFactor).toFixed(1)} unit="B VND" change={(rDetails.growth * (0.8 + filterFactor*0.2)).toFixed(1)} trend="up" />
            <KpiCard label={t('vs Target')} value={(rDetails.vsTarget * (1 + (Math.random() * 0.1 - 0.05))).toFixed(1)} unit="%" />
            <KpiCard label={t('Coverage')} value={Math.round(rDetails.coverage * filterFactor).toLocaleString()} unit="outlets" />
            <KpiCard label={t('Active Selling Outlet')} value={Math.round(rDetails.ASO * filterFactor).toLocaleString()} unit="outlets" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Interactive Bar Chart for absolute revenue by region */}
            <ChartCard title={language === 'vi' ? 'Doanh số tuyệt đối theo vùng (Click chọn cột để lọc)' : 'Absolute Revenue by Region (Click bar to select)'}>
              <ResponsiveContainer width="100%" height={260}>
                <ComposedChart data={gtRegionChartData.filter(d => d.keyName !== 'Total GT')}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E3348" />
                  <XAxis dataKey="name" stroke="#64748B" fontSize={11} />
                  <YAxis yAxisId="left" stroke="#64748B" fontSize={11} label={{ value: 'B VND', angle: -90, position: 'insideLeft', style: { fill: '#64748B' } }} />
                  <YAxis yAxisId="right" orientation="right" stroke="#64748B" fontSize={11} label={{ value: '%', angle: 90, position: 'insideRight', style: { fill: '#64748B' } }} />
                  <Tooltip contentStyle={{ backgroundColor: '#162230', border: '1px solid #1E3348', borderRadius: 8, fontSize: 12 }} />
                  <Legend wrapperStyle={{ fontSize: 11, paddingTop: '10px' }} />
                  <Bar 
                    yAxisId="left"
                    dataKey="value" 
                    fill="#24B1B1" 
                    radius={[4, 4, 0, 0]} 
                    name={language === 'vi' ? 'Thực tế' : 'Actual'}
                    onClick={(data) => {
                      if (data && data.keyName) {
                        setSelectedRegion(data.keyName);
                      }
                    }}
                    cursor="pointer"
                  >
                    {gtRegionChartData.filter(d => d.keyName !== 'Total GT').map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={entry.keyName === selectedRegion ? '#E89951' : '#24B1B1'} 
                        stroke={entry.keyName === selectedRegion ? '#FFFFFF' : 'none'}
                        strokeWidth={1.5}
                      />
                    ))}
                  </Bar>
                  <Bar yAxisId="left" dataKey="target" fill="#1E3348" radius={[4, 4, 0, 0]} name={language === 'vi' ? 'Mục tiêu' : 'Target'} />
                  <Line yAxisId="right" type="monotone" dataKey="growth" name={language === 'vi' ? 'Growth vs LY (%)' : 'Growth vs LY (%)'} stroke="#F43F5E" strokeWidth={2} dot={{ r: 4 }} />
                  <Line yAxisId="right" type="monotone" dataKey="vsTarget" name={language === 'vi' ? '% vs Target' : '% vs Target'} stroke="#9FA1FF" strokeWidth={2} dot={{ r: 4 }} />
                </ComposedChart>
              </ResponsiveContainer>
            </ChartCard>

            {/* Region NPP List */}
            <ChartCard title={`${t('Distributors (NPP) performance')} - ${t(selectedRegion)}`}>
              <DataTable
                columns={[
                  { key: 'name', label: language === 'vi' ? 'Nhà phân phối (NPP)' : 'NPP Name' },
                  { key: 'revenue', label: language === 'vi' ? 'Doanh thu (Tỷ)' : 'Revenue (B)', render: (v) => `${(v * filterFactor).toFixed(1)}B` },
                  { key: 'target', label: language === 'vi' ? 'Chỉ tiêu (Tỷ)' : 'Target (B)', render: (v) => `${(v * filterFactor).toFixed(1)}B` },
                  { key: 'performance', label: language === 'vi' ? 'Đạt' : 'Perf.', render: (v) => {
                    const val = parseInt(v) * (0.9 + filterFactor * 0.1);
                    return <span className={val >= 100 ? 'text-positive' : 'text-amber-brand font-bold'}>{val.toFixed(0)}%</span>;
                  }}
                ]}
                data={rDetails.npps}
              />
            </ChartCard>
          </div>
        </div>
      )}

      {/* 3. MT Tab */}
      {tab === 2 && (
        <div className="space-y-4">
          {/* Controls: Account & Region filter */}
          <div className="flex flex-col sm:flex-row gap-3 justify-between bg-surface-card p-4 rounded-xl border border-border-subtle">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 border-r border-border-subtle pr-3">
                <MapPin className="text-teal-light" size={16} />
                <span className="text-xs font-semibold text-text-muted">{t('Region')}:</span>
                <select
                  value={selectedMtRegion}
                  onChange={(e) => setSelectedMtRegion(e.target.value)}
                  className="bg-surface text-xs font-bold text-text-primary border border-border-subtle rounded-md px-2 py-1 focus:outline-none focus:border-teal-dark cursor-pointer ml-1"
                >
                  <option value="all">{language === 'vi' ? 'Toàn Quốc' : 'Total MT'}</option>
                  <option value="North">{language === 'vi' ? 'Miền Bắc' : 'North'}</option>
                  <option value="Central">{language === 'vi' ? 'Miền Trung' : 'Central'}</option>
                  <option value="South">{language === 'vi' ? 'Miền Nam' : 'South'}</option>
                </select>
              </div>

              <div className="flex items-center gap-2 border-r border-border-subtle pr-3">
                <Building2 className="text-teal-light" size={16} />
                <span className="text-xs font-semibold text-text-muted">{t('Account')}:</span>
                <select
                  value={selectedAccount}
                  onChange={(e) => {
                    setSelectedAccount(e.target.value);
                    setSelectedMtFormat('all');
                  }}
                  className="bg-surface text-xs font-bold text-text-primary border border-border-subtle rounded-md px-2 py-1 focus:outline-none focus:border-teal-dark cursor-pointer ml-1"
                >
                  <option value="all">{language === 'vi' ? 'Tất cả siêu thị' : 'All Accounts'}</option>
                  <option value="7-Eleven">7-Eleven</option>
                  <option value="Aeon">Aeon Mall</option>
                  <option value="BHX">BHX</option>
                  <option value="Circle K">Circle K</option>
                  <option value="Co.opmart">Co.opmart</option>
                  <option value="Go">Go!</option>
                  <option value="GS25">GS25</option>
                  <option value="Lotte">Lotte Mart</option>
                  <option value="Mega">Mega Market</option>
                  <option value="Ministop">Ministop</option>
                  <option value="Win">Win</option>
                </select>
              </div>

              <div className="flex items-center gap-2 border-r border-border-subtle pr-3">
                <span className="text-xs font-semibold text-text-muted">Format:</span>
                <select
                  value={selectedMtFormat}
                  onChange={(e) => setSelectedMtFormat(e.target.value)}
                  disabled={availableFormats.length === 0}
                  className="bg-surface text-xs font-bold text-text-primary border border-border-subtle rounded-md px-2 py-1 focus:outline-none focus:border-teal-dark cursor-pointer disabled:opacity-50 ml-1"
                >
                  <option value="all">{language === 'vi' ? 'Tất cả Format' : 'All Formats'}</option>
                  {availableFormats.map(f => <option key={f} value={f}>{f}</option>)}
                </select>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-text-muted">MT Channel:</span>
                <select
                  value={mtSegment}
                  onChange={(e) => setMtSegment(e.target.value)}
                  className="bg-surface text-xs font-bold text-text-primary border border-border-subtle rounded-md px-2 py-1 focus:outline-none focus:border-teal-dark cursor-pointer ml-1"
                >
                  <option value="all">{language === 'vi' ? 'Tất cả MT Channel' : 'All MT Channels'}</option>
                  <option value="HPM">HPM</option>
                  <option value="SPM">SPM</option>
                  <option value="Minimart">Minimart</option>
                  <option value="CVS">CVS</option>
                </select>
              </div>
            </div>

          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <KpiCard label={t('MT Net Sales')} value={d.mt.netSales} unit="B VND" change={d.mt.growth} trend="up" />
            <KpiCard label={t('vs Target')} value={d.mt.vsTarget} unit="%" />
            <KpiCard label={t('Market Share')} value={d.mt.marketShare} unit="%" />
            <KpiCard label={t('SAMBC Score')} value={d.mt.sambc} unit="%" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* In-store metrics Card */}
            <div className="bg-surface-card rounded-xl border border-border-subtle p-5 lg:col-span-1 flex flex-col justify-between">
              <div className="flex items-center gap-2 mb-4">
                <Store className="text-teal-light" size={18} />
                <h3 className="text-sm font-semibold text-text-primary">{t('In-store metrics')}</h3>
              </div>
              
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div className="p-3 bg-surface rounded-lg border border-border-subtle flex flex-col justify-between">
                  <p className="text-[10px] text-text-muted uppercase tracking-wider font-bold">{t('OSA (On-Shelf)')}</p>
                  <p className="text-2xl font-black text-positive mt-1">{d.mt.osa}%</p>
                  <span className="text-[9px] text-text-muted mt-1">{language === 'vi' ? 'Mục tiêu: >95%' : 'Target: >95%'}</span>
                </div>
                <div className="p-3 bg-surface rounded-lg border border-border-subtle flex flex-col justify-between">
                  <p className="text-[10px] text-text-muted uppercase tracking-wider font-bold">{t('SOS (Share of Shelf)')}</p>
                  <p className="text-2xl font-black text-text-primary mt-1">{d.mt.sos}%</p>
                  <span className="text-[9px] text-text-muted mt-1">{language === 'vi' ? 'Hạng #1 Ngành Yến' : 'Rank #1 in Sector'}</span>
                </div>
              </div>

              <div className="p-3 bg-surface rounded-lg border border-border-subtle">
                <div className="flex justify-between items-end mb-2 border-b border-border-subtle/50 pb-2">
                  <p className="text-[10px] text-text-muted uppercase tracking-wider font-bold">{t('SOO (Share of Off-Shelf)')}</p>
                  <p className="text-xl font-black text-teal-brand">{d.mt.soo || 45}%</p>
                </div>
                <div className="space-y-2 text-xs text-text-secondary pt-1">
                  <div className="flex justify-between items-center">
                    <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-teal-brand/70"></div> Gondola End</span>
                    <span className="font-bold text-text-primary">{d.mt.offShelfDisplay.ge} pts</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-teal-brand/70"></div> Sideburn</span>
                    <span className="font-bold text-text-primary">{d.mt.offShelfDisplay.ss} pts</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-teal-brand/70"></div> Checkout (COC)</span>
                    <span className="font-bold text-text-primary">{d.mt.offShelfDisplay.coc} pts</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Revenue by Account chart */}
            <ChartCard title={language === 'vi' ? 'Doanh số theo Account' : 'Revenue by Account'} subtitle="B VND" className="lg:col-span-2">
              <ResponsiveContainer width="100%" height={260}>
                <ComposedChart data={accountRevenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E3348" />
                  <XAxis dataKey="name" stroke="#64748B" fontSize={10} />
                  <YAxis yAxisId="left" stroke="#64748B" fontSize={11} />
                  <YAxis yAxisId="right" orientation="right" stroke="#F43F5E" fontSize={11} tickFormatter={(v) => `${v}%`} />
                  <Tooltip contentStyle={{ backgroundColor: '#162230', border: '1px solid #1E3348', borderRadius: 8, fontSize: 12 }} />
                  <Bar yAxisId="left" dataKey="revenue" fill="#39B1D1" radius={[4, 4, 0, 0]} name={language === 'vi' ? 'Thực tế' : 'Revenue'} />
                  <Bar yAxisId="left" dataKey="target" fill="#1E3348" radius={[4, 4, 0, 0]} name={language === 'vi' ? 'Chỉ tiêu' : 'Target'} />
                  <Line yAxisId="right" type="monotone" dataKey="growth" stroke="#F43F5E" strokeWidth={2} dot={{ r: 4 }} name={language === 'vi' ? 'Tăng trưởng vs LY (%)' : 'Growth vs LY (%)'} />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: 10 }} />
                </ComposedChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>

          <ChartCard title={language === 'vi' ? 'Account theo format' : 'Account by format'}>
            <AccountFormatTable data={dynamicExpandableData} language={language} />
          </ChartCard>
        </div>
      )}

      {/* 4. Away from Home / KA Tab */}
      {tab === 3 && (
        <div className="space-y-4">
          <div className="flex items-center gap-4 mb-2 p-3 bg-surface-card rounded-lg border border-border-subtle inline-flex flex-wrap">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-text-muted">KA Channel:</span>
              <select
                value={selectedKaChannel}
                onChange={(e) => setSelectedKaChannel(e.target.value)}
                className="bg-surface text-xs font-bold text-text-primary border border-border-subtle rounded-md px-2 py-1 focus:outline-none cursor-pointer"
              >
                <option value="all">{language === 'vi' ? 'Tất cả channel' : 'All channels'}</option>
                {['Hotel', 'Restaurant', 'Catering', 'Canteen', 'Company'].map(ch => (
                  <option key={ch} value={ch}>{ch}</option>
                ))}
              </select>
            </div>
            
            <div className="flex items-center gap-2 border-l border-border-subtle pl-4">
              <span className="text-xs font-semibold text-text-muted">NPP:</span>
              <select
                value={selectedKaNpp}
                onChange={(e) => setSelectedKaNpp(e.target.value)}
                className="bg-surface text-xs font-bold text-text-primary border border-border-subtle rounded-md px-2 py-1 focus:outline-none cursor-pointer"
              >
                <option value="all">{language === 'vi' ? 'Tất cả NPP' : 'All NPP'}</option>
                {/* For mock purpose, flattening GT NPPs or using mock names */}
                {['NPP Hà Nội 1', 'NPP HCM 1', 'NPP Đà Nẵng', 'NPP Bình Dương (Yến Việt)', 'NPP Cần Thơ'].map(n => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <KpiCard label={t('Away from Home / KA Net Sales')} value={(34.2 * filterFactor).toFixed(1)} unit="B VND" change={12.3} trend="up" />
            <KpiCard label={t('vs Target')} value={(98.0 * (1 + (Math.random() * 0.1 - 0.05))).toFixed(1)} unit="%" />
            <KpiCard label={t('Active Accounts')} value={Math.round(185 * filterFactor)} unit="" />
            <KpiCard label={t('Average Order Value')} value={8.5} unit="M VND" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Segments of KA */}
            <ChartCard title={language === 'vi' ? 'Tỷ trọng kênh phụ KA' : 'KA Channel Distribution'} className="lg:col-span-1">
              <ResponsiveContainer width="100%" height={240}>
                <PieChart>
                  <Pie
                    data={[
                      { name: 'HORECA', value: Math.round(18.5 * filterFactor * 10) / 10 },
                      { name: 'Key Accounts (Special)', value: Math.round(10.2 * filterFactor * 10) / 10 },
                      { name: 'Airlines & Gifts', value: Math.round(5.5 * filterFactor * 10) / 10 }
                    ]}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={70}
                    strokeWidth={0}
                  >
                    <Cell fill="#007979" />
                    <Cell fill="#24B1B1" />
                    <Cell fill="#E89951" />
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#162230', border: '1px solid #1E3348', borderRadius: 8, fontSize: 12 }} />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: 9 }} />
                </PieChart>
              </ResponsiveContainer>
            </ChartCard>

            {/* KA Revenue Trend */}
            <ChartCard title={language === 'vi' ? 'Hiệu suất nhóm khách hàng chính' : 'Key Accounts Performance'} className="lg:col-span-2">
              <DataTable
                columns={[
                  { key: 'name', label: language === 'vi' ? 'Nhóm khách hàng' : 'Customer Group' },
                  { key: 'revenue', label: language === 'vi' ? 'Doanh số thực' : 'Actual Rev', render: (v) => `${v}B VND` },
                  { key: 'target', label: language === 'vi' ? 'Kế hoạch' : 'Target', render: (v) => `${v}B VND` },
                  { key: 'perf', label: language === 'vi' ? 'Hoàn thành' : 'Perf.', render: (v) => <span className="text-positive font-semibold">{v}</span> }
                ]}
                data={[
                  { name: 'NPP HORECA Saigon', revenue: 12.8, target: 12.0, perf: '106.6%' },
                  { name: 'NPP HORECA Hanoi', revenue: 5.7, target: 6.0, perf: '95.0%' },
                  { name: 'KA Airlines (Vietnam Airlines, Bamboo)', revenue: 3.2, target: 3.0, perf: '106.7%' },
                  { name: 'KA Gift & Hamper Corporate', revenue: 12.5, target: 13.0, perf: '96.1%' }
                ]}
              />
            </ChartCard>
          </div>
        </div>
      )}

      {/* 5. ECOM Tab */}
      {tab === 4 && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <KpiCard label={t('ECOM Net Sales')} value={18.5} unit="B VND" change={25.4} trend="up" />
            <KpiCard label={t('vs Target')} value={105.2} unit="%" status="good" />
            <KpiCard label={t('Market Share')} value={12.4} unit="%" change={1.2} trend="up" />
            <KpiCard label={t('ROAS')} value="8.5" unit="x" change={0.4} trend="up" status="good" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <ChartCard title={language === 'vi' ? 'Phễu Khách hàng & Truy cập (Funnel)' : 'Traffic & Funnel'}>
              <DataTable
                columns={[
                  { key: 'metric', label: language === 'vi' ? 'Chỉ số' : 'Metric' },
                  { key: 'value', label: language === 'vi' ? 'Thực tế' : 'Actual', render: (v) => <span className="font-bold text-text-primary">{v}</span> },
                  { key: 'target', label: language === 'vi' ? 'Mục tiêu' : 'Target' }
                ]}
                data={ecomFunnel}
              />
            </ChartCard>
            
            <ChartCard title={language === 'vi' ? 'Đơn hàng & Khách hàng' : 'Orders & Customers'}>
              <DataTable
                columns={[
                  { key: 'metric', label: language === 'vi' ? 'Chỉ số' : 'Metric' },
                  { key: 'value', label: language === 'vi' ? 'Thực tế' : 'Actual', render: (v) => <span className="font-bold text-text-primary">{v}</span> },
                  { key: 'target', label: language === 'vi' ? 'Mục tiêu' : 'Target' }
                ]}
                data={ecomOrderCustomer}
              />
            </ChartCard>

            <ChartCard title={language === 'vi' ? 'Hiệu quả Quảng cáo (Ads)' : 'Ads Performance'}>
              <DataTable
                columns={[
                  { key: 'metric', label: language === 'vi' ? 'Chỉ số' : 'Metric' },
                  { key: 'value', label: language === 'vi' ? 'Thực tế' : 'Actual', render: (v) => <span className="font-bold text-text-primary">{v}</span> },
                  { key: 'target', label: language === 'vi' ? 'Mục tiêu' : 'Target' }
                ]}
                data={ecomAds}
              />
            </ChartCard>

            <ChartCard title={language === 'vi' ? 'Vận hành & Logistic (Ops)' : 'Operations & Logistics'}>
              <DataTable
                columns={[
                  { key: 'metric', label: language === 'vi' ? 'Chỉ số' : 'Metric' },
                  { key: 'value', label: language === 'vi' ? 'Thực tế' : 'Actual', render: (v) => <span className="font-bold text-text-primary">{v}</span> },
                  { key: 'target', label: language === 'vi' ? 'Mục tiêu' : 'Target' }
                ]}
                data={ecomOps}
              />
            </ChartCard>
          </div>

          <ChartCard title={language === 'vi' ? 'Đóng góp theo nền tảng (By Platform)' : 'Platform Contribution'}>
            <DataTable
              columns={[
                { key: 'name', label: language === 'vi' ? 'Nền tảng' : 'Platform' },
                { key: 'revenue', label: language === 'vi' ? 'Doanh thu (Tỷ)' : 'Revenue (B)', render: (v) => `${v}B` },
                { key: 'target', label: language === 'vi' ? 'Mục tiêu (Tỷ)' : 'Target (B)', render: (v) => `${v}B` },
                { key: 'share', label: language === 'vi' ? 'Thị phần ECOM' : 'Ecom Share' },
                { key: 'gm', label: 'Gross Margin (GM)' },
                { key: 'nm', label: 'Net Margin (NM)' }
              ]}
              data={ecomPlatforms}
            />
          </ChartCard>
        </div>
      )}

      {/* 6. Trade MKT Tab */}
      {tab === 5 && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <KpiCard label={t('Perfect Store')} value={d.tradeMkt.perfectStoreCompliance} unit="%" change={3.5} trend="up" status="good" />
            <KpiCard label={t('POSM Count')} value={d.tradeMkt.posmCount} unit="" />
            <KpiCard label={t('Display Count')} value={d.tradeMkt.displayCount} unit="" />
            <KpiCard label={t('Display Audit')} value={d.tradeMkt.displayAuditScore} unit="%" />
            <KpiCard label={t('Market Share (GT)')} value={(18.5 * (0.8 + filterFactor * 0.2)).toFixed(1)} unit="%" change={(1.2).toFixed(1)} trend="up" />
            <KpiCard label={t('Market Share (MT)')} value={(22.3 * (0.8 + filterFactor * 0.2)).toFixed(1)} unit="%" change={(2.5).toFixed(1)} trend="up" />
            <KpiCard label={t('Market Share (KA)')} value={(15.2 * (0.8 + filterFactor * 0.2)).toFixed(1)} unit="%" change={(-0.8).toFixed(1)} trend="down" />
            <KpiCard label={t('Market Share (E-COM)')} value={(12.4 * (0.8 + filterFactor * 0.2)).toFixed(1)} unit="%" change={(3.1).toFixed(1)} trend="up" />
          </div>

          <div className="bg-surface-card rounded-xl border border-border-subtle p-5">
            <h3 className="text-sm font-semibold text-text-primary mb-3">🏷️ {t('Trade Marketing Execution')}</h3>
            <div className="space-y-2">
              <MetricRow label={t('Total Revenue')} value={d.tradeMkt.netSales} unit="B VND" />
              <MetricRow label={t('vs LY')} value={d.tradeMkt.growth} unit="%" />
              <MetricRow label={t('vs Target')} value={d.tradeMkt.vsTarget} unit="%" />
              <MetricRow label={language === 'vi' ? 'Ngân sách chi trả trưng bày' : 'Display Rental Payment'} value={d.tradeMkt.displayPayment} unit="B VND" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
