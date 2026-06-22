import { useCallback } from 'react';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useFirestoreCollection } from '../hooks/useFirestore';
import { mockProcurement } from '../data/mockData';
import KpiCard from '../components/ui/KpiCard';
import ChartCard from '../components/ui/ChartCard';
import DataTable from '../components/ui/DataTable';
import { SkeletonCard, SkeletonChart } from '../components/ui/SkeletonLoader';
import { useTheme } from '../contexts/ThemeContext';
import { Bot } from 'lucide-react';

const COLORS = ['#4BB8FA', '#24B1B1', '#9FA1FF', '#E89951', '#F43F5E'];

export default function Procurement() {
  const { language, t } = useTheme();
  const mockFn = useCallback(() => mockProcurement(), []);
  const { data, loading } = useFirestoreCollection('procurement', mockFn);
  const d = data[0];

  if (loading || !d) {
    return (
      <div className="space-y-6">
        <h1 className="text-xl font-bold text-text-primary">{t('Procurement')}</h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{[...Array(4)].map((_, i) => <SkeletonCard key={i} />)}</div>
        <SkeletonChart />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-text-primary">{t('Procurement')}</h1>
        <p className="text-sm text-text-muted mt-0.5">
          {language === 'vi' 
            ? 'Theo dõi chi phí vật tư, hiệu suất nhà cung cấp và chu kỳ thanh toán' 
            : 'Sourcing, supplier performance, purchase price variance, and savings'}
        </p>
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
              <p><span className="text-positive font-semibold">Lợi thế (Advantage):</span> Tỷ lệ chính xác của đơn đặt hàng (PO Accuracy) đạt trên 95%, tiết kiệm mua hàng vượt kỳ vọng.</p>
              <p><span className="text-red-alert font-semibold">Rủi ro (Risk):</span> Chi phí vật liệu đóng gói có xu hướng tăng, chất lượng giao hàng của một số nhà cung cấp (Supplier Quality) suy giảm nhẹ.</p>
              <p><span className="text-amber-brand font-semibold">Hành động (Action):</span> Tìm kiếm thêm 2 nhà cung cấp bao bì thay thế để đa dạng hóa nguồn cung và đàm phán lại SLA.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main KPIs at the top: Cost Saving, Lead Time, OTIF, Defect Rate */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KpiCard label={t('Cost Saving')} value={d.costSaving} unit="B VND" change={15} trend="up" status="good" />
        <KpiCard label={t('Lead Time')} value={d.leadTime} unit="days" change={-1.5} trend="down" status="good" />
        <KpiCard label={t('OTIF')} value={d.otif} unit="%" change={2.1} trend="up" />
        <KpiCard label={t('Defect Rate')} value={d.supplierDefectRate} unit="%" change={-0.2} trend="down" status="good" />
      </div>

      {/* Secondary KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KpiCard label={t('PPV')} value={d.ppv} unit="%" change={d.ppv} trend={d.ppv < 0 ? 'down' : 'up'} />
        <KpiCard label={t('Supplier Quality')} value={d.supplierQualityScore} unit="/100" />
        <KpiCard label={t('PO Accuracy')} value={d.poAccuracy} unit="%" />
        <KpiCard label={t('Procurement ROI')} value={d.procurementROI} unit="x" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Supplier Scorecard */}
        <ChartCard title={language === 'vi' ? 'Bảng điểm đánh giá nhà cung cấp chính' : 'Supplier Scorecard'} subtitle="Quality / Delivery / Price (%)">
          <ResponsiveContainer width="100%" height={280}>
            <RadarChart data={d.supplierScorecard.map((s) => ({ ...s, name: s.supplier.split(' ')[0] }))}>
              <PolarGrid stroke="#1E3348" />
              <PolarAngleAxis dataKey="name" stroke="#94A3B8" fontSize={10} />
              <PolarRadiusAxis stroke="#1E3348" fontSize={10} domain={[0, 100]} />
              <Radar dataKey="quality" stroke="#007979" fill="#007979" fillOpacity={0.15} name="Quality" />
              <Radar dataKey="delivery" stroke="#E89951" fill="#E89951" fillOpacity={0.15} name="Delivery" />
              <Radar dataKey="price" stroke="#39B1D1" fill="#39B1D1" fillOpacity={0.15} name="Price" />
              <Legend iconType="circle" iconSize={6} wrapperStyle={{ fontSize: 10 }} />
              <Tooltip contentStyle={{ backgroundColor: '#162230', border: '1px solid #1E3348', borderRadius: 8, fontSize: 12 }} />
            </RadarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Spend by Category */}
        <ChartCard title={language === 'vi' ? 'Phân bổ ngân sách mua sắm theo nhóm hàng' : 'Spend by Category'} subtitle="B VND">
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={d.categorySpend} dataKey="spend" nameKey="category" cx="50%" cy="50%" innerRadius={50} outerRadius={85} paddingAngle={3} strokeWidth={0}>
                {d.categorySpend.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#162230', border: '1px solid #1E3348', borderRadius: 8, fontSize: 12 }} formatter={(v) => `${v}B VND`} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Cost vs Budget Trend */}
        <ChartCard title={language === 'vi' ? 'Xu hướng chi tiêu thực tế so với ngân sách' : 'Cost vs Budget Trend'} subtitle="Monthly (B VND)">
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={d.costTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E3348" />
              <XAxis dataKey="month" stroke="#64748B" fontSize={11} />
              <YAxis stroke="#64748B" fontSize={11} />
              <Tooltip contentStyle={{ backgroundColor: '#162230', border: '1px solid #1E3348', borderRadius: 8, fontSize: 12 }} />
              <Line type="monotone" dataKey="actual" stroke="#24B1B1" strokeWidth={2} name="Actual" />
              <Line type="monotone" dataKey="budget" stroke="#E89951" strokeWidth={2} strokeDasharray="5 5" name="Budget" />
              <Legend iconType="line" wrapperStyle={{ fontSize: 11 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Supplier Details Table */}
        <ChartCard title={language === 'vi' ? 'Đánh giá chi tiết nhà cung cấp' : 'Supplier Details'}>
          <DataTable
            columns={[
              { key: 'supplier', label: language === 'vi' ? 'Nhà cung cấp' : 'Supplier' },
              { key: 'overall', label: language === 'vi' ? 'Tổng điểm' : 'Score', render: (v) => <span className={v >= 90 ? 'text-positive font-bold' : v >= 85 ? 'text-amber-brand font-bold' : 'text-red-alert font-bold'}>{v}</span> },
              { key: 'quality', label: language === 'vi' ? 'Chất lượng' : 'Quality' },
              { key: 'delivery', label: language === 'vi' ? 'Giao hàng' : 'Delivery' },
            ]}
            data={d.supplierScorecard}
          />
        </ChartCard>
      </div>


    </div>
  );
}
