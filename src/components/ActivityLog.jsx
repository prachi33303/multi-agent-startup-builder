import { useEffect, useRef } from 'react'

function ActivityLog({ logs }) {
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [logs])

  return (
    <div className="log-box">
      {logs.length === 0 ? (
        <p className="log-empty">Agent activity will appear here...</p>
      ) : (
        logs.map((entry, index) => (
          <div key={index} className="log-entry">
            <span className="log-time">{entry.time}</span>
            <span className={`log-msg ${entry.highlight ? 'highlight' : ''}`}>
              {entry.msg}
            </span>
          </div>
        ))
      )}
      <div ref={bottomRef} />
    </div>
  )
}

export default ActivityLog