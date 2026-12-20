# Piyush Deepak Khodke — Full Stack Portfolio

A responsive MERN portfolio website built with React + Vite, Node.js, Express, and MongoDB.

## Features
- Responsive single-page portfolio
- About, skills, projects, education, experience, achievements, and contact sections
- Mobile navigation
- Resume download (place your PDF at `frontend/public/Piyush_Deepak_Khodke_Resume.pdf`)
- Contact form with frontend validation
- Express REST API that stores messages in MongoDB
- Basic backend validation and CORS configuration

## Requirements
- Node.js 18+
- npm
- MongoDB local installation or MongoDB Atlas connection string

## 1. Start the backend

```bash
cd backend
cp .env.example .env
npm install
```

Edit `backend/.env` and set `MONGO_URI`.

```bash
npm run dev
```

Backend runs at `http://localhost:5000`.

## 2. Start the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal (usually `http://localhost:5173`).

## API

### `GET /api/health`
Checks whether the API is running.

### `POST /api/contact`
Stores a contact message.

Example JSON:
```json
{
  "name": "Aarav Sharma",
  "email": "aarav@example.com",
  "subject": "Portfolio enquiry",
  "message": "I would like to discuss an opportunity."
}
```

### `GET /api/contact`
Returns recent messages for development/testing. In a production deployment, protect or remove this endpoint with authentication.

## Before submitting
1. Replace the resume PDF in `frontend/public/` with your actual resume.
2. Verify your GitHub, LinkedIn, and LeetCode links.
3. Update project dates and descriptions to reflect the final, accurate versions of your projects.
4. Set a strong MongoDB credential and restrict database network access.
5. Do not commit `.env` or secrets to GitHub.
6. The contact API stores messages; it does not send email notifications. Add an email service only if required.

## Suggested assignment demonstration
1. Show the responsive layout at desktop and mobile widths.
2. Navigate through About, Skills, Projects, and Achievements.
3. Submit the contact form.
4. Show the saved message in MongoDB Compass or Atlas.
5. Explain the React → Express REST API → Mongoose → MongoDB data flow.
