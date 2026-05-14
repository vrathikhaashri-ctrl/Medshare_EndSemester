import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Bot, User, Zap, RefreshCw } from 'lucide-react'

const suggestions = [
  'Donate medicines',
  'Emergency support',
  'Find medicines near me',
  'Volunteer help',
  'AI screening',
]

const getTimestamp = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

const getBotReply = (message) => {
  const text = message.trim().toLowerCase()

  if (/\b(donate|donation|donating|donor|donors)\b/.test(text)) {
    return 'You can donate medicines by sharing information about available stock, expiry dates, and your preferred pickup location. MedShare connects your donation with NGOs, pharmacies, and volunteers in need.'
  }

  if (/\b(emergency|urgent|help now|life|critical|immediate)\b/.test(text)) {
    return 'For emergency support, provide the medicine name, quantity, and location. Our volunteer network and partner NGOs can prioritize urgent requests for fast delivery.'
  }

  if (/\b(find|nearby|near me|location|city|available)\b/.test(text) && /\b(medicine|medicines|stock|supply)\b/.test(text)) {
    return 'MedShare shows nearby medicines by location and category. Try sharing your city or the specific medicine name to find available stock close to you.'
  }

  if (/\b(volunteer|volunteers|help|pickup|delivery)\b/.test(text)) {
    return 'Volunteers help with medicine pickups and delivery. If you need support, mention your city and the medicine type so nearby helpers can respond quickly.'
  }

  if (/\b(ngo|ngos|organization|organization|charity|community)\b/.test(text)) {
    return 'NGOs can request medicines for camps, clinics, and relief programs. MedShare connects NGO needs with donated stock, volunteer support, and pharmacy partners.'
  }

  if (/\b(expiry|expire|expired|shelf life|best before)\b/.test(text)) {
    return 'MedShare tracks medicine expiry dates to reduce waste. Donate medicines with a safe expiry window and request urgent transfer for stock that needs quick use.'
  }

  if (/\b(ai|screening|screen|smart|prediction|intelligence)\b/.test(text)) {
    return 'Our AI screening helps match donated medicines to demand, flags possible expiry issues, and suggests the best distribution path for safe and timely delivery.'
  }

  if (/\b(request|requested|requesting|need|needs)\b/.test(text)) {
    return 'You can request medicines by specifying what you need, how many units, and where you are located. MedShare routes your request to the closest available donors, pharmacies, and volunteers.'
  }

  if (/\b(how|what|why|who)\b/.test(text) && /\b(medshare|work|works|service|platform)\b/.test(text)) {
    return 'MedShare connects donors, NGOs, pharmacies, and volunteers to reduce medicine waste. Use the chat to ask about donations, requests, emergency support, and nearby availability.'
  }

  return 'I can help you with medicine donations, volunteers, emergency support, and medicine availability.'
}

export default function AIChatPage() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hi! I\'m the MedShare AI Assistant 🤖 I can help you understand how to donate medicines, request them, use our AI features, and more. What would you like to know?',
      timestamp: getTimestamp(),
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = (text) => {
    const msg = text || input.trim()
    if (!msg || loading) return
    setInput('')
    setMessages(m => [...m, { role: 'user', content: msg, timestamp: getTimestamp() }])
    setLoading(true)

    setTimeout(() => {
      const reply = getBotReply(msg)
      setMessages(m => [...m, { role: 'assistant', content: reply, timestamp: getTimestamp() }])
      setLoading(false)
    }, 700)
  }

  const reset = () => {
    setMessages([{ role: 'assistant', content: 'Hi! I\'m the MedShare AI Assistant 🤖 How can I help you today?' }])
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-950 pt-24 pb-8 px-4">
      <div className="max-w-3xl mx-auto flex flex-col h-[calc(100vh-8rem)]">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center">
              <Bot size={20} className="text-white" />
            </div>
            <div>
              <h1 className="font-display font-bold text-slate-900 dark:text-white">AI Assistant</h1>
              <div className="flex items-center gap-1.5 text-xs text-green-500">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                Online
              </div>
            </div>
          </div>
          <button onClick={reset} className="btn-ghost text-sm gap-2">
            <RefreshCw size={14} /> Reset
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1 pb-4">
          <AnimatePresence>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  msg.role === 'assistant'
                    ? 'bg-gradient-to-br from-teal-500 to-emerald-500'
                    : 'bg-gradient-to-br from-slate-500 to-slate-600'
                }`}>
                  {msg.role === 'assistant' ? <Bot size={16} className="text-white" /> : <User size={16} className="text-white" />}
                </div>
                <div className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-teal-500 text-white rounded-tr-sm'
                    : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-tl-sm'
                }`}>
                  <div>{msg.content}</div>
                  <div className="mt-2 text-[11px] text-slate-400 dark:text-slate-500">{msg.timestamp}</div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {loading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center flex-shrink-0">
                <Bot size={16} className="text-white" />
              </div>
              <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-4 py-3 rounded-2xl rounded-tl-sm">
                <div className="flex gap-1.5">
                  {[0, 1, 2].map(i => (
                    <div key={i} className="w-2 h-2 rounded-full bg-teal-400 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Suggestions */}
        <div className="mb-3 flex flex-wrap gap-2">
          {suggestions.map(s => (
            <button
              key={s}
              onClick={() => sendMessage(s)}
              className="px-3 py-1.5 rounded-full text-xs font-medium bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-teal-400 hover:text-teal-600 dark:hover:text-teal-400 transition-all"
            >
              {s}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="flex gap-3">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
            placeholder="Ask about donating, requesting, AI features..."
            className="input flex-1"
            disabled={loading}
          />
          <button
            onClick={() => sendMessage()}
            disabled={loading || !input.trim()}
            className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center text-white hover:from-teal-600 hover:to-emerald-600 transition-all disabled:opacity-50 shadow-lg shadow-teal-500/30 flex-shrink-0"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}
