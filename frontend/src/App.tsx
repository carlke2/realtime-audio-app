import React, { useEffect, useRef } from 'react';
import './App.css';
import { useRealtime } from './hooks/useRealtime';

function App() {
  const { isConnected, isConnecting, messages, error, connect, disconnect } = useRealtime();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div id="root">
      <header className="header">
        <h1>WORLD ROOM</h1>
        <p>CO-CREATE YOUR UNIVERSE</p>
      </header>

      <main className="main-container">
        <section className="world-view">
          <div className="status-badge">
            <span className={`status-dot ${isConnected ? 'connected' : ''}`}></span>
            {isConnected ? 'LIVE SESSION' : 'OFFLINE'}
          </div>

          <div 
            className={`interaction-orb ${isConnected ? 'active' : ''}`}
            onClick={isConnected ? disconnect : connect}
          >
            <div className="orb-text">{isConnecting ? '...' : isConnected ? 'LEAVE' : 'ENTER'}</div>
          </div>

          {isConnected && (
            <div className="visualizer">
              {[...Array(15)].map((_, i) => (
                <div 
                  key={i} 
                  className="vis-bar" 
                  style={{ animationDelay: `${i * 0.1}s` }}
                ></div>
              ))}
            </div>
          )}

          {!isConnected && !isConnecting && (
            <p style={{ marginTop: '2rem', opacity: 0.5 }}>Tap the orb to start worldbuilding</p>
          )}
        </section>

        <section className="transcript-panel">
          <h3>TRANSCRIPT</h3>
          <div className="messages">
            {messages.length === 0 && (
              <p style={{ opacity: 0.3, textAlign: 'center', marginTop: '2rem' }}>
                Your story will appear here...
              </p>
            )}
            {messages.map((msg) => (
              <div key={msg.id} className={`message ${msg.role}`}>
                <div className="role">{msg.role}</div>
                <div className="text">{msg.text}</div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        </section>
      </main>

      <footer className="controls">
        {!isConnected ? (
          <button 
            className="btn btn-primary" 
            onClick={connect} 
            disabled={isConnecting}
          >
            {isConnecting ? (
              <>
                <span className="spinner"></span> INITIALIZING...
              </>
            ) : (
              <>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg>
                START ADVENTURE
              </>
            )}
          </button>
        ) : (
          <button className="btn btn-outline" onClick={disconnect}>
            END SESSION
          </button>
        )}
      </footer>

      {error && (
        <div className="error-toast">
          <strong>Error:</strong> {error}
        </div>
      )}
    </div>
  );
}

export default App;
