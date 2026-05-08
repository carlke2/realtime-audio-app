# Validation Checklist: World Room

Use this checklist to verify the functionality and quality of the application.

## 1. Environment & Setup
- [ ] `.env` exists in `backend/` with a valid `OPENAI_API_KEY`.
- [ ] Backend is running on port 3001 (`npm run dev` in `backend/`).
- [ ] Frontend is running on port 5173 (`npm run dev` in `frontend/`).

## 2. Audio Permissions
- [ ] Click "START ADVENTURE" or the center orb.
- [ ] Browser prompts for microphone access.
- [ ] Granting access allows the connection to proceed.

## 3. Connection & Session
- [ ] Status badge changes from "OFFLINE" to "LIVE SESSION".
- [ ] Center orb begins to glow and float.
- [ ] Visualizer bars appear at the bottom.

## 4. Conversation Quality
- [ ] Speak a greeting (e.g., "Hello, let's build a world!").
- [ ] Assistant responds with audio.
- [ ] Audio is clear and latency is minimal.
- [ ] Assistant stays in character as a worldbuilding companion.

## 5. Transcripts
- [ ] Your speech is transcribed and appears in the right panel.
- [ ] The assistant's response is transcribed and appears in the right panel.
- [ ] Messages are correctly labeled ("user" / "assistant").

## 6. Disconnection & Cleanup
- [ ] Click "END SESSION" or the center orb while active.
- [ ] Status returns to "OFFLINE".
- [ ] Microphone usage indicator (browser icon) disappears.
- [ ] Transcript remains visible for review.
