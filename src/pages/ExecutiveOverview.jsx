import { useCallback } from 'react';
import { 
  AreaChart, Area, ComposedChart, LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend 
} from 'recharts';
import { useFirestoreCollection } from '../hooks/useFirestore';
import { 
  mockExecutiveOverview,
  mockSalesTradeMarketing,
  mockMarketing,
  mockFinance,
  mockSupplyChain,
  mockProcurement,
  mockProductionOperation,
  mockHumanResources,
  mockLegalAffairs
} from '../data/mockData';
import KpiCard from '../components/ui/KpiCard';
import ChartCard from '../components/ui/ChartCard';
import AlertBadge from '../components/ui/AlertBadge';
import DataTable from '../components/ui/DataTable';
import AiInsight from '../components/ui/AiInsight';
import FilterMultiSelect from '../components/ui/FilterMultiSelect';
import { SkeletonCard, SkeletonChart } from '../components/ui/SkeletonLoader';
import { useTheme } from '../contexts/ThemeContext';
import { ArrowUpRight, ArrowDownRight, Bot, Zap, ShieldAlert, TrendingUp } from 'lucide-react';

const COLORS = ['#4BB8FA', '#24B1B1', '#9FA1FF', '#E89951', '#F43F5E'];

export default function ExecutiveOverview() {
  const mockFn = useCallback(() => mockExecutiveOverview(), []);
  const { data, loading } = useFirestoreCollection('executive_overview', mockFn);
  const { timePeriod, t, language, timeValue } = useTheme();
  
  const currentYear = timeValue ? timeValue.substring(0, 4) : '2026';

  // Load sibling mock data for cross-dept KPIs
  const salesData = mockSalesTradeMarketing()[0];
  const mktData = mockMarketing()[0];
  const finData = mockFinance()[0];
  const scData = mockSupplyChain()[0];
  const procData = mockProcurement()[0];
  const prodData = mockProductionOperation()[0];
  const hrData = mockHumanResources()[0];
  const legalData = mockLegalAffairs()[0];
  
  if (loading || !data[0]) {
    return (
      <div className="space-y-6">
        <h1 className="text-xl font-bold text-text-primary">Executive Overview</h1>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <SkeletonChart className="lg:col-span-2" />
          <SkeletonChart />
        </div>
      </div>
    );
  }

  const d = data[0];

  // Transform data based on timePeriod selection
  let displayRevenueTrend = d.revenueTrend.map((item, index) => {
    const growthVal = d.monthlyGrowth[index]?.actual || 12;
    const lyValue = Math.round(item.value / (1 + (growthVal / 100)));
    return { ...item, lyValue, growth: growthVal };
  });

  let displayMonthlyGrowth = d.monthlyGrowth;

  if (timePeriod === 'Quarter') {
    const q1Val = d.revenueTrend.slice(0, 3).reduce((acc, item) => acc + item.value, 0);
    const q2Val = d.revenueTrend.slice(3, 6).reduce((acc, item) => acc + item.value, 0);
    const q3Val = d.revenueTrend.slice(6, 9).reduce((acc, item) => acc + item.value, 0);
    const q4Val = d.revenueTrend.slice(9, 12).reduce((acc, item) => acc + item.value, 0);
    
    displayRevenueTrend = [
      { month: 'Q1', value: q1Val, lyValue: Math.round(q1Val / 1.118), growth: 11.8 },
      { month: 'Q2', value: q2Val, lyValue: Math.round(q2Val / 1.138), growth: 13.8 },
      { month: 'Q3', value: q3Val, lyValue: Math.round(q3Val / 1.140), growth: 14.0 },
      { month: 'Q4', value: q4Val, lyValue: Math.round(q4Val / 1.165), growth: 16.5 },
    ];
    displayMonthlyGrowth = [
      { month: 'Q1', actual: 11.8, target: 15 },
      { month: 'Q2', actual: 13.8, target: 15 },
      { month: 'Q3', actual: 14.0, target: 15 },
      { month: 'Q4', actual: 16.5, target: 15 },
    ];
  } else if (timePeriod === 'Year') {
    const yVal = d.revenueTrend.reduce((acc, item) => acc + item.value, 0);
    displayRevenueTrend = [
      { month: currentYear, value: yVal, lyValue: Math.round(yVal / 1.123), growth: 12.3 },
    ];
    displayMonthlyGrowth = [
      { month: currentYear, actual: 12.3, target: 15 },
    ];
  }

  // Calculate absolute values for channels
  const displayChannelData = d.revenueByChannel.map((item) => ({
    ...item,
    absolute: parseFloat((285.4 * (item.value / 100)).toFixed(1)),
    name: t(item.name)
  }));

  // Cross-dept KPIs
  const deptKpis = [
    {
      dept: 'Sales & Trade MKT',
      kpis: [
        { label: 'Net Sales', value: salesData.gt.netSales, unit: 'B VND', change: salesData.gt.growth, trend: 'up' },
        { label: t('Market Share'), value: salesData.gt.marketShare, unit: '%', change: 1.2, trend: 'up' }
      ]
    },
    {
      dept: 'Marketing',
      kpis: [
        { label: 'Brand Awareness', value: mktData.brandAwareness, unit: '%', change: 2.3, trend: 'up' },
        { label: 'MKT ROI', value: mktData.marketingROI, unit: 'x', change: 0.4, trend: 'up' }
      ]
    },
    {
      dept: 'Finance',
      kpis: [
        { label: 'Gross Margin', value: finData.grossMargin, unit: '%', change: -1.2, trend: 'down' },
        { label: 'Net Profit', value: finData.netProfit, unit: 'B VND', change: 8.5, trend: 'up' }
      ]
    },
    {
      dept: 'Supply Chain & QC',
      kpis: [
        { label: 'Forecast Accuracy', value: scData.forecastAccuracy, unit: '%', change: 1.5, trend: 'up' },
        { label: 'Near Expiry %', value: scData.nearExpiryPct, unit: '%', change: -0.4, trend: 'down' }
      ]
    },
    {
      dept: 'Procurement',
      kpis: [
        { label: 'Cost Saving', value: procData.costSaving, unit: 'B VND', change: 5.8, trend: 'up' },
        { label: 'Supplier Quality', value: procData.supplierQualityScore, unit: '%', change: 1.2, trend: 'up' }
      ]
    },
    {
      dept: 'Production & Operation',
      kpis: [
        { label: 'Line Efficiency', value: prodData.kpis.find(k => k.key === 'line_efficiency')?.value || 88.5, unit: '%', change: 2.3, trend: 'up' },
        { label: 'Waste Rate', value: prodData.kpis.find(k => k.key === 'waste_rate')?.value || 1.8, unit: '%', change: -0.2, trend: 'down' }
      ]
    },
    {
      dept: 'Human Resources',
      kpis: [
        { label: 'Headcount', value: hrData.headcount, unit: '', change: -24, trend: 'down' },
        { label: 'Turnover Rate', value: hrData.turnoverRate, unit: '%', change: -1.5, trend: 'down' }
      ]
    },
    {
      dept: 'Legal & Affairs',
      kpis: [
        { label: 'Compliance Rate', value: legalData.foodSafetyCompliance, unit: '%', change: 0.8, trend: 'up' },
        { label: 'Active Risks', value: legalData.legalRiskCount, unit: '', change: -1, trend: 'down' }
      ]
    }
  ];

  // AI Market Scanner & Insights Mock Data
  const aiMarketScanner = [
    { asset: 'BRENT CRUDE OIL', price: '$85.40/bbl', change: '+2.1%', context: language === 'vi' ? 'Căng thẳng Trung Đông kéo dài' : 'Middle East tensions' },
    { asset: 'GOLD (XAU)', price: '$2,450/oz', change: '+1.5%', context: language === 'vi' ? 'Nhu cầu trú ẩn an toàn tăng' : 'Safe-haven demand spikes' },
    { asset: 'USD/VND', price: '25,450', change: '+0.8%', context: language === 'vi' ? 'FED giữ nguyên lãi suất' : 'FED holds rates steady' },
    { asset: 'SUGAR (No.11)', price: '21.5c/lb', change: '+3.2%', context: language === 'vi' ? 'Mất mùa do El Nino' : 'Crop shortage due to El Nino' }
  ];

  const aiInsights = [
    { 
      type: 'risk', 
      title: language === 'vi' ? 'Rủi ro Biên lợi nhuận (Margin Risk)' : 'Gross Margin Risk', 
      desc: language === 'vi' ? 'Chi phí vận chuyển (Logistics) dự kiến tăng 5-7% do giá dầu leo thang. Giá đường thô tăng mạnh sẽ ảnh hưởng trực tiếp đến biên lợi nhuận của dòng sản phẩm Nước Yến & Yến Chưng.' : 'Logistics costs expected to rise 5-7% due to oil spikes. Raw sugar price surges will directly impact margins of Bird Nest Drink & Ready-to-eat Nest lines.' 
    },
    { 
      type: 'opportunity', 
      title: language === 'vi' ? 'Cơ hội Tỷ giá (FX Opportunity)' : 'FX Opportunity', 
      desc: language === 'vi' ? 'USD/VND tăng giá giúp cải thiện biên lợi nhuận cho các lô hàng xuất khẩu sang Mỹ và Trung Đông trong Quý tới.' : 'Stronger USD/VND improves profit margins for upcoming export shipments to the US and Middle East.' 
    }
  ];

  const aiRecommendations = [
    { 
      action: language === 'vi' ? 'Khoá giá nguyên vật liệu (Hedging)' : 'Material Price Hedging', 
      detail: language === 'vi' ? 'Đề xuất ký hợp đồng kỳ hạn 6 tháng (Forward Contract) với nhà cung cấp Đường tinh luyện Biên Hoà ở mức giá hiện tại để tránh chu kỳ lạm phát sắp tới.' : 'Recommend signing a 6-month forward contract with local sugar suppliers at current prices to hedge against incoming inflation cycle.' 
    },
    { 
      action: language === 'vi' ? 'Tối ưu Vận tải (Logistics Shift)' : 'Logistics Optimization', 
      detail: language === 'vi' ? 'Chuyển dịch 20% sản lượng giao hàng tuyến Bắc-Nam từ đường bộ sang đường biển/đường sắt để giảm thiểu tác động của giá nhiên liệu.' : 'Shift 20% of North-South distribution volume from road transport to sea/rail to mitigate fuel price impact.' 
    },
    { 
      action: language === 'vi' ? 'Điều chỉnh giá bán (Pricing Action)' : 'Selective Price Adjustment', 
      detail: language === 'vi' ? 'Xem xét tăng giá 2-3% đối với dòng Nước Yến (sản phẩm chịu ảnh hưởng nặng từ giá đường) vào đầu Quý sau để bảo vệ biên lợi nhuận.' : 'Consider a 2-3% price increase for Bird Nest Drinks (heavily impacted by sugar prices) early next quarter to protect margins.' 
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-text-primary">{t('Executive Overview')}</h1>
          <p className="text-sm text-text-muted mt-0.5">{t('Real-time business health at a glance')}</p>
        </div>
        <div className="flex items-center gap-4">
          <FilterMultiSelect
            label="Kênh phân phối"
            options={d.revenueByChannel.map(c => ({ value: c.name, label: c.name }))}
            selected={['all']}
            onChange={(selected) => console.log('Selected channels:', selected)}
          />
          <span className="text-xs text-text-muted bg-surface-card px-3 py-1.5 rounded-full border border-border-subtle whitespace-nowrap hidden sm:inline-block">
            {t('Last updated: just now')}
          </span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
        {/* Added Net Sales KPI */}
        <KpiCard 
          label={t('Net Sales')} 
          value={parseFloat((d.kpis[0].value * 0.95).toFixed(1))} // Mock calculation
          unit="B VND" 
          change={12.5} 
          trend="up" 
          status="good" 
        />
        {d.kpis.map((kpi) => (
          <KpiCard 
            key={kpi.key} 
            label={t(kpi.label)} 
            value={kpi.value} 
            unit={kpi.unit} 
            change={kpi.change} 
            trend={kpi.trend} 
            status={kpi.status} 
          />
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Revenue Trend - Composed Chart */}
        <ChartCard title={t('Revenue Trend')} subtitle={language === 'vi' ? 'Doanh thu (Cột - Tỷ VND) & Tăng trưởng (Đường - %)' : 'Revenue (Bar - B VND) & Growth (Line - %)'} className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={260}>
            <ComposedChart data={displayRevenueTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E3348" />
              <XAxis dataKey="month" stroke="#64748B" fontSize={11} />
              <YAxis yAxisId="left" stroke="#64748B" fontSize={11} label={{ value: 'Revenue', angle: -90, position: 'insideLeft', style: { fill: '#64748B', fontSize: 10 } }} />
              <YAxis yAxisId="right" orientation="right" stroke="#64748B" fontSize={11} label={{ value: 'Growth %', angle: 90, position: 'insideRight', style: { fill: '#64748B', fontSize: 10 } }} />
              
              <Tooltip 
                contentStyle={{ backgroundColor: '#162230', border: '1px solid #1E3348', borderRadius: 8, fontSize: 12 }} 
                formatter={(value, name) => {
                  if (name.includes('Growth') || name.includes('Tăng trưởng')) return [`${value}%`, name];
                  return [`${value} B VND`, name];
                }}
              />
              <Bar yAxisId="left" dataKey="lyValue" name={language === 'vi' ? `Năm trước (${parseInt(currentYear) - 1})` : `Last Year (${parseInt(currentYear) - 1})`} fill="#1E3348" radius={[4, 4, 0, 0]} />
              <Bar yAxisId="left" dataKey="value" name={language === 'vi' ? `Năm nay (${currentYear})` : `This Year (${currentYear})`} fill="#24B1B1" radius={[4, 4, 0, 0]} />
              <Line yAxisId="right" type="monotone" dataKey="growth" name={language === 'vi' ? `Tăng trưởng (%)` : `Growth (%)`} stroke="#E89951" strokeWidth={2} dot={{ r: 3 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Row 2: Revenue By Channel and Monthly Growth */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Revenue by Channel - Pie Chart */}
        <ChartCard title={t('Revenue by Channel')} subtitle={t('Distribution (%)')}>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={displayChannelData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} strokeWidth={0}>
                {displayChannelData.map((entry, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#162230', border: '1px solid #1E3348', borderRadius: 8, fontSize: 12 }} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11, color: '#94A3B8' }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Absolute Revenue by Channel - Bar Chart */}
        <ChartCard title={t('Revenue by Channel')} subtitle={t('Absolute Value (B VND)')}>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={displayChannelData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E3348" />
              <XAxis dataKey="name" stroke="#64748B" fontSize={11} />
              <YAxis stroke="#64748B" fontSize={11} />
              <Tooltip contentStyle={{ backgroundColor: '#162230', border: '1px solid #1E3348', borderRadius: 8, fontSize: 12 }} formatter={(v) => [`${v} B VND`, t('Revenue')]} />
              <Bar dataKey="absolute" fill="#39B1D1" radius={[4, 4, 0, 0]}>
                {displayChannelData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Monthly Growth vs Target */}
        <ChartCard title={t('Monthly Growth vs Target')} subtitle={language === 'vi' ? `Thực tế (%) so với Mục tiêu (15%)` : `Actual (%) vs Target (15%)`}>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={displayMonthlyGrowth}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E3348" />
              <XAxis dataKey="month" stroke="#64748B" fontSize={11} interval={0} />
              <YAxis stroke="#64748B" fontSize={11} />
              <Tooltip contentStyle={{ backgroundColor: '#162230', border: '1px solid #1E3348', borderRadius: 8, fontSize: 12 }} />
              <Line type="monotone" dataKey="actual" stroke="#24B1B1" strokeWidth={3} dot={{ r: 4 }} name={language === 'vi' ? `Thực tế (${currentYear})` : `Actual (${currentYear})`} />
              <Line type="stepAfter" dataKey="target" stroke="#E89951" strokeDasharray="5 5" strokeWidth={2} dot={false} name={language === 'vi' ? `Mục tiêu (${currentYear})` : `Target (${currentYear})`} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Row 3: Alerts & Department KPIs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Alert Panel */}
        <div className="bg-surface-card rounded-xl border border-border-subtle p-5 lg:col-span-1">
          <h3 className="text-sm font-semibold text-text-primary mb-4">⚠️ {t('Active Alerts')}</h3>
          <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
            {d.alerts.map((alert) => (
              <AlertBadge key={alert.id} level={alert.level} message={alert.message} dept={alert.dept} time={alert.time} />
            ))}
          </div>
        </div>

        {/* Department KPIs Quick View */}
        <div className="bg-surface-card rounded-xl border border-border-subtle p-5 lg:col-span-2">
          <h3 className="text-sm font-semibold text-text-primary mb-4">📊 {t('Department KPIs Quick View')}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[300px] overflow-y-auto pr-1">
            {deptKpis.map((deptItem) => (
              <div key={deptItem.dept} className="p-3 bg-surface rounded-lg border border-border-subtle flex flex-col justify-between">
                <span className="text-xs font-bold text-amber-brand uppercase tracking-wider">{t(deptItem.dept)}</span>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {deptItem.kpis.map((kpi, idx) => (
                    <div key={idx} className="flex flex-col">
                      <span className="text-[10px] text-text-muted">{kpi.label}</span>
                      <div className="flex items-baseline gap-1 mt-0.5">
                        <span className="text-xs font-black text-text-primary">
                          {typeof kpi.value === 'number' ? kpi.value.toLocaleString() : kpi.value}
                        </span>
                        <span className="text-[9px] text-text-muted">{kpi.unit}</span>
                      </div>
                      <div className={`flex items-center gap-0.5 text-[9px] mt-0.5 ${kpi.trend === 'up' ? 'text-positive' : 'text-negative'}`}>
                        {kpi.trend === 'up' ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
                        <span>{kpi.change > 0 ? `+${kpi.change}` : kpi.change}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 4: AI Market Scanner & Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* AI Market Scanner */}
        <div className="bg-gradient-to-br from-surface-card to-surface-card border border-teal-brand/30 rounded-xl p-5 relative overflow-hidden shadow-[0_0_15px_rgba(36,177,177,0.1)]">
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <Bot size={120} />
          </div>
          <div className="flex items-center gap-2 mb-4">
            <Bot className="text-teal-brand" size={20} />
            <h3 className="text-md font-bold text-text-primary">{language === 'vi' ? 'AI Market Scanner (Quét Thị trường Toàn cầu)' : 'AI World Market Scanner'}</h3>
            <span className="ml-2 text-[10px] font-bold px-2 py-0.5 rounded-full bg-teal-brand/20 text-teal-light border border-teal-brand/30 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-brand animate-pulse"></span>
              LIVE
            </span>
          </div>
          
          <div className="mb-5 relative z-10">
            <DataTable
              columns={[
                { key: 'asset', label: language === 'vi' ? 'Chỉ số / Hàng hoá' : 'Asset / Index', render: (v) => <span className="font-semibold text-text-primary">{v}</span> },
                { key: 'price', label: language === 'vi' ? 'Giá hiện tại' : 'Current Price', render: (v) => <span className="font-mono text-xs">{v}</span> },
                { key: 'change', label: language === 'vi' ? 'Biến động' : 'Change', render: (v) => <span className={`font-bold ${v.includes('-') ? 'text-red-alert' : 'text-positive'}`}>{v}</span> },
                { key: 'context', label: language === 'vi' ? 'Bối cảnh (AI phân tích)' : 'AI Context' }
              ]}
              data={aiMarketScanner}
            />
          </div>

          <div className="space-y-3 relative z-10">
            {aiInsights.map((insight, idx) => (
              <div key={idx} className={`p-3 rounded-lg border ${insight.type === 'risk' ? 'bg-red-alert/5 border-red-alert/20' : 'bg-positive/5 border-positive/20'} flex gap-3`}>
                <div className="mt-0.5">
                  {insight.type === 'risk' ? <ShieldAlert className="text-red-alert" size={16} /> : <TrendingUp className="text-positive" size={16} />}
                </div>
                <div>
                  <h4 className={`text-xs font-bold mb-1 ${insight.type === 'risk' ? 'text-red-alert' : 'text-positive'}`}>{insight.title}</h4>
                  <p className="text-xs text-text-secondary leading-relaxed">{insight.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Insight Summary */}
        <div className="flex flex-col gap-4">
          <AiInsight 
            advantage="USD/VND tăng giá giúp cải thiện biên lợi nhuận xuất khẩu sang Mỹ và Trung Đông."
            risk="Chi phí vận chuyển (Logistics) dự kiến tăng 5-7% do giá dầu leo thang."
            action="Chuyển dịch 20% sản lượng giao hàng tuyến Bắc-Nam từ đường bộ sang đường biển/đường sắt."
          />
          <AiInsight 
            risk="Giá đường thô tăng mạnh ảnh hưởng trực tiếp đến dòng Nước Yến & Yến Chưng."
            action="Ký hợp đồng kỳ hạn 6 tháng (Forward Contract) với nhà cung cấp Đường tinh luyện Biên Hoà."
          />
        </div>
      </div>
    </div>
  );
}
