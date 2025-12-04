import React, { useState } from 'react';
import Resume from './components/Resume';
import Visualizer from './components/Visualizer';
import { useGeminiLive } from './hooks/useGeminiLive';
import { ConnectionStatus } from './types';
import { Mic, MicOff, MessageCircle, X } from 'lucide-react';

function App() {
  const { status, connect, disconnect, isSpeaking, volume } = useGeminiLive();
  const [showAssistant, setShowAssistant] = useState(true);
  const [language, setLanguage] = useState<'en' | 'fr'>('en');

  const handleToggleConnection = () => {
    if (status === ConnectionStatus.CONNECTED) {
      disconnect();
    } else {
      connect();
    }
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'fr' : 'en');
  };

  return (
    <div className="min-h-screen bg-gray-100 relative">
      
      {/* Language Toggle */}
      <div className="fixed top-4 right-4 z-40">
        <button
          onClick={toggleLanguage}
          className="bg-white/90 backdrop-blur-sm shadow-md px-4 py-2 rounded-full font-bold text-[#2ebea4] hover:bg-gray-50 transition-colors border border-gray-200 flex items-center gap-2"
        >
          <span className={language === 'fr' ? 'opacity-100' : 'opacity-40'}>FR</span>
          <span className="text-gray-300">|</span>
          <span className={language === 'en' ? 'opacity-100' : 'opacity-40'}>EN</span>
        </button>
      </div>

      {/* Resume Background */}
      <div className="py-8 px-4 md:px-8">
        <Resume language={language} />
      </div>

      {/* Floating Assistant Button (when minimized) */}
      {!showAssistant && (
        <button
          onClick={() => setShowAssistant(true)}
          className="fixed bottom-6 right-6 bg-[#2ebea4] hover:bg-[#259c87] text-white p-4 rounded-full shadow-xl transition-all z-50 animate-bounce"
        >
          <MessageCircle size={32} />
        </button>
      )}

      {/* Assistant Overlay Panel */}
      {showAssistant && (
        <div className="fixed bottom-0 right-0 w-full md:w-96 md:bottom-6 md:right-6 bg-white rounded-t-2xl md:rounded-2xl shadow-2xl z-50 border border-gray-200 overflow-hidden flex flex-col transition-all duration-300 ease-in-out">
          
          {/* Header */}
          <div className="bg-[#2ebea4] p-4 flex justify-between items-center text-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <span className="text-xl">🤵</span>
              </div>
              <div>
                <h3 className="font-bold">Jean</h3>
                <p className="text-xs opacity-90">Career Strategist</p>
              </div>
            </div>
            <button 
              onClick={() => setShowAssistant(false)}
              className="p-1 hover:bg-white/20 rounded-full transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 flex flex-col items-center gap-6">
            
            {/* Status Indicator */}
            <div className={`flex items-center gap-2 text-sm font-medium px-3 py-1 rounded-full ${
              status === ConnectionStatus.CONNECTED 
                ? 'bg-green-100 text-green-700' 
                : status === ConnectionStatus.CONNECTING
                ? 'bg-yellow-100 text-yellow-700'
                : 'bg-gray-100 text-gray-500'
            }`}>
              <div className={`w-2 h-2 rounded-full ${
                status === ConnectionStatus.CONNECTED ? 'bg-green-500 animate-pulse' : 
                status === ConnectionStatus.CONNECTING ? 'bg-yellow-500' : 'bg-gray-400'
              }`} />
              {status === ConnectionStatus.CONNECTED ? 'Connected to Gemini Live' : 
               status === ConnectionStatus.CONNECTING ? 'Connecting...' : 'Ready to Connect'}
            </div>

            {/* Visualizer */}
            <div className="w-full bg-gray-50 rounded-xl border border-gray-100 overflow-hidden shadow-inner h-24 flex items-center justify-center relative">
                <Visualizer 
                  isActive={status === ConnectionStatus.CONNECTED} 
                  volume={volume} 
                  color="#2ebea4"
                />
                {!status && (
                    <div className="absolute text-gray-400 text-sm">Waiting for audio...</div>
                )}
            </div>

            {/* Instructions */}
            <p className="text-center text-gray-500 text-sm">
              {status === ConnectionStatus.CONNECTED 
                ? "I am listening. Ask me to draft a cover letter or quiz you on your CV." 
                : "Click the microphone to talk to your Personal Career Strategist."}
            </p>

            {/* Main Action Button */}
            <button
              onClick={handleToggleConnection}
              disabled={status === ConnectionStatus.CONNECTING}
              className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-all transform hover:scale-105 active:scale-95 ${
                status === ConnectionStatus.CONNECTED 
                  ? 'bg-red-500 hover:bg-red-600 text-white' 
                  : 'bg-[#2ebea4] hover:bg-[#259c87] text-white'
              }`}
            >
              {status === ConnectionStatus.CONNECTED ? <MicOff size={32} /> : <Mic size={32} />}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
