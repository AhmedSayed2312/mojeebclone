import React from 'react';

function DashboardView() {
  return (
    <div style={{ flex: 1, padding: '2rem', backgroundColor: 'var(--bg-main)', overflowY: 'auto' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>Dashboard Overview</h1>
      <p style={{ color: 'var(--text-gray)' }}>Analytics and statistics will appear here.</p>
    </div>
  );
}

export default DashboardView;
