import React from 'react';

function SettingsView() {
  return (
    <div style={{ flex: 1, padding: '2rem', backgroundColor: 'var(--bg-main)', overflowY: 'auto' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>Settings</h1>
      <p style={{ color: 'var(--text-gray)' }}>Workspace and billing configuration.</p>
    </div>
  );
}

export default SettingsView;
