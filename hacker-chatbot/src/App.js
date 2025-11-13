import React, { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
  const [messages, setMessages] = useState([
    { id: 1, text: 'SYSTEM INITIALIZED...', sender: 'system', timestamp: new Date() },
    { id: 2, text: 'Welcome to HACKER TERMINAL v2.0', sender: 'bot', timestamp: new Date() },
    { id: 3, text: 'Type your message to begin...', sender: 'bot', timestamp: new Date() }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const generateBotResponse = (userMessage) => {
    const responses = [
      'Access granted. Processing your request...',
      'Analyzing data streams...',
      'Decrypting message... Success!',
      'Neural network activated.',
      'Quantum encryption detected.',
      'Firewall bypassed. Connection established.',
      'Running diagnostic protocols...',
      'System status: OPTIMAL',
      'Initiating secure channel...',
      'Data packet received and decoded.',
      'Executing command sequence...',
      'Matrix connection stable.',
      'Cyber defense systems online.',
      'Scanning for vulnerabilities...',
      'All systems operational.'
    ];
    
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('привіт') || lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
      return 'Greetings, user. System ready for commands.';
    } else if (lowerMessage.includes('як справи') || lowerMessage.includes('how are you')) {
      return 'All systems operational. Running at 99.7% efficiency.';
    } else if (lowerMessage.includes('допомога') || lowerMessage.includes('help')) {
      return 'Available commands: STATUS, SCAN, ENCRYPT, DECRYPT, ANALYZE. Type any message for interaction.';
    } else if (lowerMessage.includes('status')) {
      return 'SYSTEM STATUS: ✓ ONLINE | CPU: 23% | RAM: 45% | NETWORK: SECURE';
    } else {
      return responses[Math.floor(Math.random() * responses.length)];
    }
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    
    if (inputValue.trim() === '') return;

    const userMessage = {
      id: Date.now(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        text: generateBotResponse(inputValue),
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1500);
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  return (
    <div className="min-h-screen bg-matrix-darker text-matrix-green font-mono scanline overflow-hidden">
      {/* Matrix rain effect background */}
      <div className="fixed inset-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-matrix-green to-transparent animate-pulse-slow"></div>
      </div>

      {/* Header */}
      <header className="border-b-2 border-matrix-green bg-black bg-opacity-80 backdrop-blur-sm relative z-10">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="text-2xl font-bold text-shadow-glow animate-flicker">
                ⚡ HACKER TERMINAL
              </div>
              <div className="hidden md:flex items-center space-x-2 text-xs">
                <span className="px-2 py-1 bg-matrix-green bg-opacity-20 border border-matrix-green rounded">
                  v2.0.1
                </span>
                <span className="px-2 py-1 bg-matrix-green bg-opacity-20 border border-matrix-green rounded">
                  SECURE
                </span>
              </div>
            </div>
            <div className="flex items-center space-x-4 text-sm">
              <div className="hidden sm:block">
                <span className="text-terminal-green">UPTIME:</span> {formatTime(currentTime)}
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-matrix-green rounded-full animate-pulse"></div>
                <span className="text-xs">ONLINE</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Chat Area */}
      <main className="container mx-auto px-4 py-6 h-[calc(100vh-180px)] overflow-hidden">
        <div className="h-full bg-black bg-opacity-60 border-2 border-matrix-green rounded-lg shadow-2xl shadow-matrix-green/50 backdrop-blur-sm">
          <div className="h-full flex flex-col">
            {/* Messages Container */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-matrix-green scrollbar-track-black">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
                >
                  <div
                    className={`max-w-[80%] md:max-w-[60%] ${
                      message.sender === 'user'
                        ? 'bg-matrix-green bg-opacity-20 border-matrix-green'
                        : message.sender === 'system'
                        ? 'bg-red-900 bg-opacity-30 border-red-500'
                        : 'bg-terminal-green bg-opacity-10 border-terminal-green'
                    } border-2 rounded-lg p-3 shadow-lg`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold uppercase">
                        {message.sender === 'user' ? '> USER' : message.sender === 'system' ? '⚠ SYSTEM' : '🤖 BOT'}
                      </span>
                      <span className="text-xs opacity-70">{formatTime(message.timestamp)}</span>
                    </div>
                    <div className="text-sm leading-relaxed break-words">
                      {message.text}
                    </div>
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start animate-fade-in">
                  <div className="bg-terminal-green bg-opacity-10 border-2 border-terminal-green rounded-lg p-3">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-bold">🤖 BOT</span>
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-matrix-green rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-matrix-green rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-matrix-green rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>
          </div>
        </div>
      </main>

      {/* Input Area */}
      <footer className="border-t-2 border-matrix-green bg-black bg-opacity-80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <form onSubmit={handleSendMessage} className="flex items-center space-x-3">
            <div className="flex-1 relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-matrix-green font-bold">
                &gt;
              </span>
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Enter command..."
                className="w-full bg-black bg-opacity-80 border-2 border-matrix-green rounded-lg px-10 py-3 text-matrix-green placeholder-matrix-green placeholder-opacity-50 focus:outline-none focus:ring-2 focus:ring-matrix-green focus:border-transparent transition-all text-shadow-glow"
                autoFocus
              />
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-matrix-green opacity-50">
                {inputValue.length}/256
              </div>
            </div>
            <button
              type="submit"
              className="bg-matrix-green text-black font-bold px-6 py-3 rounded-lg hover:bg-terminal-green transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-matrix-green/50 uppercase tracking-wider"
            >
              Send
            </button>
          </form>
          <div className="mt-2 text-xs text-matrix-green opacity-50 text-center">
            Press Enter to send • Type "help" for commands
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
