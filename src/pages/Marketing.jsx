import { useCallback, useState } from 'react';
import { BarChart, Bar, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useFirestoreCollection } from '../hooks/useFirestore';
import { mockMarketing } from '../data/mockData';
import KpiCard from '../components/ui/KpiCard';
import ChartCard from '../components/ui/ChartCard';
import DataTable from '../components/ui/DataTable';
import { SkeletonCard, SkeletonChart } from '../components/ui/SkeletonLoader';
import { useTheme } from '../contexts/ThemeContext';
import { Bot } from 'lucide-react';
import { Sparkles, Layers } from 'lucide-react';

const COLORS = ['#4BB8FA', '#24B1B1', '#9FA1FF', '#E89951', '#F43F5E'];

export default function Marketing() {
  const { language, t } = useTheme();
  const [subTab, setSubTab] = useState('brand'); // 'brand' or 'category'
  const mockFn = useCallback(() => mockMarketing(), []);
  const { data, loading } = useFirestoreCollection('marketing', mockFn);
  const d = data[0];

  // Detailed Brand KPIs Mock Data
  const brandMetrics = [
    { name: 'Yến Việt', awareness: '62.5%', share: '18.5%', sentiment: '82%', roi: '4.2x' },
    { name: 'Khánh Hòa', awareness: '78.2%', share: '25.3%', sentiment: '74%', roi: '3.1x' },
    { name: 'Sanest', awareness: '58.0%', share: '15.2%', sentiment: '79%', roi: '3.5x' },
    { name: 'NutriNest', awareness: '42.1%', share: '8.5%', sentiment: '85%', roi: '5.2x' }
  ];

  // Detailed Category KPIs Mock Data
  const categoryMetrics = [
    { name: language === 'vi' ? 'Tổ Yến Sào' : 'Raw Bird Nest', awareness: '55%', share: '12%', loyalty: '88%', adSpend: '1.2B' },
    { name: language === 'vi' ? 'Yến Chưng Sẵn' : 'Ready-to-eat Nest', awareness: '72%', share: '24%', loyalty: '76%', adSpend: '2.5B' },
    { name: language === 'vi' ? 'Cháo Yến' : 'Bird Nest Porridge', awareness: '48%', share: '32%', loyalty: '81%', adSpend: '0.8B' },
    { name: language === 'vi' ? 'Nước Yến' : 'Bird Nest Drink', awareness: '65%', share: '18%', loyalty: '68%', adSpend: '1.5B' },
    { name: language === 'vi' ? 'Hộp Quà Premium' : 'Premium Giftbox', awareness: '38%', share: '15%', loyalty: '90%', adSpend: '0.6B' }
  ];

  if (loading || !d) {
    return (
      <div className="space-y-6">
        <h1 className="text-xl font-bold text-text-primary">{t('Marketing')}</h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{[...Array(4)].map((_, i) => <SkeletonCard key={i} />)}</div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4"><SkeletonChart /><SkeletonChart /></div>
      </div>
    );
  }

  const brandRadar = [
    { metric: 'Awareness', value: d.brandAwareness },
    { metric: 'TOM', value: d.tomAwareness * 3 },
    { metric: 'Equity', value: d.brandEquity * 10 },
    { metric: 'Sentiment', value: d.brandSentiment },
    { metric: 'Penetration', value: d.brandPenetration * 2 },
    { metric: 'Power Index', value: d.brandPowerIndex },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-text-primary">{t('Marketing')}</h1>
          <p className="text-sm text-text-muted mt-0.5">
            {language === 'vi' 
              ? 'Quản lý ngân sách tiếp thị, tỷ lệ hoàn vốn ROAS và hiệu suất các chiến dịch' 
              : 'Marketing budget, ROAS, and campaign performance metrics'}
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
              <p><span className="text-positive font-semibold">Lợi thế (Advantage):</span> ROAS kênh Digital đang tăng 15%, chi phí trên mỗi lượt tương tác (CPE) giảm mạnh.</p>
              <p><span className="text-red-alert font-semibold">Rủi ro (Risk):</span> Tỷ lệ chuyển đổi (Conversion Rate) từ OOH (quảng cáo ngoài trời) giảm mạnh trong khi ngân sách không đổi.</p>
              <p><span className="text-amber-brand font-semibold">Hành động (Action):</span> Chuyển dịch 15% ngân sách OOH sang Digital Performance Ads trong tháng tới để tối ưu hóa hiệu quả.</p>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Cards: Reordered advertising & awareness (SOV, SOS, TOM, Brand Awareness) at the top */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KpiCard label={t('Share of Voice')} value={d.sov} unit="%" change={1.8} trend="up" status="good" />
        <KpiCard label={t('Share of Search')} value={d.sos} unit="%" change={2.3} trend="up" />
        <KpiCard label={t('TOM Awareness')} value={d.tomAwareness} unit="%" change={0.5} trend="up" />
        <KpiCard label={t('Brand Awareness')} value={d.brandAwareness} unit="%" change={3.2} trend="up" />
      </div>

      {/* ROI & Costs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KpiCard label={t('Marketing ROI')} value={d.marketingROI} unit="x" change={0.5} trend="up" />
        <KpiCard label={t('CAC')} value={(d.cac / 1000).toFixed(0)} unit="K VND" change={-8.2} trend="down" status="good" />
        <KpiCard label={t('CLV')} value={(d.clv / 1000000).toFixed(1)} unit="M VND" change={12} trend="up" />
        <KpiCard label={t('Brand Power Index')} value={d.brandPowerIndex} unit="/100" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Brand Health Radar */}
        <ChartCard title={language === 'vi' ? 'Biểu đồ sức khỏe thương hiệu' : 'Brand Health Radar'}>
          <ResponsiveContainer width="100%" height={280}>
            <RadarChart data={brandRadar}>
              <PolarGrid stroke="#1E3348" />
              <PolarAngleAxis dataKey="metric" stroke="#94A3B8" fontSize={11} />
              <PolarRadiusAxis stroke="#1E3348" fontSize={10} />
              <Radar dataKey="value" stroke="#24B1B1" fill="#24B1B1" fillOpacity={0.2} strokeWidth={2} name="Score" />
              <Tooltip contentStyle={{ backgroundColor: '#162230', border: '1px solid #1E3348', borderRadius: 8, fontSize: 12 }} />
            </RadarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Market Share by Brand */}
        <ChartCard title={language === 'vi' ? 'Thị phần ngành yến sào theo thương hiệu' : 'Market Share by Brand'}>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={d.marketShareByBrand} dataKey="share" nameKey="brand" cx="50%" cy="50%" innerRadius={50} outerRadius={85} paddingAngle={3} strokeWidth={0}>
                {d.marketShareByBrand.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#162230', border: '1px solid #1E3348', borderRadius: 8, fontSize: 12 }} formatter={(v) => `${v}%`} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Row 3: Category / Brand Detailed Tabs */}
      <div className="bg-surface-card rounded-xl border border-border-subtle p-5">
        <div className="flex items-center justify-between mb-4 border-b border-border-subtle/50 pb-3 flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Layers className="text-teal-light" size={18} />
            <h3 className="text-sm font-semibold text-text-primary">{t('Category / Brand KPIs')}</h3>
          </div>
          <div className="flex bg-surface rounded-lg p-0.5 border border-border-subtle/80">
            <button
              onClick={() => setSubTab('brand')}
              className={`px-3 py-1 text-xs font-bold rounded-md transition-all cursor-pointer ${subTab === 'brand' ? 'bg-teal-dark text-white' : 'text-text-muted hover:text-text-primary'}`}
            >
              {language === 'vi' ? 'Theo Thương hiệu' : 'By Brand'}
            </button>
            <button
              onClick={() => setSubTab('category')}
              className={`px-3 py-1 text-xs font-bold rounded-md transition-all cursor-pointer ${subTab === 'category' ? 'bg-teal-dark text-white' : 'text-text-muted hover:text-text-primary'}`}
            >
              {language === 'vi' ? 'Theo Danh mục' : 'By Category'}
            </button>
          </div>
        </div>

        {subTab === 'brand' ? (
          <DataTable
            columns={[
              { key: 'name', label: language === 'vi' ? 'Thương hiệu' : 'Brand' },
              { key: 'awareness', label: language === 'vi' ? 'Nhận diện thương hiệu' : 'Brand Awareness' },
              { key: 'share', label: language === 'vi' ? 'Thị phần (%)' : 'Market Share' },
              { key: 'sentiment', label: language === 'vi' ? 'Cảm xúc tích cực' : 'Positive Sentiment' },
              { key: 'roi', label: language === 'vi' ? 'Lợi nhuận MKT (ROI)' : 'Marketing ROI' }
            ]}
            data={brandMetrics}
          />
        ) : (
          <DataTable
            columns={[
              { key: 'name', label: language === 'vi' ? 'Danh mục sản phẩm' : 'Product Category' },
              { key: 'awareness', label: language === 'vi' ? 'Nhận diện danh mục' : 'Category Awareness' },
              { key: 'share', label: language === 'vi' ? 'Thị phần danh mục' : 'Category Share' },
              { key: 'loyalty', label: language === 'vi' ? 'Tỷ lệ trung thành khách hàng' : 'Customer Loyalty' },
              { key: 'adSpend', label: language === 'vi' ? 'Ngân sách quảng cáo' : 'Advertising Spend' }
            ]}
            data={categoryMetrics}
          />
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Campaign Performance */}
        <ChartCard title={language === 'vi' ? 'Hiệu quả các chiến dịch Marketing' : 'Campaign Performance'}>
          <DataTable
            columns={[
              { key: 'name', label: language === 'vi' ? 'Chiến dịch' : 'Campaign' },
              { key: 'spend', label: language === 'vi' ? 'Chi phí (Tỷ)' : 'Spend (B)', render: (v) => `${v}B` },
              { key: 'revenue', label: language === 'vi' ? 'Doanh số mang lại (Tỷ)' : 'Revenue (B)', render: (v) => `${v}B` },
              { key: 'roi', label: 'ROI', render: (v) => <span className={v >= 4 ? 'text-positive font-bold' : 'text-amber-brand font-bold'}>{v}x</span> },
            ]}
            data={d.campaignPerformance}
          />
        </ChartCard>

        {/* Brand Sentiment Trend */}
        <ChartCard title={language === 'vi' ? 'Xu hướng phản hồi thương hiệu' : 'Brand Sentiment Trend'} subtitle="Positive / Negative / Neutral (%)">
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={d.sentimentTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E3348" />
              <XAxis dataKey="month" stroke="#64748B" fontSize={11} />
              <YAxis stroke="#64748B" fontSize={11} />
              <Tooltip contentStyle={{ backgroundColor: '#162230', border: '1px solid #1E3348', borderRadius: 8, fontSize: 12 }} />
              <Area type="monotone" dataKey="positive" stackId="1" stroke="#22C55E" fill="#22C55E" fillOpacity={0.3} name={language === 'vi' ? 'Tích cực' : 'Positive'} />
              <Area type="monotone" dataKey="neutral" stackId="1" stroke="#64748B" fill="#64748B" fillOpacity={0.2} name={language === 'vi' ? 'Trung lập' : 'Neutral'} />
              <Area type="monotone" dataKey="negative" stackId="1" stroke="#EF4444" fill="#EF4444" fillOpacity={0.3} name={language === 'vi' ? 'Tiêu cực' : 'Negative'} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>


    </div>
  );
}
