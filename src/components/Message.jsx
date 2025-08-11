import React from 'react';
import { Bot, User } from 'lucide-react';
import './Message.css';

const Message = ({ message }) => {
  const { type, content, weatherData, timestamp } = message;
  const isBot = type === 'bot';

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const renderWeatherInfo = () => {
    if (!weatherData) return null;

    return (
      <div className="weather-info">
        <div className="weather-header">
          <h4>📍 {weatherData.location}</h4>
        </div>
        <div className="weather-details">
          <div className="weather-item">
            <span className="weather-label">Temperatura:</span>
            <span className="weather-value">{weatherData.temperature}°C</span>
          </div>
          <div className="weather-item">
            <span className="weather-label">Condición:</span>
            <span className="weather-value">{weatherData.weather_condition}</span>
          </div>
          {weatherData.humidity && (
            <div className="weather-item">
              <span className="weather-label">Humedad:</span>
              <span className="weather-value">{weatherData.humidity}%</span>
            </div>
          )}
          {weatherData.wind_speed && (
            <div className="weather-item">
              <span className="weather-label">Viento:</span>
              <span className="weather-value">{weatherData.wind_speed} km/h</span>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className={`message ${isBot ? 'bot-message' : 'user-message'}`}>
      <div className="message-avatar">
        {isBot ? (
          <Bot className="avatar-icon" />
        ) : (
          <User className="avatar-icon" />
        )}
      </div>
      
      <div className="message-content">
        <div className="message-bubble">
          <div className="message-text">{content}</div>
          {renderWeatherInfo()}
        </div>
        <div className="message-time">
          {formatTime(timestamp)}
        </div>
      </div>
    </div>
  );
};

export default Message;