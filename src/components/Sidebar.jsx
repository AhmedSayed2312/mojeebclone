import React from 'react';
import { 
  MessageSquare, Bot, Users, LayoutDashboard, Settings 
} from 'lucide-react';
import classNames from 'classnames';

function Sidebar({ activeTab, setActiveTab }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
           <MessageSquare size={20} />
        </div>
        Mojeeb
      </div>
      
      <div className="nav-section">
        <div className="nav-label">Main Menu</div>
        <div 
          className={classNames('nav-item', { active: activeTab === 'dashboard' })} 
          onClick={() => setActiveTab('dashboard')}
        >
          <LayoutDashboard size={20} />
          Dashboard
        </div>
        <div 
          className={classNames('nav-item', { active: activeTab === 'conversations' })} 
          onClick={() => setActiveTab('conversations')}
        >
          <MessageSquare size={20} />
          Conversations
          <span className="nav-badge">12</span>
        </div>
        <div 
          className={classNames('nav-item', { active: activeTab === 'agents' })} 
          onClick={() => setActiveTab('agents')}
        >
          <Bot size={20} />
          AI Agents
        </div>
        <div 
          className={classNames('nav-item', { active: activeTab === 'contacts' })} 
          onClick={() => setActiveTab('contacts')}
        >
          <Users size={20} />
          Contacts
        </div>
      </div>

      <div className="nav-section" style={{ marginTop: 'auto' }}>
        <div 
          className={classNames('nav-item', { active: activeTab === 'settings' })} 
          onClick={() => setActiveTab('settings')}
        >
          <Settings size={20} />
          Settings
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
