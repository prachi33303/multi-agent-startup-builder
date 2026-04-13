import { useState, useEffect } from 'react'

function ApiKeyInput({ onKey }) {
  const [key, setKey]     = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem('api_key')
    if (stored) {
      setKey(stored)
      setSaved(true)
      onKey(stored)
    }
  }, [])

  function handleSave() {
    if (!key.startsWith('sk-')) {
      alert('Invalid key! It should start with sk-')
      return
    }
    localStorage.setItem('api_key', key)
    setSaved(true)
    onKey(key)
  }

  function handleClear() {
    localStorage.removeItem('api_key')
    setKey('')
    setSaved(false)
    onKey('')
  }

  return (
    <div className={`api-banner ${saved ? 'saved' : ''}`}>
      <div className="api-dot" />
      <span className="api-text">
        {saved
          ? '✓ API key saved — ready to build!'
          : 'Enter your Anthropic API key to get started'}
      </span>
      {!saved && (
        <>
          <input
            type="password"
            placeholder="sk-ant-api03-..."
            value={key}
            onChange={e => setKey(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSave()}
            className="api-input"
          />
          <button onClick={handleSave} className="api-save-btn">
            Save Key
          </button>
        </>
      )}
      {saved && (
        <button onClick={handleClear} className="api-clear-btn">
          Change
        </button>
      )}
    </div>
  )
}

export default ApiKeyInput