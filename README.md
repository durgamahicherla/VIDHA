# VIDHA 2.0 – AI-Powered Smart Study Planner 🚀

**VIDHA** is an AI-powered smart study planning and productivity platform designed to help students organize their learning, track academic progress, prepare for interviews, and build effective study habits through intelligent assistance.

VIDHA brings personalized study planning, AI-powered interaction, quizzes, progress tracking, and interview preparation together in one platform.

🌐 **Live Demo:** https://vidha-three.vercel.app/

## ✨ Features

- **Aura AI – AI Study Assistant:** Get intelligent study-related guidance and interact with an AI assistant powered by Google Gemini.
- **Smart Study Planner:** Create and manage personalized study plans based on subjects, available study hours, and exam dates.
- **Quiz Module:** Practice quizzes and evaluate your knowledge.
- **Progress Tracking:** Monitor learning progress and quiz performance.
- **Interview Preparation:** Access interview preparation resources.
- **Mock Interview:** Practice interview sessions to improve interview readiness.
- **Study Timer:** Manage focused study sessions and improve productivity.
- **Mood Check-in:** Record your study mood.
- **Leaderboard:** View learning activity and rankings.
- **Secure Authentication:** Student registration and login using JWT-based authentication.

## 🛠️ Tech Stack

### Frontend
- React.js
- JavaScript
- Vite
- CSS
- React Router
- Framer Motion

### Backend
- Java 17
- Spring Boot
- Spring Security
- Spring Data JPA
- JWT Authentication
- Maven

### Database
- MySQL-compatible database (TiDB Cloud)

### AI Integration
- Google Gemini API

### Deployment
- Vercel – Frontend Hosting
- Render – Backend Hosting

### Development Tools
- Visual Studio Code
- Spring Tool Suite (STS)
- MySQL Workbench
- Postman
- Git & GitHub

## 🏗️ Project Structure

```text
VIDHA/
│
├── public/
├── src/
│   ├── components/
│   ├── services/
│   ├── pages/
│   └── ...
│
├── vidha-backend/
│   ├── src/main/java/com/vidha/
│   │   ├── config/
│   │   ├── controller/
│   │   ├── dto/
│   │   ├── entity/
│   │   ├── repository/
│   │   ├── security/
│   │   └── service/
│   │
│   ├── src/main/resources/
│   ├── pom.xml
│   └── Dockerfile
│
├── package.json
└── README.md
```

## 🚀 Live Deployment

| Component | Platform | URL |
|---|---|---|
| Frontend | Vercel | https://vidha-three.vercel.app/ |
| Backend | Render | https://vidha-backend-js3a.onrender.com |

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/durgamahicherla/VIDHA.git
cd VIDHA
```

### 2. Frontend Setup

```bash
npm install
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

### 3. Backend Setup

Open the `vidha-backend` folder in Spring Tool Suite or IntelliJ IDEA.

Configure the required environment variables before running the application.

### 4. Database Configuration

Configure the database connection and required environment variables:

```text
DB_URL=your_database_url
DB_USERNAME=your_database_username
DB_PASSWORD=your_database_password
JWT_SECRET=your_generated_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
```

Never commit actual passwords, JWT secrets, or API keys to GitHub.

### 5. Run the Backend

Run the Spring Boot application using STS or Maven.

Backend default URL:

```text
http://localhost:8080
```

## 🔐 Security

- Password encryption using BCrypt.
- JWT-based authentication.
- Protected backend API endpoints.
- Gemini API key maintained securely on the backend.
- Sensitive configuration managed through environment variables.
- Frontend and backend communication through REST APIs.

## 🔮 Future Enhancements

- Advanced AI-based personalized learning recommendations.
- Enhanced mock interview evaluation.
- Detailed learning analytics and reports.
- Additional intelligent study assistance features.

## 👩‍💻 Developer

**Durga Mahicherla**

B.Tech – Computer Science and Engineering (AI & ML)

- **GitHub:** https://github.com/durgamahicherla
- **Project Repository:** https://github.com/durgamahicherla/VIDHA
- **Live Application:** https://vidha-three.vercel.app/

---

⭐ If you find VIDHA interesting, consider giving this repository a star!

**VIDHA 2.0 – Learn Smarter. Plan Better. Grow Further.**
