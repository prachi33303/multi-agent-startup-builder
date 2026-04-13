import { useState } from 'react'
import ReportPanel from './components/ReportPanel'
import IdeaInput    from './components/IdeaInput'
import AgentsGrid   from './components/AgentsGrid'
import ActivityLog  from './components/ActivityLog'
import ApiKeyInput  from './components/ApiKeyInput'
import { callAgent, parseJSON } from './utils/api'

const DEFAULT_STATES = {
  coordinator: 'idle',
  market:      'idle',
  product:     'idle',
  finance:     'idle',
  marketing:   'idle',
}

function App() {
  const [running, setRunning]         = useState(false)
  const [agentStates, setAgentStates] = useState(DEFAULT_STATES)
  const [logs, setLogs]               = useState([])
  const [apiKey, setApiKey]           = useState('')
  const [report, setReport]           = useState(null)

  function addLog(msg, highlight = false) {
    const time = new Date().toLocaleTimeString([], {
      hour: '2-digit', minute: '2-digit', second: '2-digit'
    })
    setLogs(prev => [...prev, { msg, time, highlight }])
  }

  function setAgent(name, status) {
    setAgentStates(prev => ({ ...prev, [name]: status }))
  }

  async function handleRun(idea) {
    if (!apiKey) { alert('Please enter your API key first!'); return }

    setRunning(true)
    setLogs([])
    setReport(null)
    setAgentStates(DEFAULT_STATES)

    try {
      // Coordinator
      addLog('Coordinator activated — starting pipeline...', true)
      setAgent('coordinator', 'running')
      await sleep(400)
      setAgent('coordinator', 'done')

      // Market Research Agent
      addLog('Market Research agent analyzing market...')
      setAgent('market', 'running')
      const marketRaw = await callAgent(
        apiKey,
        'You are a market research expert. Respond ONLY with valid JSON, no extra text. Format: {"market_size":"...","competitors":["...","...","..."],"opportunities":["...","..."],"target_audience":"...","trends":["...","..."]}',
        `Analyze the market for this startup idea: ${idea}`
      )
      const market = parseJSON(marketRaw) || {}
      setAgent('market', 'done')
      addLog('Market Research done → passing to Product agent', true)

      // Product Strategy Agent
      addLog('Product Strategy agent defining features...')
      setAgent('product', 'running')
      const productRaw = await callAgent(
        apiKey,
        'You are a product strategy expert. Respond ONLY with valid JSON, no extra text. Format: {"mvp_features":["...","...","...","..."],"user_flow":["...","...","..."],"roadmap":["Phase 1: ...","Phase 2: ...","Phase 3: ..."]}',
        `Startup idea: ${idea}. Market data: ${JSON.stringify(market)}. Define MVP features, user flow, and roadmap.`
      )
      const product = parseJSON(productRaw) || {}
      setAgent('product', 'done')
      addLog('Product Strategy done → Finance agent calculating...', true)

      // Finance Agent
      addLog('Finance agent estimating costs and pricing...')
      setAgent('finance', 'running')
      const financeRaw = await callAgent(
        apiKey,
        'You are a startup finance expert. Respond ONLY with valid JSON, no extra text. Format: {"estimated_cost":"...","pricing_model":"...","pricing_tiers":[{"name":"...","price":"...","features":"..."},{"name":"...","price":"...","features":"..."}],"revenue_projection":"...","break_even":"..."}',
        `Startup idea: ${idea}. Product: ${JSON.stringify(product)}. Estimate costs, pricing, and revenue.`
      )
      const finance = parseJSON(financeRaw) || {}
      setAgent('finance', 'done')
      addLog('Finance done → Marketing agent building strategy...', true)

      // Marketing Agent
      addLog('Marketing agent creating campaigns...')
      setAgent('marketing', 'running')
      const marketingRaw = await callAgent(
        apiKey,
        'You are a startup marketing expert. Respond ONLY with valid JSON, no extra text. Format: {"target_segment":"...","social_media_plan":["...","...","..."],"campaigns":["...","..."],"branding_ideas":["...","..."],"growth_hack":"..."}',
        `Startup idea: ${idea}. Target audience: ${market.target_audience}. Build a marketing strategy.`
      )
      const marketing = parseJSON(marketingRaw) || {}
      setAgent('marketing', 'done')

      addLog('✅ All agents complete! Business plan ready!', true)
      setReport({ idea, market, product, finance, marketing })

    } catch (err) {
      addLog('❌ Error: ' + err.message, true)
    }

    setRunning(false)
  }

  return (
    <div className="container">
      <h1>Multi-Agent Startup Builder</h1>
      <p className="subtitle">5 AI agents will build your complete business plan</p>

      <ApiKeyInput onKey={setApiKey} />
      <IdeaInput onRun={handleRun} disabled={running} />
      <AgentsGrid agentStates={agentStates} />
      <ActivityLog logs={logs} />

      {report && <ReportPanel report={report} />}
    </div>
  )
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

export default App