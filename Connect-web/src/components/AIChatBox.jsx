import { useMemo, useState } from 'react'
import { Bot, Send, Sparkles } from 'lucide-react'
import '../styles/AIChatBox.css'

const quickPrompts = [
  'Find a trusted plumber near me',
  'Need an electrician for urgent repair',
  'Show me the best-rated mechanic',
  'Help me book a painter for today'
]

function getAIReply(message) {
  const text = message.toLowerCase()

  if (/plumb|pipe|drain|leak/.test(text)) {
    return 'I recommend starting with a verified plumber. I can help you shortlist one by location, rating, and availability for same-day service.'
  }

  if (/electric|wiring|light|outlet/.test(text)) {
    return 'An electrician is the best fit for wiring, lighting, or outlet issues. I can suggest the fastest available professional from your area.'
  }

  if (/mechan|car|engine|tire/.test(text)) {
    return 'A mechanic is ideal for car diagnostics and repairs. I can help you compare nearby providers by rating and response speed.'
  }

  if (/paint|wall|interior|exterior/.test(text)) {
    return 'For painting jobs, I would prioritize providers with strong ratings and clear pricing. I can help you match the right painter quickly.'
  }

  if (/book|schedule|today|urgent|available/.test(text)) {
    return 'I can help you choose the best available provider and suggest the fastest booking option for your needs.'
  }

  return 'I can help you find trusted service providers, compare ratings, and suggest the best next step for home repairs or maintenance.'
}

export default function AIChatBox() {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      text: 'Hi! I am your AI Connect assistant. Ask me for a plumber, electrician, mechanic, or painter and I will guide you to the best option.'
    }
  ])

  const suggestions = useMemo(() => quickPrompts, [])

  const handleSend = (text = input.trim()) => {
    if (!text) return

    const nextUserMessage = { id: Date.now(), role: 'user', text }
    const nextAssistantMessage = {
      id: Date.now() + 1,
      role: 'assistant',
      text: getAIReply(text)
    }

    setMessages((prev) => [...prev, nextUserMessage, nextAssistantMessage])
    setInput('')
  }

  return (
    <section className="ai-chatbox-card">
      <div className="ai-chatbox-header">
        <div>
          <p className="eyebrow">AI-Powered Support</p>
          <h2>Meet your Connect AI assistant</h2>
          <p className="ai-chatbox-copy">Get fast recommendations, compare service categories, and find the best provider in minutes.</p>
        </div>
        <span className="ai-badge"><Sparkles size={16} /> Live AI help</span>
      </div>

      <div className="ai-chatbox-grid">
        <div className="ai-chatbox-panel">
          <div className="ai-chatbox-messages">
            {messages.map((message) => (
              <article key={message.id} className={`ai-message ${message.role}`}>
                <span className="ai-icon">{message.role === 'assistant' ? <Bot size={16} /> : 'You'}</span>
                <p>{message.text}</p>
              </article>
            ))}
          </div>

          <form
            className="ai-chatbox-input-row"
            onSubmit={(event) => {
              event.preventDefault()
              handleSend()
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask for a plumber, electrician, or booking help..."
            />
            <button type="submit" className="ai-send-btn" aria-label="Send AI prompt">
              <Send size={16} />
            </button>
          </form>
        </div>

        <aside className="ai-chatbox-sidebar">
          <h3>Quick prompts</h3>
          <ul>
            {suggestions.map((prompt) => (
              <li key={prompt}>
                <button type="button" onClick={() => handleSend(prompt)}>{prompt}</button>
              </li>
            ))}
          </ul>
          <div className="ai-tip-box">
            <strong>Why this helps</strong>
            <p>AI suggestions cut down search time and help you move from question to booking faster.</p>
          </div>
        </aside>
      </div>
    </section>
  )
}
