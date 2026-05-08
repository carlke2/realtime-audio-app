# Developer Notes: Realtime Audio Implementation

## Session Lifecycle
1. **Request**: Frontend requests a session token from `/api/session`.
2. **Generation**: Backend calls OpenAI's `/sessions` endpoint using the permanent `OPENAI_API_KEY`.
3. **Delivery**: Backend returns the `client_secret` (ephemeral key) to the frontend.
4. **Connection**: Frontend uses the ephemeral key to establish a WebRTC connection via `RTCPeerConnection`.

## Latency Considerations
- **WebRTC vs WebSockets**: This app uses WebRTC for its superior handling of real-time audio streams and jitter buffer management.
- **VAD (Voice Activity Detection)**: Server-side VAD is enabled in the backend session configuration. This allows the model to automatically detect when the user has finished speaking and trigger a response.

## Audio Permissions
The browser requires explicit user interaction (like clicking a button) to start the microphone stream. The `connect` function in `useRealtime.ts` handles this by requesting `getUserMedia`.

## Error Recovery
- **Disconnected States**: The UI provides a clear "OFFLINE" state.
- **Cleanup**: The `cleanup` function in `useRealtime` ensures tracks and connections are properly closed to avoid memory leaks or "mic in use" hangs.

## Model Guidance
As of May 2026, the application uses `gpt-realtime-2`, which offers enhanced reasoning and lower latency compared to previous preview models.
