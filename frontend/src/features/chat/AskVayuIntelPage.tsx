import { useState } from 'react'
import { MessageSquare, Send, X, Info, History } from 'lucide-react'

export default function AskVayuIntelPage() {
  type Message = { 
    role: 'user' | 'assistant'; 
    content: string;
    timestamp: Date;
    sources?: string[];
  }
  
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'assistant', 
      content: 'Namaste! I\'m VayuIntel AI, your aviation intelligence assistant. I can help you learn about Indian military aviation, aircraft specifications, squadron history, and operational capabilities. What would you like to know?',
      timestamp: new Date()
    }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [showHistory, setShowHistory] = useState(false)

  const handleSend = () => {
    if (!input.trim()) return

    const newMessage: Message = { 
      role: 'user', 
      content: input,
      timestamp: new Date()
    }
    
    const newMessages: Message[] = [...messages, newMessage]
    setMessages(newMessages)
    setInput('')
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = { 
        role: 'assistant', 
        content: "I'm still learning! My full AI capabilities, including source-backed responses with RAG and contextual awareness, will be available in future phases. For now, please explore the detailed information on this website about Indian military aviation, aircraft specifications, and operational history.",
        timestamp: new Date(),
        sources: ['https://indianairforce.nic.in', 'https://mod.gov.in']
      }
      setMessages([...newMessages, aiResponse])
      setIsTyping(false)
    }, 1500)
  }

  const clearChat = () => {
    setMessages([{
      role: 'assistant', 
      content: 'Chat history cleared. How can I assist you today?',
      timestamp: new Date()
    }])
  }

  return (
    <div className="min-h-screen bg-ivory-white">
      {/* Header */}
      <div className="bg-gradient-to-b from-air-force-blue to-midnight-navy py-16">
        <div className="container-large mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
            Ask VayuIntel AI
          </h1>
          <p className="text-xl text-silver max-w-2xl mx-auto">
            Source-backed aviation conversations powered by RAG
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container-large mx-auto px-4 py-8">
        <div className="max-w-5xl mx-auto h-[calc(100vh-280px)] flex flex-col">
          {/* Chat Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-air-force-blue rounded-lg flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-midnight-navy">VayuIntel AI Assistant</h3>
                <p className="text-xs text-slate-500">Powered by Aviation Intelligence</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowHistory(!showHistory)}
                className={`p-2 rounded-lg transition-colors ${showHistory ? 'bg-air-force-blue text-white' : 'bg-silver text-midnight-navy hover:bg-slate-200'}`}
              >
                <History className="w-5 h-5" />
              </button>
              <button
                onClick={clearChat}
                className="p-2 rounded-lg bg-silver text-midnight-navy hover:bg-red-100 hover:text-red-600 transition-colors"
                title="Clear chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="flex-grow flex gap-6">
            {/* Chat Area */}
            <div className="flex-grow bg-white rounded-xl shadow-lg overflow-hidden flex flex-col">
              <div className="flex-grow bg-slate-50/50 p-6 overflow-y-auto space-y-6">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] px-6 py-4 rounded-2xl ${
                        message.role === 'user'
                          ? 'bg-air-force-blue text-white'
                          : 'bg-white border border-silver text-midnight-navy'
                      }`}
                    >
                      {message.role === 'assistant' && (
                        <div className="flex items-center gap-2 mb-2 text-xs text-air-force-blue">
                          <Info className="w-4 h-4" />
                          <span>VayuIntel AI</span>
                        </div>
                      )}
                      <p className="leading-relaxed">{message.content}</p>
                      {message.sources && message.sources.length > 0 && (
                        <div className={`mt-3 pt-3 border-t ${message.role === 'user' ? 'border-white/20' : 'border-silver/30'}`}>
                          <div className="text-xs font-medium mb-2">Sources:</div>
                          <ul className="space-y-1">
                            {message.sources.map((source, idx) => (
                              <li key={idx}>
                                <a href={source} target="_blank" rel="noopener noreferrer" className="text-air-force-blue hover:underline text-xs">
                                  {source}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      <div className={`text-xs mt-2 ${message.role === 'user' ? 'text-air-force-blue/50' : 'text-slate-400'}`}>
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-white border border-silver px-6 py-4 rounded-2xl text-midnight-navy">
                      <div className="flex items-center gap-2">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-air-force-blue rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                          <div className="w-2 h-2 bg-air-force-blue rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                          <div className="w-2 h-2 bg-air-force-blue rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                        </div>
                        <span className="ml-2 text-sm">Thinking...</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Input Area */}
              <div className="p-4 bg-white border-t border-silver">
                <div className="flex gap-4 items-center">
                  <div className="flex-grow relative">
                    <input
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                      placeholder="Ask about Indian military aviation..."
                      className="w-full px-6 py-4 pr-12 rounded-xl border border-silver bg-slate-50 text-midnight-navy focus:outline-none focus:ring-2 focus:ring-air-force-blue focus:bg-white transition-colors"
                    />
                    <button
                      onClick={handleSend}
                      disabled={!input.trim() || isTyping}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 p-2 bg-air-force-blue text-white rounded-lg hover:bg-sky-blue disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      <Send className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <p className="text-xs text-slate-400 mt-2 text-center">
                  VayuIntel AI provides information based on publicly available data. Verify critical information from official sources.
                </p>
              </div>
            </div>

            {/* History Sidebar */}
            {showHistory && (
              <div className="w-64 bg-white rounded-xl shadow-lg border border-silver overflow-hidden flex flex-col animate-fade-in">
                <div className="p-4 border-b border-silver">
                  <h3 className="font-heading font-bold text-midnight-navy">Recent Conversations</h3>
                </div>
                <div className="flex-grow overflow-y-auto p-4 space-y-4">
                  {messages.slice(1).map((message, index) => (
                    <div key={index} className="text-sm">
                      <div className="font-medium text-midnight-navy mb-1">
                        {message.role === 'user' ? 'You:' : 'AI:'}
                      </div>
                      <div className="text-slate-600 line-clamp-2">{message.content}</div>
                      <div className="text-xs text-slate-400 mt-2">
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
