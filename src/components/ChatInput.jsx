import React from 'react';
import { Send, MapPin, Loader2 } from 'lucide-react';
import './ChatInput.css';

const ChatInput = ({
  chatMode,
  inputMessage,
  setInputMessage,
  location,
  setLocation,
  isLoading,
  onSubmit
}) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit();
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSubmit();
    }
  };

  return (
    <div className="chat-input-container">
      <form onSubmit={handleSubmit} className="chat-form">
        {chatMode === 'weather' && (
          <div className="location-input-group">
            <MapPin className="location-icon" />
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Ingresa la ubicación (ej: Madrid, España)"
              className="location-input"
              disabled={isLoading}
            />
          </div>
        )}
        
        <div className="message-input-group">
          <textarea
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={
              chatMode === 'weather'
                ? "Pregunta sobre el clima y recomendaciones de ropa..."
                : "Escribe tu mensaje..."
            }
            className="message-input"
            rows={1}
            disabled={isLoading}
          />
          
          <button
            type="submit"
            disabled={isLoading || !inputMessage.trim() || (chatMode === 'weather' && !location.trim())}
            className="send-button"
          >
            {isLoading ? (
              <Loader2 className="send-icon loading" />
            ) : (
              <Send className="send-icon" />
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChatInput;