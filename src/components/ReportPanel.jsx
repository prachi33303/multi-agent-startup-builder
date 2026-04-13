import { useState } from 'react'

const TABS = [
  { key: 'market',    label: '📊 Market' },
  { key: 'product',   label: '🛠️ Product' },
  { key: 'finance',   label: '💰 Finance' },
  { key: 'marketing', label: '📣 Marketing' },
  { key: 'summary',   label: '📋 Full Report' },
]

function SectionLabel({ children }) {
  return <div className="section-label">{children}</div>
}

function Tags({ items }) {
  if (!items?.length) return <p className="dim">—</p>
  return (
    <div className="tags">
      {items.map((item, i) => (
        <span key={i} className="tag">{item}</span>
      ))}
    </div>
  )
}

function TextBlock({ children }) {
  return <p className="text-block">{children || '—'}</p>
}

function MarketPanel({ data }) {
  return (
    <div>
      <SectionLabel>Market Size</SectionLabel>
      <TextBlock>{data.market_size}</TextBlock>

      <SectionLabel>Target Audience</SectionLabel>
      <TextBlock>{data.target_audience}</TextBlock>

      <SectionLabel>Top Competitors</SectionLabel>
      <Tags items={data.competitors} />

      <SectionLabel>Key Opportunities</SectionLabel>
      <Tags items={data.opportunities} />

      <SectionLabel>Market Trends</SectionLabel>
      <Tags items={data.trends} />
    </div>
  )
}

function ProductPanel({ data }) {
  return (
    <div>
      <SectionLabel>MVP Features</SectionLabel>
      <Tags items={data.mvp_features} />

      <SectionLabel>User Flow</SectionLabel>
      <Tags items={data.user_flow} />

      <SectionLabel>Product Roadmap</SectionLabel>
      <Tags items={data.roadmap} />
    </div>
  )
}

function FinancePanel({ data }) {
  return (
    <div>
      <SectionLabel>Estimated Build Cost</SectionLabel>
      <TextBlock>{data.estimated_cost}</TextBlock>

      <SectionLabel>Pricing Model</SectionLabel>
      <TextBlock>{data.pricing_model}</TextBlock>

      <SectionLabel>Revenue Projection</SectionLabel>
      <TextBlock>{data.revenue_projection}</TextBlock>

      <SectionLabel>Break-Even</SectionLabel>
      <TextBlock>{data.break_even}</TextBlock>

      <SectionLabel>Pricing Tiers</SectionLabel>
      <div className="tiers-grid">
        {data.pricing_tiers?.map((tier, i) => (
          <div key={i} className="tier-card">
            <div className="tier-name">{tier.name}</div>
            <div className="tier-price">{tier.price}</div>
            <div className="tier-features">{tier.features}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function MarketingPanel({ data }) {
  return (
    <div>
      <SectionLabel>Target Segment</SectionLabel>
      <TextBlock>{data.target_segment}</TextBlock>

      <SectionLabel>Social Media Plan</SectionLabel>
      <Tags items={data.social_media_plan} />

      <SectionLabel>Campaign Ideas</SectionLabel>
      <Tags items={data.campaigns} />

      <SectionLabel>Branding Ideas</SectionLabel>
      <Tags items={data.branding_ideas} />

      <SectionLabel>Growth Hack</SectionLabel>
      <TextBlock>{data.growth_hack}</TextBlock>
    </div>
  )
}

function SummaryPanel({ report }) {
  return (
    <div>
      <SectionLabel>Idea</SectionLabel>
      <TextBlock>{report.idea}</TextBlock>

      <SectionLabel>Market Overview</SectionLabel>
      <TextBlock>Size: {report.market?.market_size}</TextBlock>
      <TextBlock>Audience: {report.market?.target_audience}</TextBlock>
      <TextBlock>Competitors: {report.market?.competitors?.join(', ')}</TextBlock>

      <SectionLabel>Product</SectionLabel>
      <TextBlock>MVP: {report.product?.mvp_features?.join(' · ')}</TextBlock>
      <TextBlock>Roadmap: {report.product?.roadmap?.join(' → ')}</TextBlock>

      <SectionLabel>Finance</SectionLabel>
      <TextBlock>Build Cost: {report.finance?.estimated_cost}</TextBlock>
      <TextBlock>Revenue (Y1): {report.finance?.revenue_projection}</TextBlock>
      <TextBlock>Break-Even: {report.finance?.break_even}</TextBlock>

      <SectionLabel>Marketing</SectionLabel>
      <TextBlock>Channels: {report.marketing?.social_media_plan?.join(', ')}</TextBlock>
      <TextBlock>Growth Hack: {report.marketing?.growth_hack}</TextBlock>
    </div>
  )
}

function ReportPanel({ report }) {
  const [activeTab, setActiveTab] = useState('market')

  function copyReport() {
    const text = `
STARTUP BUSINESS PLAN — ${report.idea}

MARKET
Size: ${report.market?.market_size}
Audience: ${report.market?.target_audience}
Competitors: ${report.market?.competitors?.join(', ')}

PRODUCT
MVP: ${report.product?.mvp_features?.join(', ')}
Roadmap: ${report.product?.roadmap?.join(' | ')}

FINANCE
Cost: ${report.finance?.estimated_cost}
Revenue Y1: ${report.finance?.revenue_projection}
Break-Even: ${report.finance?.break_even}

MARKETING
Channels: ${report.marketing?.social_media_plan?.join(', ')}
Growth Hack: ${report.marketing?.growth_hack}
    `.trim()
    navigator.clipboard.writeText(text)
    alert('Report copied to clipboard!')
  }

  return (
    <div className="report-panel">
      <div className="report-heading">📋 Your Business Plan</div>

      {/* Tabs */}
      <div className="tabs">
        {TABS.map(tab => (
          <button
            key={tab.key}
            className={`tab-btn ${activeTab === tab.key ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Panel Content */}
      <div className="tab-content">
        {activeTab === 'market'    && <MarketPanel    data={report.market} />}
        {activeTab === 'product'   && <ProductPanel   data={report.product} />}
        {activeTab === 'finance'   && <FinancePanel   data={report.finance} />}
        {activeTab === 'marketing' && <MarketingPanel data={report.marketing} />}
        {activeTab === 'summary'   && <SummaryPanel   report={report} />}
      </div>

      {/* Export */}
      <div className="export-row">
        <button className="export-btn primary" onClick={copyReport}>
          📋 Copy Report
        </button>
      </div>
    </div>
  )
}

export default ReportPanel