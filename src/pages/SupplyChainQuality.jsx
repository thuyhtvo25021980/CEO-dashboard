import { useCallback, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { useFirestoreCollection } from '../hooks/useFirestore';
import { mockSupplyChain } from '../data/mockData';
import KpiCard from '../components/ui/KpiCard';
import ChartCard from '../components/ui/ChartCard';
import AlertBadge from '../components/ui/AlertBadge';
import DataTable from '../components/ui/DataTable';
import { SkeletonCard, SkeletonChart } from '../components/ui/SkeletonLoader';
import { useTheme } from '../contexts/ThemeContext';
import { Bot } from 'lucide-react';
import Procurement from './Procurement';

export default function SupplyChainQuality() {
  const { language, t } = useTheme();
  const [activeTab, setActiveTab] = useState('Demand Planning');
  const mockFn = useCallback(() => mockSupplyChain(), []);
  const { data, loading } = useFirestoreCollection('supply_chain', mockFn);
  const d = data[0];

  if (loading || !d) {
    return (
      <div className="space-y-6">
        <h1 className="text-xl font-bold text-text-primary">{t('Supply Chain & QC')}</h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{[...Array(4)].map((_, i) => <SkeletonCard key={i} />)}</div>
        <SkeletonChart />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-text-primary">{t('Supply Chain')}</h1>
        <p className="text-sm text-text-muted mt-0.5">
          {language === 'vi' 
            ? 'Quản trị chuỗi cung ứng, dự báo nhu cầu, kho bãi và mua sắm' 
            : 'Supply chain management, demand planning, logistics and procurement'}
        </p>
      </div>

      {/* Sub-tabs Navigation */}
      <div className="flex border-b border-border-subtle overflow-x-auto no-scrollbar">
        {['Demand Planning', 'Supply Planning', 'Procurement', 'Logistic', 'Customer Service'].map((tab) => (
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

      {activeTab === 'Procurement' ? (
        <Procurement />
      ) : (
        <>
          <div>
            <h2 className="text-xl font-bold text-text-primary">{t(activeTab)}</h2>
            <p className="text-sm text-text-muted mt-0.5">
              {language === 'vi' 
                ? (activeTab === 'Demand Planning' ? 'Dự báo và lên kế hoạch nhu cầu thị trường' :
                   activeTab === 'Supply Planning' ? 'Lên kế hoạch cung ứng và cân đối năng lực sản xuất' :
                   activeTab === 'Logistic' ? 'Quản lý kho bãi, vận tải và chi phí phân phối' :
                   'Quản lý dịch vụ khách hàng, đơn hàng và mức độ hài lòng')
                : `${activeTab} overview and key performance metrics`}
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
              <p><span className="text-positive font-semibold">Lợi thế (Advantage):</span> Tỷ lệ giao hàng đúng hạn (OTD Rate) đạt chuẩn và tỷ lệ hàng phế phẩm (Quality Defect) giảm.</p>
              <p><span className="text-red-alert font-semibold">Rủi ro (Risk):</span> Giá trị hàng chậm luân chuyển (Slow-moving) và hàng cận date đang tăng cao ở một số kho.</p>
              <p><span className="text-amber-brand font-semibold">Hành động (Action):</span> Chạy chương trình bán chéo (cross-sell) hoặc xả hàng tồn với chiết khấu sâu để giải phóng kho bãi ngay lập tức.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main KPIs Row 1 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KpiCard label={t('Forecast Accuracy')} value={d.forecastAccuracy} unit="%" change={2.5} trend="up" />
        <KpiCard label={t('Forecast Error')} value={d.forecastError} unit="%" change={-2.5} trend="down" status="good" />
        <KpiCard label={t('Slow-Moving %')} value={d.slowMovingPct} unit="%" change={1.2} trend="up" status="warning" />
        <KpiCard label={t('Slow-Moving Value')} value={d.slowMovingValue} unit="B VND" />
      </div>

      {/* Main KPIs Row 2 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KpiCard label={t('Near-Expiry Inv.')} value={d.nearExpiryValue} unit="B VND" change={d.nearExpiryPct} trend="up" status="warning" />
        <KpiCard label={t('OTD Rate')} value={d.otd} unit="%" />
        <KpiCard label={t('Quality Defect')} value={d.qualityDefectRate} unit="%" change={-0.3} trend="down" status="good" />
        <KpiCard label={t('Complaint Rate')} value={d.complaintRate} unit="%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Forecast Accuracy Trend */}
        <ChartCard title={language === 'vi' ? 'Xu hướng độ chính xác dự báo bán hàng' : 'Forecast Accuracy Trend'} subtitle="Monthly (%) vs 85% Target">
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={d.forecastTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E3348" />
              <XAxis dataKey="month" stroke="#64748B" fontSize={11} />
              <YAxis stroke="#64748B" fontSize={11} domain={[60, 100]} />
              <Tooltip contentStyle={{ backgroundColor: '#162230', border: '1px solid #1E3348', borderRadius: 8, fontSize: 12 }} />
              <ReferenceLine y={85} stroke="#E89951" strokeDasharray="5 5" label={{ value: 'Target 85%', fill: '#E89951', fontSize: 10 }} />
              <Line type="monotone" dataKey="accuracy" stroke="#24B1B1" strokeWidth={2} dot={{ fill: '#24B1B1', r: 3 }} name="Accuracy" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Inventory by Warehouse */}
        <ChartCard title={language === 'vi' ? 'Báo cáo hàng tồn kho theo kho hàng' : 'Inventory by Warehouse'} subtitle="Value & Risk (B VND)">
          <DataTable
            columns={[
              { key: 'warehouse', label: language === 'vi' ? 'Kho hàng' : 'Warehouse' },
              { key: 'value', label: language === 'vi' ? 'Giá trị tồn (Tỷ)' : 'Total (B)', render: (v) => `${v}B` },
              { key: 'nearExpiry', label: language === 'vi' ? 'Cận date' : 'Near-Expiry', render: (v) => <span className={v > 1 ? 'text-red-alert font-bold' : 'text-text-primary'}>{v}B</span> },
              { key: 'slowMoving', label: language === 'vi' ? 'Chậm luân chuyển' : 'Slow-Moving', render: (v) => <span className={v > 1.5 ? 'text-amber-brand font-bold' : 'text-text-primary'}>{v}B</span> },
            ]}
            data={d.inventoryByWarehouse}
          />
        </ChartCard>
      </div>

      <div className="bg-surface-card rounded-xl border border-border-subtle p-5">
        <h3 className="text-sm font-semibold text-text-primary mb-4">⚠️ {language === 'vi' ? 'Cảnh báo Chất lượng & Chuỗi cung ứng' : 'Quality & Supply Chain Alerts'}</h3>
        <div className="space-y-3">
          {d.qualityAlerts.map((a) => (
            <AlertBadge key={a.id} level={a.level} message={a.message} dept={a.product} time={a.time} />
          ))}
        </div>
      </div>
        </>
      )}
    </div>
  );
}
