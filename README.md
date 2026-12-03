# AI Career Guidance System

An AI-powered web application that helps students and job seekers discover suitable career paths, identify skill gaps, follow personalized learning roadmaps, explore job recommendations, and improve their interview skills.

## 🌐 Live Demo

**Live Website:** https://career-guidance-system-ochre.vercel.app/

**Backend API:** https://career-guidance-system-ka1x.onrender.com/

**Backend Health Check:** https://career-guidance-system-ka1x.onrender.com/health

## 📌 Project Overview

AI Career Guidance System is designed to guide users toward their career goals through personalized career recommendations and AI-powered assistance.

Users can complete their career assessment, explore recommended career paths, analyze their skills, follow learning roadmaps, discover relevant job opportunities, and practice interviews using AI.

## ✨ Features

- **User Authentication:** Secure user registration and login with JWT-based authentication and HTTP-only cookies.
- **Career Assessment:** Collects users' education, career interests, skills, skill levels, and career goals.
- **AI Career Guidance:** Provides personalized career recommendations based on user assessment data.
- **Skill Gap Analysis:** Helps users identify the skills they need to improve for their selected career.
- **Learning Roadmap:** Provides structured learning steps to help users achieve their career goals and track progress.
- **Job Recommendations:** Suggests relevant job opportunities based on career interests and skills.
- **AI Mock Interview:** Allows users to practice interview questions and improve their interview preparation.
- **Progress Tracking:** Helps users monitor their learning progress and completed roadmap steps.
- **User Profile:** Displays and manages user profile and career-related information.

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- JavaScript (JSX)
- Tailwind CSS
- Redux Toolkit
- React Router DOM
- Axios
- Framer Motion
- Lucide React
- React Toastify

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt
- Cookie Parser
- OpenAI SDK

### AI Integration
- OpenRouter API

### Deployment
- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

## 📁 Project Structure

```text
Career-Guidance-System/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── redux/
│   │   ├── assets/
│   │   └── ...
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routers/
│   ├── services/
│   ├── utils/
│   ├── .env.example
│   ├── index.js
│   └── package.json
│
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js (20.19+ or 22.12+)
- npm
- MongoDB (local installation or MongoDB Atlas account)
- OpenRouter API Key

### 1. Clone the Repository

```bash
git clone https://github.com/Harpal-Chauhan/Career-Guidance-System.git
```

```bash
cd Career-Guidance-System
```

### 2. Backend Setup

Navigate to the server directory:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `server` directory and configure:

```env
PORT=4040
DB=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
OPENROUTER_API_KEY=your_openrouter_api_key
OPENROUTER_MODEL=openrouter/free
CLIENT_URL=http://localhost:5173
```

Start the backend development server:

```bash
npm run dev
```

Backend runs locally at:

`http://localhost:4040`

Health check:

`http://localhost:4040/health`

### 3. Frontend Setup

Open another terminal and navigate to the client directory:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `client` directory:

```env
VITE_API=http://localhost:4040/career-guidance
```

Start the frontend development server:

```bash
npm run dev
```

Frontend runs locally at:

`http://localhost:5173`

## 🔐 Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Backend server port |
| `DB` | MongoDB connection string |
| `JWT_SECRET` | Secret key used for JWT authentication |
| `OPENROUTER_API_KEY` | OpenRouter API key for AI integration |
| `OPENROUTER_MODEL` | AI model configuration |
| `CLIENT_URL` | Frontend URL allowed by backend CORS |
| `VITE_API` | Backend API base URL used by frontend |

**Important:** Never commit actual `.env` files, database credentials, JWT secrets, or API keys to GitHub. Use `.env.example` as a configuration reference.

## 🚀 Deployment

The application is deployed using:

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas

Production frontend API configuration:

```env
VITE_API=https://career-guidance-system-ka1x.onrender.com/career-guidance
```

Backend production configuration should use the deployed frontend URL in `CLIENT_URL`.

## 👨‍💻 Author

**Harpal Chauhan**

- GitHub: https://github.com/Harpal-Chauhan
- Project Repository: https://github.com/Harpal-Chauhan/Career-Guidance-System
- Live Project: https://career-guidance-system-ochre.vercel.app/

---

⭐ If you find this project useful, consider giving it a star on GitHub.

**AI Career Guidance System – Build Your Career With AI Guidance.**