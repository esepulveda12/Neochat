import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, RotateCcw } from 'lucide-react';

// Configuración de la API
const API_CONFIG = {
  url: 'https://chat-gpt26.p.rapidapi.com/',
  headers: {
    'Content-Type': 'application/json',
    'X-Rapidapi-Host': 'chat-gpt26.p.rapidapi.com',
    'X-Rapidapi-Key': '56d45bca67msh28b670541ea58c6p163773jsn10e236e3521f'
  }
};

export default function ModernAIChat() {
  const [messages, setMessages] = useState([
    { id: 1, text: '¡Hola! Soy GPT-5 Mini. ¿En qué puedo ayudarte hoy?', sender: 'ai' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [conversationHistory, setConversationHistory] = useState([]);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const callAPI = async (userMessage) => {
    const newHistory = [
      ...conversationHistory,
      { role: 'user', content: userMessage }
    ];

    try {
      const response = await fetch(API_CONFIG.url, {
        method: 'POST',
        headers: API_CONFIG.headers,
        body: JSON.stringify({
          model: 'GPT-5-mini',
          messages: newHistory
        })
      });

      console.log('Response status:', response.status);
      const data = await response.json();
      console.log('Response data:', data);

      if (!response.ok) {
        let errorMsg = `Error HTTP ${response.status}`;
        
        if (response.status === 403) {
          errorMsg = 'Error 403: API Key inválida o sin permisos. Por favor verifica tu suscripción en RapidAPI.';
        } else if (response.status === 429) {
          errorMsg = 'Error 429: Has excedido el límite de llamadas. Espera un momento e intenta de nuevo.';
        } else if (data.message) {
          errorMsg += `: ${data.message}`;
        }
        
        throw new Error(errorMsg);
      }

      // Extraer la respuesta
      let botResponse = 'Lo siento, no pude obtener una respuesta.';
      
      if (data.choices && data.choices.length > 0) {
        botResponse = data.choices[0].message.content;
      } else if (data.content && data.content.length > 0) {
        botResponse = data.content[0].text;
      } else if (data.message) {
        botResponse = data.message;
      } else if (data.response) {
        botResponse = data.response;
      }

      // Actualizar historial
      setConversationHistory([
        ...newHistory,
        { role: 'assistant', content: botResponse }
      ]);

      return botResponse;

    } catch (error) {
      console.error('Error completo:', error);
      return `❌ ${error.message}`;
    }
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    const newMessage = {
      id: messages.length + 1,
      text: userMessage,
      sender: 'user'
    };

    setMessages([...messages, newMessage]);
    setInput('');
    setIsTyping(true);

    // Llamar a la API real
    const aiResponseText = await callAPI(userMessage);

    const aiResponse = {
      id: messages.length + 2,
      text: aiResponseText,
      sender: 'ai'
    };
    
    setMessages(prev => [...prev, aiResponse]);
    setIsTyping(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const clearChat = () => {
    setMessages([
      { id: 1, text: '¡Hola! Soy GPT-5 Mini. ¿En qué puedo ayudarte hoy?', sender: 'ai' }
    ]);
    setConversationHistory([]);
    setInput('');
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-black p-4">
      <div className="w-full max-w-4xl h-[90vh] bg-zinc-950 rounded-3xl shadow-2xl shadow-cyan-500/20 overflow-hidden border border-cyan-500/30 flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 backdrop-blur-sm p-6 border-b border-cyan-500/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 via-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg shadow-cyan-500/50 animate-pulse">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">NeoChat</h1>
                <p className="text-cyan-300 text-sm">● Conectado</p>
              </div>
            </div>
            <button
              onClick={clearChat}
              className="bg-zinc-900 hover:bg-zinc-800 text-cyan-400 rounded-xl px-4 py-2 shadow-lg border border-cyan-500/40 transition-all duration-300 hover:scale-105 hover:shadow-cyan-400/50 active:scale-95 flex items-center gap-2"
              title="Reiniciar chat"
            >
              <RotateCcw className="w-4 h-4" />
              <span className="text-sm font-medium">Reiniciar</span>
            </button>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[70%] rounded-2xl px-5 py-3 ${
                  message.sender === 'user'
                    ? 'bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 text-white shadow-lg shadow-cyan-500/30'
                    : 'bg-zinc-900 text-white border border-cyan-500/40 shadow-lg shadow-purple-500/20'
                }`}
              >
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.text}</p>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-zinc-900 rounded-2xl px-5 py-3 border border-cyan-500/40 shadow-lg shadow-purple-500/20">
                <div className="flex gap-2">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce shadow-lg shadow-cyan-400/50"></div>
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce delay-100 shadow-lg shadow-purple-400/50"></div>
                  <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce delay-200 shadow-lg shadow-pink-400/50"></div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-6 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 backdrop-blur-sm border-t border-cyan-500/30">
          <div className="flex gap-3 items-end">
            <div className="flex-1 bg-zinc-900 rounded-2xl border border-cyan-500/40 shadow-lg shadow-cyan-500/10 overflow-hidden">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Escribe tu mensaje..."
                className="w-full bg-transparent text-white placeholder-cyan-400/50 px-5 py-4 outline-none resize-none"
                rows="1"
                style={{ maxHeight: '120px' }}
              />
            </div>
            <button
              onClick={handleSend}
              disabled={isTyping || !input.trim()}
              className="bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 hover:from-cyan-400 hover:via-purple-400 hover:to-pink-400 text-white rounded-2xl p-4 shadow-lg shadow-cyan-500/50 transition-all duration-300 hover:scale-105 hover:shadow-cyan-400/70 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
