import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import ConversationsView from './views/ConversationsView';
import DashboardView from './views/DashboardView';
import AiAgentsView from './views/AiAgentsView';
import ContactsView from './views/ContactsView';
import SettingsView from './views/SettingsView';

function App() {
  const [activeTab, setActiveTab] = useState('conversations');

  return (
    <div className="layout">
      {/* 1. Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      {activeTab === 'dashboard' && <DashboardView />}
      {activeTab === 'conversations' && <ConversationsView />}
      {activeTab === 'agents' && <AiAgentsView />}
      {activeTab === 'contacts' && <ContactsView />}
      {activeTab === 'settings' && <SettingsView />}
    </div>
  );
}

export default App;
