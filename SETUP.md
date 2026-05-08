# Setup Guide: World Room

Follow these steps to get your worldbuilding companion up and running.

## Prerequisites
- Node.js 18 or higher.
- A valid OpenAI API Key with access to the Realtime API.

## 1. Backend Configuration
1. Navigate to the `backend` folder.
2. Create a `.env` file.
3. Add your `OPENAI_API_KEY`.
4. Run `npm install`.

## 2. Frontend Configuration
1. Navigate to the `frontend` folder.
2. Run `npm install`.
3. Ensure the `VITE_API_URL` (if used) points to `http://localhost:3002`.

## 3. Launching
You need two terminal windows:

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

**Or run both from root:**
```bash
npm run dev
```

## Troubleshooting
- **Mic Permissions**: Ensure your browser has permission to access the microphone.
- **Connection Errors**: Check the backend logs for OpenAI API errors. The ephemeral token request might fail if your API key lacks credits or access.
- **Latency**: Ensure a stable internet connection for the best WebRTC experience.
