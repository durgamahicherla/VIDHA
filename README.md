# VIDHA 2.0 – AI-Powered Smart Study Planner

**VIDHA** is an AI-powered study planning and productivity platform designed to help students organize their learning, track academic progress, prepare for interviews, and improve their study habits through intelligent assistance.

VIDHA combines personalized study planning, AI-powered interaction, quizzes, progress tracking, and interview preparation in one platform.

## ✨ Features

- **AI Study Assistant (Aura AI):** Interact with an AI assistant powered by Google Gemini for study-related guidance.
- **Smart Study Planner:** Create and manage personalized study plans based on subjects, available study hours, and exam dates.
- **Quiz Module:** Practice quizzes and track quiz performance.
- **Progress Tracking:** Monitor learning progress and quiz results.
- **Interview Preparation:** Access interview preparation resources.
- **Mock Interview:** Practice interview sessions.
- **Study Timer:** Manage focused study sessions.
- **Mood Check-in:** Record your study mood.
- **Leaderboard:** View learning activity and rankings.
- **Secure Authentication:** Student signup and login with JWT-based authentication.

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
- MySQL

### AI Integration
- Google Gemini API

### Tools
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

Create a MySQL database:

```sql
CREATE DATABASE vidha_db;
```

Configure these environment variables:

```text
DB_URL=jdbc:mysql://localhost:3306/vidha_db
DB_USERNAME=your_mysql_username
DB_PASSWORD=your_mysql_password
JWT_SECRET=your_generated_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
```

Never commit actual passwords, JWT secrets, or API keys to GitHub.

### 5. Run the Backend

Run the Spring Boot application.

Backend default URL:

```text
http://localhost:8080
```

## 🔐 Security

- Password encryption using BCrypt.
- JWT-based authentication.
- Protected backend API endpoints.
- Gemini API key maintained on the backend.
- Sensitive configuration managed through environment variables.

## 🚀 Future Enhancements

- Advanced AI-based personalized learning recommendations.
- Enhanced mock interview evaluation.
- Detailed learning analytics.
- Additional intelligent study assistance features.

## 👩‍💻 Developer

**Durga Mahicherla**

B.Tech – Computer Science and Engineering (AI & ML)

- GitHub: [durgamahicherla](https://github.com/durgamahicherla)
- Project Repository: [VIDHA](https://github.com/durgamahicherla/VIDHA)

---

⭐ If you find VIDHA interesting, consider giving this repository a star!

**VIDHA 2.0 – Learn Smarter. Plan Better. Grow Further.**
