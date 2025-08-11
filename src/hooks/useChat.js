import { useState } from 'react';
import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:8080';

export const useChat = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: '¡Hola! Soy tu asistente de recomendaciones de ropa basadas en el clima. Puedes preguntarme sobre el clima en cualquier ciudad o tener una conversación natural conmigo. ¿En qué puedo ayudarte?',
      timestamp: new Date()
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const addMessage = (type, content, weatherData = null) => {
    const newMessage = {
      id: Date.now(),
      type,
      content,
      weatherData,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newMessage]);
    return newMessage;
  };

  const handleWeatherChat = async (location, question) => {
    if (!question.trim() || !location.trim()) {
      throw new Error('Por favor, ingresa tanto la ubicación como tu pregunta.');
    }

    setIsLoading(true);
    addMessage('user', `📍 ${location}: ${question}`);

    try {
      const response = await axios.post(`${API_BASE_URL}/chat/`, {
        location: location.trim(),
        question: question.trim()
      });

      const { clothing_recommendation, gemini_response } = response.data;
      
      let botResponse = '';
      if (gemini_response) {
        botResponse = gemini_response;
      } else if (clothing_recommendation) {
        const { recommendations, general_advice } = clothing_recommendation;
        botResponse = `${general_advice}\n\n🧥 Recomendaciones:\n${Object.entries(recommendations)
          .map(([key, value]) => `• ${key}: ${value}`)
          .join('\n')}`;
      } else {
        botResponse = 'Lo siento, no pude obtener recomendaciones en este momento.';
      }

      addMessage('bot', botResponse, clothing_recommendation?.weather);
    } catch (error) {
      console.error('Error en chat de clima:', error);
      const errorMessage = error.response?.data?.detail || 
                          error.message || 
                          'Hubo un error al procesar tu solicitud. Por favor, intenta de nuevo.';
      addMessage('bot', `❌ Error: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNaturalChat = async (question) => {
    if (!question.trim()) {
      throw new Error('Por favor, escribe un mensaje.');
    }

    setIsLoading(true);
    addMessage('user', question);

    try {
      const response = await axios.post(`${API_BASE_URL}/chat/natural`, {
        question: question.trim()
      });

      const botResponse = response.data.response || 'Lo siento, no pude generar una respuesta.';
      addMessage('bot', botResponse);
    } catch (error) {
      console.error('Error en chat natural:', error);
      const errorMessage = error.response?.data?.detail || 
                          error.message || 
                          'Hubo un error al procesar tu solicitud. Por favor, intenta de nuevo.';
      addMessage('bot', `❌ Error: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    messages,
    isLoading,
    handleWeatherChat,
    handleNaturalChat
  };
};