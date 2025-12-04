import { useState, useRef, useCallback, useEffect } from 'react';
import { GoogleGenAI, LiveServerMessage } from '@google/genai';
import { ConnectionStatus } from '../types';
import { SYSTEM_INSTRUCTION } from '../constants';
import { createBlob, decode, decodeAudioData } from '../utils/audioUtils';

interface UseGeminiLiveReturn {
  status: ConnectionStatus;
  connect: () => Promise<void>;
  disconnect: () => void;
  isSpeaking: boolean;
  volume: number; // 0 to 1 for visualization
}

export const useGeminiLive = (): UseGeminiLiveReturn => {
  const [status, setStatus] = useState<ConnectionStatus>(ConnectionStatus.DISCONNECTED);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [volume, setVolume] = useState(0);

  // Refs for cleanup and state management
  const audioContextRef = useRef<AudioContext | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const sessionRef = useRef<any>(null);
  const nextStartTimeRef = useRef<number>(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  const cleanup = useCallback(() => {
    // Stop microphone
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(track => track.stop());
      mediaStreamRef.current = null;
    }

    // Disconnect processor
    if (processorRef.current) {
      processorRef.current.disconnect();
      processorRef.current = null;
    }

    // Close Audio Context
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }

    // Stop all playing sources
    sourcesRef.current.forEach(source => {
      try {
        source.stop();
      } catch (e) { /* ignore */ }
    });
    sourcesRef.current.clear();

    // Close session
    sessionRef.current = null;

    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    
    setIsSpeaking(false);
    setVolume(0);
    setStatus(ConnectionStatus.DISCONNECTED);
  }, []);

  const connect = useCallback(async () => {
    if (status === ConnectionStatus.CONNECTED || status === ConnectionStatus.CONNECTING) return;

    try {
      setStatus(ConnectionStatus.CONNECTING);

      // Initialize Audio Contexts
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      
      const inputAudioContext = new AudioContext({ sampleRate: 16000 });
      // CRITICAL: Resume context to ensure it's not suspended (fixes "microphone not listening")
      await inputAudioContext.resume();

      const outputAudioContext = new AudioContext({ sampleRate: 24000 });
      // CRITICAL: Resume context to ensure it's not suspended (fixes "audio not playing")
      await outputAudioContext.resume();
      
      audioContextRef.current = outputAudioContext;

      // Audio Output Chain
      const outputNode = outputAudioContext.createGain();
      outputNode.connect(outputAudioContext.destination);

      // Analyser for Visualization (Output)
      const analyser = outputAudioContext.createAnalyser();
      analyser.fftSize = 256;
      analyser.connect(outputAudioContext.destination); // Connect to hear it too
      analyserRef.current = analyser;
      
      // Visualization Loop
      const updateVolume = () => {
        if (analyserRef.current) {
           const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
           analyserRef.current.getByteFrequencyData(dataArray);
           // Calculate average volume
           const average = dataArray.reduce((acc, val) => acc + val, 0) / dataArray.length;
           setVolume(average / 128); // Normalize somewhat
           setIsSpeaking(average > 10);
        }
        animationFrameRef.current = requestAnimationFrame(updateVolume);
      };
      updateVolume();

      // Get Microphone Stream
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        }
      });
      mediaStreamRef.current = stream;

      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      // --- LIVE API CONNECTION ---
      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        config: {
          responseModalities: ['AUDIO'] as any, // Use string to avoid Enum import issues
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } },
          },
          systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
        },
        callbacks: {
          onopen: () => {
            console.log('Gemini Live Connection Opened');
            setStatus(ConnectionStatus.CONNECTED);

            // Send initial trigger for the model to speak first
            sessionPromise.then((session) => {
              session.sendRealtimeInput({
                content: {
                  parts: [{ text: "Please start the conversation now with your greeting." }]
                }
              });
            });

            // Setup Input Streaming
            const source = inputAudioContext.createMediaStreamSource(stream);
            const scriptProcessor = inputAudioContext.createScriptProcessor(4096, 1, 1);
            processorRef.current = scriptProcessor;

            scriptProcessor.onaudioprocess = (audioProcessingEvent) => {
              const inputData = audioProcessingEvent.inputBuffer.getChannelData(0);
              const pcmBlob = createBlob(inputData);
              
              // Send data only when session is ready
              sessionPromise.then((session) => {
                session.sendRealtimeInput({ media: pcmBlob });
              });
            };

            source.connect(scriptProcessor);
            scriptProcessor.connect(inputAudioContext.destination);
          },
          onmessage: async (message: LiveServerMessage) => {
            // Handle Audio Output
            const base64Audio = message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
            
            if (base64Audio) {
              // Sync play times
              nextStartTimeRef.current = Math.max(
                nextStartTimeRef.current,
                outputAudioContext.currentTime
              );

              const audioBuffer = await decodeAudioData(
                decode(base64Audio),
                outputAudioContext,
                24000,
                1
              );

              const source = outputAudioContext.createBufferSource();
              source.buffer = audioBuffer;
              source.connect(outputNode);
              source.connect(analyser); // Connect to visualizer
              
              source.addEventListener('ended', () => {
                sourcesRef.current.delete(source);
              });

              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += audioBuffer.duration;
              sourcesRef.current.add(source);
            }

            // Handle Interruption
            if (message.serverContent?.interrupted) {
              console.log('Model interrupted');
              sourcesRef.current.forEach(source => {
                source.stop();
                sourcesRef.current.delete(source);
              });
              nextStartTimeRef.current = 0;
            }
          },
          onclose: () => {
            console.log('Gemini Live Connection Closed');
            cleanup();
          },
          onerror: (err) => {
            console.error('Gemini Live Error', err);
            cleanup();
            setStatus(ConnectionStatus.ERROR);
          }
        }
      });

      // Store session promise ref
      sessionRef.current = sessionPromise;

    } catch (error) {
      console.error("Failed to connect:", error);
      setStatus(ConnectionStatus.ERROR);
      cleanup();
    }
  }, [cleanup, status]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      cleanup();
    };
  }, [cleanup]);

  return {
    status,
    connect,
    disconnect: cleanup,
    isSpeaking,
    volume
  };
};