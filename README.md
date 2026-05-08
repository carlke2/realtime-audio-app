# World Room: Creative Realtime Audio Worldbuilding

World Room is an immersive, low-latency audio application that lets you co-create universes with an AI worldbuilding companion. Using the OpenAI Realtime API (WebRTC), it provides a seamless voice-first experience for inventing settings, characters, and epic conflicts.

## Features

- 🎙️ **Realtime Voice Interaction**: Low-latency turn-taking using OpenAI's flagship `gpt-realtime-2` model.
- 🌌 **Immersive UI**: A cosmic, futuristic interface designed to inspire creativity.
- 📝 **Live Transcripts**: Real-time speech-to-text display for both user and assistant.
- 🔐 **Secure Session Management**: Backend-controlled ephemeral token generation to protect your API keys.
- 🔊 **WebRTC Audio**: High-fidelity, low-latency audio streaming directly in the browser.

## Tech Stack

- **Frontend**: React 18, Vite, TypeScript, WebRTC.
- **Backend**: Node.js, Express, TypeScript.
- **AI**: OpenAI Realtime API (`gpt-realtime-2`), Whisper (for transcription).

## Quick Start

### 1. Setup Environment
Create a `.env` file in the `backend` directory:
```env
OPENAI_API_KEY=your_sk_key_here
PORT=3002
```

### 2. Install Dependencies
```bash
# From the root directory
cd backend && npm install
cd ../frontend && npm install
```

### 3. Run the Application
Start both servers:
```bash
npm run dev
```

Open the link shown in your terminal (usually [http://localhost:5177](http://localhost:5177)).

## Project Structure

- `/backend`: Express server for session token generation on port 3002.
- `/frontend`: React application with WebRTC implementation.
- `/frontend/src/hooks/useRealtime.ts`: Core logic for OpenAI Realtime connection.
