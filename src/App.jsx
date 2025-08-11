import React, { useState } from 'react';
import Header from './components/Header';
import ChatContainer from './components/ChatContainer';
import ChatInput from './components/ChatInput';
import { useChat } from './hooks/useChat';
import './App.css';

function App() {
  const [inputMessage, setInputMessage] = useState('');
  const [location, setLocation] = useState('');
  const [chatMode, setChatMode] = useState('weather');
  const { messages, isLoading, handleWeatherChat, handleNaturalChat } = useChat();

  const handleSubmit = async () => {
    if (chatMode === 'weather') {
      try {
        await handleWeatherChat(location, inputMessage);
        setInputMessage('');
      } catch (error) {
        alert(error.message);
      }
    } else {
      try {
        await handleNaturalChat(inputMessage);
        setInputMessage('');
      } catch (error) {
        alert(error.message);
      }
    }
  };

  return (
    <div className="app">
      <div className="chat-container">
        <Header 
          chatMode={chatMode} 
          setChatMode={setChatMode} 
        />
        <ChatContainer 
          messages={messages} 
          isLoading={isLoading} 
        />
        <ChatInput
          chatMode={chatMode}
          inputMessage={inputMessage}
          setInputMessage={setInputMessage}
          location={location}
          setLocation={setLocation}
          isLoading={isLoading}
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
}

export default App;
