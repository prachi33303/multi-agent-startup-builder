const AGENTS = [
  { key: 'coordinator', icon: '🎯', name: 'Coordinator' },
  { key: 'market',      icon: '📊', name: 'Market Research' },
  { key: 'product',     icon: '🛠️', name: 'Product Strategy' },
  { key: 'finance',     icon: '💰', name: 'Finance' },
  { key: 'marketing',   icon: '📣', name: 'Marketing' },
]

function AgentCard({ icon, name, status }) {
  return (
    <div className={`agent-card ${status}`}>
      <div className="agent-icon">{icon}</div>
      <div className="agent-name">{name}</div>
      <div className={`agent-status ${status}`}>
        {status === 'idle'    ? 'Idle'       : null}
        {status === 'running' ? 'Running...' : null}
        {status === 'done'    ? 'Done ✓'     : null}
      </div>
    </div>
  )
}

function AgentsGrid({ agentStates }) {
  return (
    <div className="agents-grid">
      {AGENTS.map(agent => (
        <AgentCard
          key={agent.key}
          icon={agent.icon}
          name={agent.name}
          status={agentStates[agent.key]}
        />
      ))}
    </div>
  )
}

export default AgentsGrid