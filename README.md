# Recruitment AI Agent

Multi-tenant recruitment SaaS platform with a Spring Boot backend and Next.js frontend. This README documents how to set up the project exactly as tested and captures the caveats discovered while following the original handoff notes.

## Repository structure

```
.
├── backend/          # Spring Boot 3.4.1 application (Java 21, MongoDB)
├── frontend/         # Next.js 16 (App Router + Turbopack) client
├── n8n-workflows/    # Reference workflows for integrations
└── .vscode/          # Workspace settings
```

## Prerequisites

| Tool | Version tested | Notes |
| --- | --- | --- |
| Java | 21 (Temurin/Zulu) | Must be available on `JAVA_HOME` |
| Maven | 3.9+ | Required to run `mvn spring-boot:run` (not installed on the test machine by default) |
| Node.js | 18.18+ or 20.x LTS | Next.js 16 requires Node 18.17+ |
| npm | 10.x | Installed with Node (frontend tested with npm 10.5.2) |
| MongoDB | 6.x+ | Provide a connection string via env vars |
| n8n (optional) | — | Needed only if you want to exercise the provided workflows |

> **Important:** The backend loads environment variables from a `.env` file in `backend/` (via `dotenv-java`). Create it before starting the server.

## Environment variables

Create `backend/.env` (or export the vars in your shell) with at least:

```
MONGODB_URI=mongodb://localhost:27017
MONGODB_DATABASE=recruitment_saas_default
MAIL_USERNAME=your_smtp_username
MAIL_PASSWORD=your_smtp_password
JWT_SECRET=change_me
N8N_WEBHOOK_URL=https://n8n.example.com/webhook
N8N_WEBHOOK_SECRET=optional_secret
```

Frontend reads `frontend/.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:10000
```

Adjust the host/port if you run the backend elsewhere.

## Backend (Spring Boot)

1. Install dependencies (only required once):
   ```bash
   cd backend
   mvn clean install
   ```
2. Run the application:
   ```bash
   mvn spring-boot:run
   ```
   *If you see `bash: mvn: command not found`, install Maven and ensure it is on your PATH.*
3. The API listens on `http://localhost:10000` by default. Port can be changed in `backend/src/main/resources/application.yml`.

### Useful backend commands

- Run tests: `mvn test`
- Package JAR: `mvn clean package`

## Frontend (Next.js)

1. Install dependencies:
   ```bash
   cd frontend
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
   - Next.js served at `http://localhost:3000`.
   - Turbopack may warn about multiple lockfiles if you have another `package-lock.json` above this folder. Set `turbopack.root` in `next.config.ts` or remove extraneous lockfiles to silence the warning.

### Additional frontend scripts

- `npm run build` – production build
- `npm run lint` – lint with ESLint / Next.js defaults

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| `bash: mvn: command not found` | Install Maven (e.g., `brew install maven`) and re-run `mvn spring-boot:run`. |
| Next.js warning about inferred workspace root | Add `turbopack: { root: __dirname }` to `next.config.ts` or keep a single lockfile at the repo root. |
| 4xx/5xx responses from API | Ensure MongoDB is running and `MONGODB_URI/MONGODB_DATABASE` are valid. |
| Frontend cannot reach backend | Confirm `NEXT_PUBLIC_API_URL` points to the backend origin and that CORS/network rules allow the request. |

## Running the stack (summary)

```bash
# Backend (new terminal)
cd backend
mvn spring-boot:run

# Frontend (separate terminal)
cd frontend
npm install    # first time only
npm run dev
```

Once both services are running, open `http://localhost:3000` to use the Recruitment AI Agent UI, which proxies API calls to `http://localhost:10000` via the configured `NEXT_PUBLIC_API_URL`.
