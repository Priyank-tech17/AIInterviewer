# AI Interviewer

A full-stack interview-practice application. Users choose a job role, level, interview type, and question count; answer with recorded audio or code; and review AI-generated feedback and scores.

## Features

- Interview question generation with Ollama and Mistral
- Audio transcription with Whisper
- Coding answers in Monaco Editor
- Technical interview feedback and ideal answers
- Session history, question-level results, and performance charts
- User accounts with password hashing, JWT authentication, and optional Google login
- Real-time session updates with Socket.IO

## Technology

- Frontend: React, Vite, Redux Toolkit, React Router, Tailwind CSS, Monaco Editor, Chart.js
- API: Node.js, Express, MongoDB, Mongoose, JWT, Socket.IO
- AI service: Python, FastAPI, Ollama, Whisper, PyDub, FFmpeg

## Requirements

- Node.js and npm
- Python 3.10 or newer and pip
- MongoDB running locally or a MongoDB Atlas connection string
- Ollama installed, with the Mistral model available (`ollama pull mistral`)
- FFmpeg installed and available on PATH for audio conversion

## Configuration

Copy `.env.example` to `.env` in this project folder and set your MongoDB URI, JWT secret, and Google OAuth client ID if Google login is enabled. The Vite configuration reads `VITE_API_URL` from the project-root `.env`.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/ai-interviewer
JWT_SECRET=replace-this-with-a-long-random-secret
GOOGLE_CLIENT_ID=your-google-client-id
VITE_API_URL=http://localhost:5000/api
AI_SERVICE_PORT=8000
OLLAMA_MODEL_NAME=mistral
AI_ALLOWED_ORIGINS=http://localhost:5173,http://localhost:5174
```

Never commit the real `.env` file or share real secrets in screenshots or reports.

## Install and run

Open four terminals from the project folder.

### 1. Start Ollama

```powershell
ollama pull mistral
ollama serve
```

If Ollama is already running in the background, run `ollama run mistral` in its own terminal to confirm the model is available.

### 2. Start the AI service

```powershell
cd ai-service
python -m venv venv
.\venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python main.py
```

### 3. Start the backend

```powershell
cd backend
npm install
npm run dev
```

### 4. Start the frontend

```powershell
cd frontend
npm install
npm run dev
```

Open the URL printed by Vite, normally `http://localhost:5173`.

## Project layout

```text
ai-service/       FastAPI endpoints for question generation, transcription, and evaluation
backend/          Express API, authentication, MongoDB models, and interview sessions
frontend/         React application, interview screens, profile, dashboard, and review
```

## Notes and limitations

- The AI model may return incomplete or inconsistent content; review generated questions and scores critically.
- The confidence score is an AI estimate from the answer content. The current application does not analyze vocal tone or measure a person's psychological confidence.
- Whisper's `base.en` model is English-focused.
- Local development CORS origins are configured for Vite on ports 5173 and 5174. Set `AI_ALLOWED_ORIGINS` when using a different frontend origin.
