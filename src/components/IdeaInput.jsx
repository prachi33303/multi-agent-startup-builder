import { useState } from 'react'

function IdeaInput({ onRun, disabled }) {
  const [idea, setIdea] = useState('')

  return (
    <div className="input-box">
      <label>Your Startup Idea</label>

      <div className="input-row">
        <textarea
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder='e.g. A fitness app for college students'
          disabled={disabled}
        />
        <button
          onClick={() => onRun(idea)}
          disabled={disabled || !idea.trim()}
        >
          Build Plan →
        </button>
      </div>

      <div className="examples">
        <span>Try: </span>
        <button onClick={() => setIdea('A fitness app for college students')}>Fitness app</button>
        <button onClick={() => setIdea('An AI resume builder for freshers')}>AI resume builder</button>
        <button onClick={() => setIdea('A food delivery app for rural areas')}>Food delivery</button>
      </div>
    </div>
  )
}

export default IdeaInput