import { useCallback, useState } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Cell } from 'recharts';
import { useFirestoreCollection } from '../hooks/useFirestore';
import { mockFinance } from '../data/mockData';
import KpiCard from '../components/ui/KpiCard';
import ChartCard from '../components/ui/ChartCard';
import DataTable from '../components/ui/DataTable';
import { SkeletonCard, SkeletonChart } from '../components/ui/SkeletonLoader';
import { useTheme } from '../contexts/ThemeContext';
import { Layers, Bot } from 'lucide-react';

export default function Finance() {
  const { language, t } = useTheme();
  const [segment, setSegment] = useState('all'); // 'all', 'GT', 'MT', 'ECOM', 'KA'
  const [activeTab, setActiveTab] = useState('Accounting');
  const mockFn = useCallback(() => mockFinance(), []);
  const { data, loading } = useFirestoreCollection('finance', mockFn);
  const d = data[0];

  if (loading || !d) {
    return (
      <div className="space-y-6">
        <h1 className="text-xl font-bold text-text-primary">{t('Finance')}</h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{[...Array(4)].map((_, i) => <SkeletonCard key={i} />)}</div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4"><SkeletonChart /><SkeletonChart /></div>
      </div>
    );
  }

  // Segment-specific financial calculations
  let netSales = d.netSales;
  let grossMargin = d.grossMargin;
  let netMargin = d.netMargin;
  let grossProfit = d.grossProfit;
  let netProfit = d.netProfit;
  let ebitda = d.ebitda;
  let cashFlow = d.operatingCashFlow;
  let ccc = d.cashConversionCycle;
  let waterfall = d.waterfall;
  let marginByCategory = d.marginByCategory;

  if (segment === 'GT') {
    netSales = 99.9;
    grossMargin = 38.5;
    netMargin = 12.1;
    grossProfit = 38.4;
    netProfit = 12.1;
    ebitda = 18.2;
    cashFlow = 15.0;
    ccc = 48;
    waterfall = [
      { name: 'Revenue', value: 99.9 },
      { name: 'COGS', value: -61.5 },
      { name: 'Gross Profit', value: 38.4 },
      { name: 'OpEx', value: -24.3 },
      { name: 'EBIT', value: 14.1 },
      { name: 'Tax & Others', value: -2.0 },
      { name: 'Net Profit', value: 12.1 }
    ];
    marginByCategory = [
      { category: 'Tổ Yến', gross: 50.2, net: 18.5 },
      { category: 'Yến Chưng', gross: 38.3, net: 13.8 },
      { category: 'Cháo Yến', gross: 36.5, net: 11.1 },
      { category: 'Nước Yến', gross: 32.8, net: 9.5 }
    ];
  } else if (segment === 'MT') {
    netSales = 79.9;
    grossMargin = 35.2;
    netMargin = 10.5;
    grossProfit = 28.1;
    netProfit = 8.4;
    ebitda = 13.8;
    cashFlow = 11.2;
    ccc = 52;
    waterfall = [
      { name: 'Revenue', value: 79.9 },
      { name: 'COGS', value: -51.8 },
      { name: 'Gross Profit', value: 28.1 },
      { name: 'OpEx', value: -18.2 },
      { name: 'EBIT', value: 9.9 },
      { name: 'Tax & Others', value: -1.5 },
      { name: 'Net Profit', value: 8.4 }
    ];
    marginByCategory = [
      { category: 'Tổ Yến', gross: 48.0, net: 16.0 },
      { category: 'Yến Chưng', gross: 35.5, net: 10.8 },
      { category: 'Cháo Yến', gross: 32.0, net: 9.0 },
      { category: 'Nước Yến', gross: 30.0, net: 8.0 }
    ];
  } else if (segment === 'ECOM') {
    netSales = 51.4;
    grossMargin = 42.1;
    netMargin = 15.0;
    grossProfit = 21.6;
    netProfit = 7.7;
    ebitda = 11.0;
    cashFlow = 9.0;
    ccc = 30;
    waterfall = [
      { name: 'Revenue', value: 51.4 },
      { name: 'COGS', value: -29.8 },
      { name: 'Gross Profit', value: 21.6 },
      { name: 'OpEx', value: -12.5 },
      { name: 'EBIT', value: 9.1 },
      { name: 'Tax & Others', value: -1.4 },
      { name: 'Net Profit', value: 7.7 }
    ];
    marginByCategory = [
      { category: 'Yến Chưng', gross: 45.2, net: 17.5 },
      { category: 'Tổ Yến', gross: 55.0, net: 22.0 },
      { category: 'Hộp Quà', gross: 48.0, net: 18.0 }
    ];
  } else if (segment === 'KA') {
    netSales = 34.2;
    grossMargin = 44.8;
    netMargin = 18.0;
    grossProfit = 15.3;
    netProfit = 6.2;
    ebitda = 8.5;
    cashFlow = 7.2;
    ccc = 40;
    waterfall = [
      { name: 'Revenue', value: 34.2 },
      { name: 'COGS', value: -18.9 },
      { name: 'Gross Profit', value: 15.3 },
      { name: 'OpEx', value: -8.0 },
      { name: 'EBIT', value: 7.3 },
      { name: 'Tax & Others', value: -1.1 },
      { name: 'Net Profit', value: 6.2 }
    ];
    marginByCategory = [
      { category: 'Hộp Quà', gross: 52.0, net: 22.0 },
      { category: 'Tổ Yến', gross: 58.0, net: 25.0 }
    ];
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-text-primary">{t('Finance')}</h1>
          <p className="text-sm text-text-muted mt-0.5">
            {language === 'vi' 
              ? 'Tóm tắt báo cáo P&L, biên lợi nhuận, dòng tiền hoạt động và đóng góp theo kênh' 
              : 'P&L summary, margins, cash flow & contribution'}
          </p>
        </div>
      </div>

      {/* AI Insight Comment */}
      <div className="bg-gradient-to-r from-surface-card to-[#122130] rounded-lg border-l-4 border-teal-brand p-4 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-2 opacity-10">
          <Bot size={80} />
        </div>
        <div className="flex items-start gap-3 relative z-10">
          <Bot className="text-teal-brand mt-0.5" size={18} />
          <div>
            <h4 className="text-sm font-bold text-text-primary mb-2">AI Insight & Recommended Action</h4>
            <div className="text-xs space-y-1.5">
              <p><span className="text-positive font-semibold">Lợi thế (Advantage):</span> Tỷ suất lợi nhuận gộp (Gross Margin) mảng ECOM duy trì mức cao trên 42%, dòng tiền thuần thặng dư tốt.</p>
              <p><span className="text-red-alert font-semibold">Rủi ro (Risk):</span> Chu kỳ chuyển đổi tiền mặt (CCC) mảng MT đang kéo dài (52 ngày), vòng quay hàng tồn kho chậm lại.</p>
              <p><span className="text-amber-brand font-semibold">Hành động (Action):</span> Đẩy mạnh thu hồi công nợ AR kênh MT, tối ưu tồn kho cận date để giảm CCC xuống dưới 45 ngày.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Sub-tabs Navigation */}
      <div className="flex border-b border-border-subtle overflow-x-auto no-scrollbar">
        {['Accounting', 'FP&A', 'Treasury', 'AR/AP', 'Internal control / Internal audit'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`whitespace-nowrap px-4 py-2 text-sm font-semibold border-b-2 transition-colors ${
              activeTab === tab
                ? 'border-teal-light text-teal-light'
                : 'border-transparent text-text-secondary hover:text-text-primary'
            }`}
          >
            {t(tab)}
          </button>
        ))}
      </div>

      {/* Segment Filter Row */}
      <div className="flex items-center gap-3 bg-surface-card p-4 rounded-xl border border-border-subtle flex-wrap">
        <div className="flex items-center gap-2 mr-3">
          <Layers className="text-teal-light" size={18} />
          <span className="text-sm font-semibold text-text-primary">
            {language === 'vi' ? 'Lọc theo kênh phân phối' : 'Filter by Segment'}:
          </span>
        </div>
        <div className="flex bg-surface rounded-lg p-0.5 border border-border-subtle">
          {[
            { id: 'all', label: language === 'vi' ? 'Toàn bộ doanh nghiệp' : 'All Segments' },
            { id: 'GT', label: 'GT' },
            { id: 'MT', label: 'MT' },
            { id: 'ECOM', label: 'E-Commerce' },
            { id: 'KA', label: 'Away from Home / KA' }
          ].map((seg) => (
            <button
              key={seg.id}
              onClick={() => setSegment(seg.id)}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all cursor-pointer ${segment === seg.id ? 'bg-teal-dark text-white' : 'text-text-muted hover:text-text-primary'}`}
            >
              {seg.label}
            </button>
          ))}
        </div>
      </div>

      {/* Core KPIs - All 15 KPIs in one grid. */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {/* Row 1: Profitability */}
        <KpiCard label={t('Total Revenue')} value={netSales} unit="B VND" />
        <KpiCard label={t('Gross Profit')} value={grossProfit} unit="B VND" />
        <KpiCard label={t('Net Profit')} value={netProfit} unit="B VND" change={8.5} trend="up" />
        <KpiCard label={t('EBIT')} value={parseFloat((netSales * (grossMargin - 20) / 100).toFixed(1))} unit="B VND" />
        <KpiCard label={t('EBITDA')} value={ebitda} unit="B VND" change={6.2} trend="up" />

        {/* Row 2: Cash & Margins */}
        <KpiCard label={language === 'vi' ? 'Net Cash Flow' : 'Net Cash Flow'} value={cashFlow} unit="B VND" />
        <KpiCard label={language === 'vi' ? 'Cash Balance' : 'Cash Balance'} value={45.2} unit="B VND" />
        <KpiCard label={t('Gross Margin')} value={grossMargin} unit="%" change={-1.2} trend="down" />
        <KpiCard label={language === 'vi' ? 'OPEX' : 'OPEX'} value={parseFloat((grossProfit - ebitda).toFixed(1))} unit="B VND" />
        <KpiCard label={language === 'vi' ? 'OPEX/Revenue' : 'OPEX/Revenue'} value={parseFloat(((grossProfit - ebitda) / netSales * 100).toFixed(1))} unit="%" />

        {/* Row 3: Working Capital & Ratios */}
        <KpiCard label={t('CCC')} value={ccc} unit="days" />
        <KpiCard label={t('AR Outstanding')} value={d.ar} unit="B VND" />
        <KpiCard label={t('AP Outstanding')} value={d.ap} unit="B VND" />
        <KpiCard label={language === 'vi' ? 'Stock Value' : 'Stock Value'} value={112.5} unit="B VND" />
        <KpiCard label={language === 'vi' ? '%Cost/Revenue' : '%Cost/Revenue'} value={parseFloat(((netSales - grossProfit) / netSales * 100).toFixed(1))} unit="%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Waterfall Chart */}
        <ChartCard title={language === 'vi' ? 'Báo cáo lãi lỗ P&L phân rã' : 'Income Waterfall'} subtitle="B VND">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={waterfall}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E3348" />
              <XAxis dataKey="name" stroke="#64748B" fontSize={10} />
              <YAxis stroke="#64748B" fontSize={11} />
              <Tooltip contentStyle={{ backgroundColor: '#162230', border: '1px solid #1E3348', borderRadius: 8, fontSize: 12 }} />
              <Bar dataKey="value" radius={[4, 4, 0, 0]} name="Value (B VND)">
                {waterfall.map((entry, i) => (
                  <Cell key={i} fill={entry.value >= 0 ? '#24B1B1' : '#FF6060'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Cash Flow Trend */}
        <ChartCard title={language === 'vi' ? 'Biểu đồ xu hướng dòng tiền hoạt động' : 'Operating Cash Flow Trend'} subtitle="Monthly (B VND)">
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={d.cashFlowTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E3348" />
              <XAxis dataKey="month" stroke="#64748B" fontSize={11} />
              <YAxis stroke="#64748B" fontSize={11} />
              <Tooltip contentStyle={{ backgroundColor: '#162230', border: '1px solid #1E3348', borderRadius: 8, fontSize: 12 }} />
              <Line type="monotone" dataKey="value" stroke="#E89951" strokeWidth={2} dot={{ fill: '#E89951', r: 3 }} name="Cash Flow" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Margin by Category */}
        <ChartCard title={language === 'vi' ? 'Biên lợi nhuận theo danh mục sản phẩm' : 'Margin by Category'}>
          <DataTable
            columns={[
              { key: 'category', label: language === 'vi' ? 'Danh mục sản phẩm' : 'Category' },
              { key: 'gross', label: language === 'vi' ? 'Biên lợi nhuận gộp' : 'Gross Margin', render: (v) => `${v}%` },
              { key: 'net', label: language === 'vi' ? 'Biên lợi nhuận ròng' : 'Net Margin', render: (v) => `${v}%` },
            ]}
            data={marginByCategory}
          />
        </ChartCard>

        {/* EBIT Contribution by Channel (Only shown when viewing all segments) */}
        <ChartCard title={language === 'vi' ? 'Đóng góp EBIT theo kênh bán hàng' : 'EBIT Contribution by Channel'}>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={d.ebitByChannel} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#1E3348" />
              <XAxis type="number" stroke="#64748B" fontSize={11} />
              <YAxis dataKey="channel" type="category" stroke="#64748B" fontSize={11} width={100} />
              <Tooltip contentStyle={{ backgroundColor: '#162230', border: '1px solid #1E3348', borderRadius: 8, fontSize: 12 }} />
              <Bar dataKey="ebit" fill="#007979" radius={[0, 4, 4, 0]} name="EBIT (B VND)" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>


    </div>
  );
}
