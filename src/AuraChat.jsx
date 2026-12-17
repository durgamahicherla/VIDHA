
import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiFetch } from './services/api'

function AuraChat() {
  const navigate = useNavigate()
  const messagesEndRef = useRef(null)

  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hey! I'm Aura, your AI Study Buddy ✨\n\nI'm here to help you learn, understand difficult topics, prepare for exams, and stay motivated.\n\nWhat would you like to learn today?"
    }
  ])

  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])


const sendMessage = async () => {
  if (!input.trim() || loading) return

  const userText = input.trim()
  const userMessage = { role: 'user', content: userText }
  const updatedMessages = [...messages, userMessage]

  setMessages(updatedMessages)
  setInput('')
  setLoading(true)

  try {
    const data = await apiFetch('/api/ai/chat', {
      method: 'POST',
      body: JSON.stringify({
        message: userText
      })
    })

    setMessages([
      ...updatedMessages,
      {
        role: 'assistant',
        content: data.reply
      }
    ])

  } catch (error) {
    console.error('Aura AI Error:', error)

    setMessages([
      ...updatedMessages,
      {
        role: 'assistant',
        content: error.message || 'Aura could not connect. Please try again.'
      }
    ])

  } finally {
    setLoading(false)
  }
}


  const suggestions = [
    'Explain Java OOP concepts',
    'Help me prepare for exams',
    'Create a study schedule',
    'Explain a difficult topic'
  ]

  return (
    <div className="min-h-screen flex flex-col text-white relative overflow-hidden"
      style={{ background: '#0D0B16' }}>

      {/* Background Glow */}
      <div className="fixed top-0 left-1/3 w-96 h-96 bg-purple-700/10 blur-[140px] pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-96 h-96 bg-violet-700/10 blur-[140px] pointer-events-none" />

      {/* Header */}
      <header
        className="relative z-10 flex items-center justify-between px-5 md:px-10 py-4 border-b border-[#62447C]/30"
        style={{ background: '#171323' }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-lg shadow-purple-900/30"
            style={{
              background: 'linear-gradient(135deg,#7137A5,#D8B8FF)'
            }}
          >
            ✨
          </div>

          <div>
            <h1 className="text-xl font-bold text-white">
              Aura AI
            </h1>
            <p className="text-xs text-[#C9A5F5]">
              Your Personal AI Study Buddy
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate('/dashboard')}
          className="px-4 py-2 rounded-xl text-sm text-[#D8C9E8] border border-[#62447C]/30 hover:text-white hover:bg-[#35204F] transition-all"
        >
          ← Dashboard
        </button>
      </header>

      {/* Chat Area */}
      <main className="relative z-10 flex-1 w-full max-w-5xl mx-auto px-4 md:px-8 py-6 overflow-y-auto">

        {/* Welcome Section */}
        <div className="text-center mb-8">
          <div
            className="inline-flex w-16 h-16 rounded-3xl items-center justify-center text-3xl mb-3 shadow-xl shadow-purple-900/30"
            style={{
              background: 'linear-gradient(135deg,#7137A5,#D8B8FF)'
            }}
          >
            🤖
          </div>

          <h2 className="text-2xl font-bold text-white">
            Talk with Aura
          </h2>

          <p className="text-sm mt-2 text-[#A69AB8]">
            Ask questions, learn concepts and improve your knowledge.
          </p>
        </div>

        {/* Messages */}
        <div className="space-y-5">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex items-end gap-3 ${
                msg.role === 'user'
                  ? 'justify-end'
                  : 'justify-start'
              }`}
            >

              {/* Aura Avatar */}
              {msg.role === 'assistant' && (
                <div
                  className="w-9 h-9 shrink-0 rounded-xl flex items-center justify-center border border-[#A66AD6]/20"
                  style={{ background: '#35204F' }}
                >
                  ✨
                </div>
              )}

              {/* Message Bubble */}
              <div
                className={`max-w-[85%] md:max-w-[70%] px-5 py-4 rounded-2xl text-sm leading-7 whitespace-pre-wrap break-words ${
                  msg.role === 'user'
                    ? 'rounded-br-sm'
                    : 'rounded-bl-sm border border-[#62447C]/30'
                }`}
                style={{
                  background: msg.role === 'user'
                    ? 'linear-gradient(135deg,#7137A5,#9B55D0)'
                    : '#171323',
                  color: '#F1E9FA'
                }}
              >
                {msg.content}
              </div>
            </div>
          ))}

          {/* Loading Indicator */}
          {loading && (
            <div className="flex items-end gap-3">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center border border-[#A66AD6]/20"
                style={{ background: '#35204F' }}
              >
                ✨
              </div>

              <div
                className="px-5 py-4 rounded-2xl text-sm border border-[#62447C]/30"
                style={{
                  background: '#171323',
                  color: '#D8B8FF'
                }}
              >
                Aura is thinking...
                <span className="inline-block animate-pulse ml-1">
                  ● ● ●
                </span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggestions */}
        {messages.length === 1 && (
          <div className="mt-8">
            <p className="text-xs mb-3 tracking-widest font-semibold text-[#A69AB8]">
              TRY ASKING AURA
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => setInput(suggestion)}
                  className="text-left p-4 rounded-xl border border-[#62447C]/30 hover:border-[#A66AD6]/60 hover:bg-[#211831] transition-all text-sm text-[#D8B8FF]"
                  style={{ background: '#171323' }}
                >
                  <span className="text-[#C99AF5] mr-2">✦</span>
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Message Input */}
      <footer
        className="sticky bottom-0 z-20 px-4 md:px-8 py-4 border-t border-[#62447C]/30"
        style={{ background: '#110E1B' }}
      >
        <div className="max-w-5xl mx-auto">

          <div
            className="flex items-center gap-3 p-2 rounded-2xl border border-[#62447C]/40 focus-within:border-[#A66AD6]/70 transition-all"
            style={{ background: '#211831' }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Ask Aura anything in Telugu or English..."
              disabled={loading}
              className="flex-1 min-w-0 bg-transparent px-3 py-3 text-sm text-white outline-none placeholder:text-[#81718F] disabled:opacity-50"
            />

            <button
              onClick={sendMessage}
              disabled={loading || !input.trim()}
              className="px-5 py-3 rounded-xl font-semibold text-sm text-white transition-all hover:scale-[1.02] disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-purple-900/30"
              style={{
                background: 'linear-gradient(135deg,#7137A5,#9B55D0)'
              }}
            >
              {loading ? 'Sending...' : 'Send ↑'}
            </button>
          </div>

          <p className="text-center text-xs mt-3 text-[#746780]">
            Aura AI can make mistakes. Verify important information.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default AuraChat
