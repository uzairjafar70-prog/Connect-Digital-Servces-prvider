import { useState } from 'react'
import { Send, Phone, MapPin, Paperclip } from 'lucide-react'
import MessageBubble from '../components/MessageBubble'
import '../styles/Messaging.css'

function Messaging({ isLoggedIn }) {
  const [selectedConversation, setSelectedConversation] = useState(0)
  const [messageText, setMessageText] = useState('')

  const conversations = [
    {
      id: 1,
      name: 'John Smith',
      profession: 'Professional Plumber',
      avatar: '👨‍🔧',
      lastMessage: 'I can come tomorrow at 2 PM',
      unread: 0,
      messages: [
        { id: 1, text: 'Hi, I need a pipe repair', isOwn: true, timestamp: new Date(Date.now() - 3600000) },
        { id: 2, text: 'Sure! I can help. What type of pipe?', isOwn: false, timestamp: new Date(Date.now() - 3500000) },
        { id: 3, text: 'It\'s a kitchen sink drain', isOwn: true, timestamp: new Date(Date.now() - 3400000) },
        { id: 4, text: 'I can come tomorrow at 2 PM', isOwn: false, timestamp: new Date(Date.now() - 3300000) }
      ]
    },
    {
      id: 2,
      name: 'Sarah Lee',
      profession: 'Licensed Electrician',
      avatar: '👩‍🔧',
      lastMessage: 'Thank you for the booking!',
      unread: 1,
      messages: [
        { id: 1, text: 'I need electrical work done', isOwn: true, timestamp: new Date(Date.now() - 7200000) },
        { id: 2, text: 'I can assist with that. Available this weekend?', isOwn: false, timestamp: new Date(Date.now() - 7100000) },
        { id: 3, text: 'Yes, Saturday works', isOwn: true, timestamp: new Date(Date.now() - 7000000) },
        { id: 4, text: 'Thank you for the booking!', isOwn: false, timestamp: new Date(Date.now() - 6900000) }
      ]
    },
    {
      id: 3,
      name: 'Mike Johnson',
      profession: 'Auto Mechanic',
      avatar: '👨‍🔬',
      lastMessage: 'Your car is ready for pickup',
      unread: 0,
      messages: [
        { id: 1, text: 'When can you check my car?', isOwn: true, timestamp: new Date(Date.now() - 86400000) },
        { id: 2, text: 'Bring it in tomorrow morning', isOwn: false, timestamp: new Date(Date.now() - 86300000) },
        { id: 3, text: 'Your car is ready for pickup', isOwn: false, timestamp: new Date(Date.now() - 82800000) }
      ]
    }
  ]

  const handleSendMessage = (e) => {
    e.preventDefault()
    if (messageText.trim()) {
      const newMessage = {
        id: Date.now(),
        text: messageText,
        isOwn: true,
        timestamp: new Date()
      }
      conversations[selectedConversation].messages.push(newMessage)
      setMessageText('')
    }
  }

  if (!isLoggedIn) {
    return (
      <div className="messaging-page">
        <div className="login-prompt">
          <h2>Sign in to Messaging</h2>
          <p>You need to be logged in to access your messages.</p>
          <button className="login-btn">Sign In</button>
        </div>
      </div>
    )
  }

  const activeConversation = conversations[selectedConversation]

  return (
    <div className="messaging-page">
      <div className="messaging-container">
        <div className="conversations-list">
          <h2>Messages</h2>
          <div className="search-conversations">
            <input
              type="text"
              placeholder="Search conversations..."
              className="search-input"
            />
          </div>
          <div className="conversations">
            {conversations.map((conv, index) => (
              <div
                key={conv.id}
                className={`conversation-item ${selectedConversation === index ? 'active' : ''}`}
                onClick={() => setSelectedConversation(index)}
              >
                <div className="conversation-avatar">{conv.avatar}</div>
                <div className="conversation-preview">
                  <h3>{conv.name}</h3>
                  <p className="profession">{conv.profession}</p>
                  <p className="last-message">{conv.lastMessage}</p>
                </div>
                {conv.unread > 0 && <span className="unread-badge">{conv.unread}</span>}
              </div>
            ))}
          </div>
        </div>

        <div className="message-view">
          <div className="message-header">
            <div className="conversation-info">
              <span className="avatar">{activeConversation.avatar}</span>
              <div className="info-text">
                <h2>{activeConversation.name}</h2>
                <p>{activeConversation.profession}</p>
              </div>
            </div>
            <div className="header-actions">
              <button className="action-btn">
                <Phone size={18} />
              </button>
              <button className="action-btn">
                <MapPin size={18} />
              </button>
            </div>
          </div>

          <div className="messages-container">
            {activeConversation.messages.map(msg => (
              <MessageBubble key={msg.id} message={msg} isOwn={msg.isOwn} />
            ))}
          </div>

          <form onSubmit={handleSendMessage} className="message-input-form">
            <button type="button" className="attach-btn">
              <Paperclip size={20} />
            </button>
            <input
              type="text"
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              placeholder="Type your message..."
              className="message-input"
            />
            <button type="submit" className="send-btn">
              <Send size={20} />
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Messaging
