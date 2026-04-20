import React from 'react';

function AiAgentsView() {
  return (
    <div style={{ flex: 1, padding: '2rem', backgroundColor: 'var(--bg-main)', overflowY: 'auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>AI Agents</h1>
        <button className="btn-primary" style={{ width: 'auto' }}>+ Create Agent</button>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {/* Agent Card 1 */}
        <div style={{ backgroundColor: 'var(--bg-panel)', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'rgba(0, 193, 110, 0.1)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold' }}>S</div>
              <div>
                <h3 style={{ margin: 0, fontWeight: 600, fontSize: '1.1rem' }}>Mojeeb Support Request</h3>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-gray)' }}>Customer Support</span>
              </div>
            </div>
            <span style={{ display: 'inline-block', padding: '0.25rem 0.5rem', borderRadius: '999px', backgroundColor: 'rgba(0, 193, 110, 0.1)', color: 'var(--primary)', fontSize: '0.75rem', fontWeight: 600 }}>Active</span>
          </div>
          <p style={{ color: 'var(--text-gray)', fontSize: '0.9rem', marginBottom: '1.5rem', lineHeight: 1.5 }}>
            Handles general inquiries, billing questions, and routes complex issues to human agents.
          </p>
          <div style={{ display: 'flex', gap: '0.5rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
             <button className="btn-outline" style={{ flex: 1, padding: '0.5rem', fontSize: '0.875rem' }}>Configure</button>
             <button className="btn-outline" style={{ flex: 1, padding: '0.5rem', fontSize: '0.875rem' }}>Analytics</button>
          </div>
        </div>

        {/* Agent Card 2 */}
        <div style={{ backgroundColor: 'var(--bg-panel)', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#f1f5f9', color: 'var(--text-gray)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold' }}>L</div>
              <div>
                <h3 style={{ margin: 0, fontWeight: 600, fontSize: '1.1rem' }}>Lead Generation Bot</h3>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-gray)' }}>Sales</span>
              </div>
            </div>
            <span style={{ display: 'inline-block', padding: '0.25rem 0.5rem', borderRadius: '999px', backgroundColor: '#f1f5f9', color: 'var(--text-gray)', fontSize: '0.75rem', fontWeight: 600 }}>Draft</span>
          </div>
          <p style={{ color: 'var(--text-gray)', fontSize: '0.9rem', marginBottom: '1.5rem', lineHeight: 1.5 }}>
            Qualifies leads from Instagram campaigns and books appointments directly via calendar.
          </p>
          <div style={{ display: 'flex', gap: '0.5rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
             <button className="btn-outline" style={{ flex: 1, padding: '0.5rem', fontSize: '0.875rem' }}>Edit</button>
             <button className="btn-primary" style={{ flex: 1, padding: '0.5rem', fontSize: '0.875rem' }}>Publish</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AiAgentsView;
