import React, { useState } from 'react';
import { 
  MessageSquare, Bot, Users, LayoutDashboard, Settings, 
  Search, Phone, Video, MoreVertical, Send, Smile, Paperclip,
  CheckCircle2, Clock, Tag, X, UserX, Hand
} from 'lucide-react';
import classNames from 'classnames';

// Mock Data
const CONVERSATIONS = [
  {
    id: 1,
    name: 'Ahmed Yassin',
    platform: 'whatsapp',
    lastMessage: 'Sure, I will send you the document later.',
    time: '10:45 AM',
    unread: 2,
    status: 'bot',
    avatar: 'A'
  },
  {
    id: 2,
    name: 'Sarah Connor',
    platform: 'messenger',
    lastMessage: 'How do I upgrade my plan?',
    time: '09:30 AM',
    unread: 0,
    status: 'human',
    avatar: 'S'
  },
  {
    id: 3,
    name: 'Mojeeb Support Request',
    platform: 'instagram',
    lastMessage: 'Thanks for the quick reply!',
    time: 'Yesterday',
    unread: 0,
    status: 'bot',
    avatar: 'M'
  }
];

const MESSAGES = [
  { id: 1, text: 'Hi, I need help with my account.', time: '10:30 AM', type: 'incoming' },
  { id: 2, text: 'Hello Ahmed! I am Mojeeb AI. How can I assist you with your account today?', time: '10:30 AM', type: 'outgoing' },
  { id: 3, text: 'Can I change my subscription plan from monthly to yearly?', time: '10:35 AM', type: 'incoming' },
  { id: 4, text: 'Yes, you can upgrade to a yearly plan directly from your billing settings. Should I send you the direct link?', time: '10:36 AM', type: 'outgoing' },
  { id: 5, text: 'That would be great.', time: '10:40 AM', type: 'incoming' },
  { id: 6, text: 'Here is the link: https://dashboard.mojeeb.app/billing. Let me know if you need anything else.', time: '10:41 AM', type: 'outgoing' },
  { id: 7, text: 'Sure, I will send you the document later.', time: '10:45 AM', type: 'incoming' },
];

function ConversationsView() {
  const [activeChatId, setActiveChatId] = useState(1);
  const [messageText, setMessageText] = useState('');
  
  const activeChat = CONVERSATIONS.find(c => c.id === activeChatId);
  
  return (
    <>
      {/* 2. Chat List Panel */}
      <div className="chat-list-panel">
        <div className="panel-header">
          <h2 className="panel-title">Inbox</h2>
          <div className="search-box">
            <Search size={18} className="search-icon" />
            <input type="text" placeholder="Search conversations..." className="search-input" />
          </div>
        </div>
        
        <div className="filter-tabs">
          <div className="filter-tab active">Open</div>
          <div className="filter-tab">Unread</div>
          <div className="filter-tab">Assigned</div>
        </div>

        <div className="chat-list-scroll">
          {CONVERSATIONS.map(chat => (
            <div 
              key={chat.id} 
              className={classNames('chat-item', { active: activeChatId === chat.id })}
              onClick={() => setActiveChatId(chat.id)}
            >
              <div className="avatar-wrapper">
                <div className="avatar">{chat.avatar}</div>
                <div className={classNames('platform-icon', `platform-${chat.platform}`)}>
                   {chat.platform === 'whatsapp' && <MessageSquare size={12} />}
                   {chat.platform === 'messenger' && <MessageSquare size={12} />}
                   {chat.platform === 'instagram' && <MessageSquare size={12} />}
                </div>
              </div>
              <div className="chat-item-content">
                <div className="chat-item-header">
                  <span className="chat-item-name">{chat.name}</span>
                  <span className="chat-item-time">{chat.time}</span>
                </div>
                <div className={classNames('chat-item-message', { unread: chat.unread > 0 })}>
                  {chat.lastMessage}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Chat Window */}
      <main className="chat-window">
        {activeChat ? (
          <>
            <header className="chat-header">
              <div className="current-chat-info">
                <span className="current-chat-name">{activeChat.name}</span>
                <span className={classNames('status-indicator', { human: activeChat.status === 'human' })}>
                  {activeChat.status === 'bot' ? (
                    <><Bot size={14} /> AI Handling</>
                  ) : (
                    <><Hand size={14} /> Human Handover</>
                  )}
                </span>
              </div>
              <div className="header-actions">
                <button className="btn-icon"><Phone size={20} /></button>
                <button className="btn-icon"><Video size={20} /></button>
                <button className="btn-icon"><MoreVertical size={20} /></button>
              </div>
            </header>

            <div className="chat-history">
              {MESSAGES.map(msg => (
                <div key={msg.id} className={classNames('message', msg.type)}>
                  {msg.type === 'incoming' && (
                    <div className="message-avatar">
                      {activeChat.avatar}
                    </div>
                  )}
                  {msg.type === 'outgoing' && (
                     <div className="message-avatar" style={{backgroundColor: 'var(--primary)'}}>
                      <Bot size={16} />
                     </div>
                  )}
                  <div className="message-block">
                    <div className="message-bubble">{msg.text}</div>
                    <span className="message-time">{msg.time}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="chat-input-area">
              <div className="input-container">
                <button className="btn-icon"><Smile size={20} /></button>
                <button className="btn-icon"><Paperclip size={20} /></button>
                <input 
                  type="text" 
                  className="message-input" 
                  placeholder="Type a message..." 
                  value={messageText}
                  onChange={e => setMessageText(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && setMessageText('')}
                />
                <button className="btn-send" onClick={() => setMessageText('')}>
                  <Send size={18} />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div style={{ margin: 'auto', color: 'var(--text-gray)' }}>Select a conversation to start messaging</div>
        )}
      </main>

      {/* 4. Contact Details Panel */}
      {activeChat && (
        <aside className="details-panel">
          <div className="details-header">
            <div className="details-avatar">{activeChat.avatar}</div>
            <h3 className="details-name">{activeChat.name}</h3>
            <div className="details-subtitle">{activeChat.platform === 'whatsapp' ? '+971 50 123 4567' : '@user_handle'}</div>
          </div>

          <div className="details-section">
            <h4 className="section-title">Details</h4>
            <div className="info-row">
              <span className="info-label">Status</span>
              <span className="info-value" style={{color: 'var(--primary)', fontWeight: '600'}}>
                 {activeChat.status === 'bot' ? 'Bot Active' : 'Human Live'}
              </span>
            </div>
            <div className="info-row">
              <span className="info-label">Channel</span>
              <span className="info-value" style={{textTransform: 'capitalize'}}>{activeChat.platform}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Last Active</span>
              <span className="info-value">10 mins ago</span>
            </div>
          </div>

          <div className="details-section">
            <h4 className="section-title">Tags</h4>
            <div className="tag-list">
              <span className="tag">VIP Customer</span>
              <span className="tag">Support</span>
              <button className="tag add-tag">+ Add Tag</button>
            </div>
            
            <div className="action-buttons">
              {activeChat.status === 'bot' ? (
                 <button className="btn-primary" onClick={() => {}}>
                   <UserX size={18} /> Human Handover
                 </button>
              ) : (
                 <button className="btn-outline" onClick={() => {}}>
                   <Bot size={18} /> Resume Bot
                 </button>
              )}
              <button className="btn-outline">
                <CheckCircle2 size={18} /> Mark as Resolved
              </button>
            </div>
          </div>
        </aside>
      )}
    </>
  );
}

export default ConversationsView;
