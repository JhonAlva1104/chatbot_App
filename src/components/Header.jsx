import React from 'react';
import { Bot, MessageCircle, MapPin } from 'lucide-react';
import './Header.css';

const Header = ({ chatMode, setChatMode }) => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-title">
          <Bot className="header-icon" />
          <h1>Chatbot Asistente</h1>
        </div>
        
        <div className="mode-selector">
          <button
            className={`mode-button ${chatMode === 'weather' ? 'active' : ''}`}
            onClick={() => setChatMode('weather')}
          >
            <MapPin className="mode-icon" />
            Clima
          </button>
          <button
            className={`mode-button ${chatMode === 'natural' ? 'active' : ''}`}
            onClick={() => setChatMode('natural')}
          >
            <MessageCircle className="mode-icon" />
            Chat Natural
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;