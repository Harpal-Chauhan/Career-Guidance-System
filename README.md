# AI Career Guidance System

A React + Vite frontend and Express + MongoDB backend for career assessment, AI career guidance, skill-gap analysis, learning roadmaps, and roadmap quizzes.

## Requirements

- Node.js 20.19+ or 22.12+ (required by the Vite 8 toolchain)
- npm
- MongoDB connection string
- OpenRouter API key for AI-powered endpoints

## Environment setup

1. In `server`, copy `.env.example` to `.env`. Set `DB`, a long random `JWT_SECRET`, and `OPENROUTER_API_KEY`. `OPENROUTER_MODEL` is optional and defaults to `openrouter/free`.
2. In `client`, copy `.env.example` to `.env`. Set `VITE_API` to the backend base URL, including `/career-guidance`.
3. Never commit or share `.env` files. The ZIP intentionally excludes local environment files and contains only placeholder `.env.example` files.

## Install and run

Open two terminals from the project root.

### Backend

```bash
cd server
npm install
npm run dev
```

### Frontend

```bash
cd client
npm install
npm run dev
```

The API health endpoint is `http://localhost:5000/health`.

## Tests

Run backend unit tests with:

```bash
cd server
npm test
```

The current automated tests cover input normalization and assessment skill normalization. Live MongoDB, authentication-cookie behavior in a browser, and OpenRouter responses require your own configured services and should be checked in your local environment.

## Skill data consistency

The saved assessment is the canonical source for the skills shown on Profile and Dashboard. Registration-time skill values are not merged into those displays. If the `Other` option is selected, its custom value is split on commas, semicolons, or new lines and deduplicated for display.
