import { useState, useRef, useCallback } from 'react';

export interface RealtimeMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  isFinal: boolean;
}

export const useRealtime = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [messages, setMessages] = useState<RealtimeMessage[]>([]);
  const [error, setError] = useState<string | null>(null);
  
  const pcRef = useRef<RTCPeerConnection | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const dcRef = useRef<RTCDataChannel | null>(null);

  const connect = useCallback(async () => {
    if (isConnected || isConnecting) return;
    
    setIsConnecting(true);
    setError(null);

    try {
      // 1. Get ephemeral token from our backend
      const sessionResponse = await fetch('http://localhost:3002/api/session', { method: 'POST' });
      const sessionData = await sessionResponse.json();
      console.log('Session data from backend:', sessionData);
      
      if (!sessionResponse.ok) {
        const errorMsg = sessionData?.error?.message || sessionData?.error || 'Failed to create session';
        throw new Error(typeof errorMsg === 'object' ? JSON.stringify(errorMsg) : errorMsg);
      }

      if (!sessionData || !sessionData.value) {
        throw new Error('Invalid session response: missing token value');
      }

      const EPHEMERAL_KEY = sessionData.value;

      // 2. Create RTCPeerConnection
      const pc = new RTCPeerConnection();
      pcRef.current = pc;

      // Set up audio output
      const audioEl = document.createElement('audio');
      audioEl.autoplay = true;
      audioRef.current = audioEl;
      
      pc.ontrack = (e) => {
        audioEl.srcObject = e.streams[0];
      };

      // Add local audio track (microphone)
      const ms = await navigator.mediaDevices.getUserMedia({ audio: true });
      pc.addTrack(ms.getTracks()[0]);

      // 3. Set up Data Channel for transcripts and control
      const dc = pc.createDataChannel('oai-events');
      dcRef.current = dc;

      dc.onmessage = (e) => {
        const event = JSON.parse(e.data);
        console.log('Received event:', event);
        
        // Handle transcript events
        if (event.type === 'response.audio_transcription.delta') {
          updateMessage(event.item_id, 'assistant', event.delta, false);
        } else if (event.type === 'response.audio_transcription.done') {
          updateMessage(event.item_id, 'assistant', event.transcript, true);
        } else if (event.type === 'conversation.item.input_audio_transcription.completed') {
          updateMessage(event.item_id, 'user', event.transcript, true);
        }
      };

      // 4. Create Offer and set local description
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);

      // 5. Exchange SDP with OpenAI Realtime API
      const baseUrl = 'https://api.openai.com/v1/realtime/calls';
      const model = 'gpt-realtime-2';
      const sdpResponse = await fetch(`${baseUrl}?model=${model}`, {
        method: 'POST',
        body: offer.sdp,
        headers: {
          Authorization: `Bearer ${EPHEMERAL_KEY}`,
          'Content-Type': 'application/sdp',
        },
      });

      if (!sdpResponse.ok) {
        const sdpError = await sdpResponse.text();
        console.error('SDP Exchange Error:', sdpError);
        throw new Error(`Failed to connect to OpenAI Realtime API: ${sdpResponse.status} ${sdpError}`);
      }

      const answerSdp = await sdpResponse.text();
      const answer: RTCSessionDescriptionInit = {
        type: 'answer',
        sdp: answerSdp,
      };

      await pc.setRemoteDescription(answer);
      
      setIsConnected(true);
    } catch (err: any) {
      console.error('Connection error:', err);
      setError(err.message || 'An unknown error occurred');
      cleanup();
    } finally {
      setIsConnecting(false);
    }
  }, [isConnected, isConnecting]);

  const disconnect = useCallback(() => {
    cleanup();
  }, []);

  const cleanup = () => {
    if (pcRef.current) {
      pcRef.current.close();
      pcRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.srcObject = null;
      audioRef.current = null;
    }
    dcRef.current = null;
    setIsConnected(false);
  };

  const updateMessage = (id: string, role: 'user' | 'assistant', text: string, isFinal: boolean) => {
    setMessages((prev) => {
      const index = prev.findIndex((m) => m.id === id);
      if (index === -1) {
        return [...prev, { id, role, text, isFinal }];
      }
      const newMessages = [...prev];
      newMessages[index] = { 
        ...newMessages[index], 
        text: isFinal ? text : (newMessages[index].text + text),
        isFinal 
      };
      return newMessages;
    });
  };

  return { isConnected, isConnecting, messages, error, connect, disconnect };
};
