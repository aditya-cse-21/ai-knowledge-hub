## AI Knowledge Hub

AI Knowledge Hub is a full-stack knowledge management platform that lets teams author, curate, and summarize AI-related articles. It provides role-based access control, article CRUD, and LLM-powered summarization with swap-able providers (OpenAI, Gemini, or a built-in mock). The monorepo contains a Node.js/Express API, a Vite/React frontend, and Dockerized infrastructure for production-ready deployment.

### Features
- Secure JWT authentication with user and admin roles
- Role-aware article management with search, tag filtering, pagination, and sorting
- LLM-backed article summarization with provider switching via environment configuration
- Tailwind-powered responsive UI with light/dark mode
- Production Docker setup for API, frontend, and MongoDB
- ESLint and Prettier for consistent code quality on both server and client

### Tech Stack
- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT, Helmet, Morgan, Express Rate Limit
- **Frontend:** Vite, React, React Router, Tailwind CSS, Axios
- **LLM Providers:** OpenAI, Google Gemini, or mock summarizer
- **Deployment:** Docker & docker-compose

## Getting Started

### 1. Clone the Repo
```bash
git clone https://github.com/your-org/ai-knowledge-hub.git
cd ai-knowledge-hub
```

### 2. Configure Environment Variables
Copy the sample env files:
```bash
cp .env.example .env
cp server/.env.example server/.env
cp client/.env.example client/.env
```

Update the copies as needed. Mock LLM works out of the box, so no external keys are required for initial testing.

### 3. Run with Docker (Recommended)
```bash
docker-compose up --build
```

This starts:
- `mongo` at `mongodb://localhost:27017/aihub`
- `api` (Express) at `http://localhost:5000`
- `web` (Vite preview) at `http://localhost:5173`

Visit `http://localhost:5173` to use the app. The API health check is exposed at `http://localhost:5000/health`.

### 4. Local Development (Without Docker)
Run MongoDB locally, then use two terminals:

```bash
# Terminal 1
cd server
npm install
npm run dev

# Terminal 2
cd client
npm install
npm run dev
```

Ensure the frontend `.env` points `VITE_API_URL` to the API origin (default `http://localhost:5000`).

### LLM Provider Configuration
- Set `LLM_PROVIDER` to `mock`, `openai`, or `gemini`.
- Provide `OPENAI_API_KEY` or `GEMINI_API_KEY` when using those providers.
- Gemini integration leverages `@google/generative-ai`. If the API key is absent or a request fails, the service falls back to the mock summarizer.

### Creating an Admin User
New accounts default to the `user` role. To promote a user to admin for testing, run:
```bash
docker exec -it mongo mongosh aihub --eval "db.users.updateOne({ email: 'user@example.com' }, { \$set: { role: 'admin' } })"
```
Adjust the email/database as needed. Alternatively, update the document directly in your MongoDB GUI.

### Optional Admin Endpoints
- `GET /users` (admin only) returns a sanitized list of users. This route is implemented but optional to expose externally; see `server/src/routes/userRoutes.js`.

### Tests and Manual Acceptance Flow
Manual verification steps:
1. Register → Login → Create article → View dashboard list → Open article → Edit (owner) → Summarize → Confirm summary persists.
2. Promote a test account to admin → Login → Delete any article → Call `/users` and verify access.
3. Confirm role-aware UI: users cannot delete unmatched articles, and admins see elevated controls.
4. Run `docker-compose up --build` and ensure health checks and UI work at the expected ports.

### Extensibility Notes
- Add new AI provider integrations in `server/src/services/llmService.js`.
- Enhance analytics or collaboration features from `articleController` or React context.
- Tailwind configuration (`client/tailwind.config.js`) includes placeholders for theme extension.

### Scripts
- **Server:** `npm run dev`, `npm run start`, `npm run lint`
- **Client:** `npm run dev`, `npm run build`, `npm run preview`, `npm run lint`

### Contributing
- Follow ESLint/Prettier rules (run `npm run lint` before committing).
- All new endpoints should use `asyncHandler`, proper validation, and centralized error handling.

### License
MIT (update as needed).

### Final Run Instructions
1. `cp .env.example .env`
2. `cp server/.env.example server/.env`
3. `cp client/.env.example client/.env`
4. `docker-compose up --build`
5. Navigate to `http://localhost:5173`

