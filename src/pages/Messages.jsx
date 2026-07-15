import { useState } from 'react'
import { useApp } from '../context/AppContext'
import './Messages.css'

export default function Messages() {
  const { conversations, sendMessage, user } = useApp()
  const [activeConv, setActiveConv] = useState(conversations[0]?.id)
  const [messageText, setMessageText] = useState('')

  const current = conversations.find((c) => c.id === activeConv)

  const handleSend = (e) => {
    e.preventDefault()
    if (!messageText.trim() || !activeConv) return
    sendMessage(activeConv, messageText.trim())
    setMessageText('')
  }

  return (
    <div className="messages-page">
      <h1 className="page-title">Messages</h1>
      <div className="messages-container card">
        <aside className="conversations-list">
          <h3>Conversations</h3>
          {conversations.map((conv) => (
            <button
              key={conv.id}
              type="button"
              className={`conv-item ${conv.id === activeConv ? 'active' : ''}`}
              onClick={() => setActiveConv(conv.id)}
            >
              <img src={conv.avatar} alt={conv.name} />
              <div>
                <strong>{conv.name}</strong>
                {conv.type === 'group' && <span className="group-tag">Group</span>}
                <p>{conv.messages[conv.messages.length - 1]?.text}</p>
              </div>
            </button>
          ))}
        </aside>

        <section className="chat-area">
          {current ? (
            <>
              <header className="chat-header">
                <img src={current.avatar} alt={current.name} />
                <div>
                  <h3>{current.name}</h3>
                  {current.type === 'group' && (
                    <span className="group-info">{current.participants.length} members</span>
                  )}
                </div>
              </header>

              <div className="chat-messages">
                {current.messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`message ${msg.senderId === user.id ? 'sent' : 'received'}`}
                  >
                    <p>{msg.text}</p>
                    <span className="msg-time">{msg.time}</span>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSend} className="chat-input">
                <input
                  type="text"
                  placeholder="Type a message..."
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                />
                <button type="submit">Send</button>
              </form>
            </>
          ) : (
            <div className="empty-state">
              <p>Select a conversation to start messaging</p>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
