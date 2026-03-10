# Self-Directed Learning Web Application (MERN)

![Dashboard Screenshot](./screenshots/dashboard.png)

<div align="center">
  <h3 align="center">Interactive Platform to Learn Computer Science Concepts – Personalised, Gamified and Trackable</h3>
  <div>
    <img src="https://img.shields.io/badge/-MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
    <img src="https://img.shields.io/badge/-Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js" />
    <img src="https://img.shields.io/badge/-React-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
    <img src="https://img.shields.io/badge/-Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js" />
    <img src="https://img.shields.io/badge/-TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/-JWT Authentication-FFB000?style=for-the-badge&logo=jsonwebtokens&logoColor=white" alt="JWT" />
  </div>
</div>

---

## Table of Contents

1. [Tech Stack](#tech-stack)
2. [Features](#features)
3. [Quick Start](#quick-start)
4. [Screenshots](#screenshots)
5. [Deployment](#deployment)
6. [Future Work](#future-work)
7. [Useful Links](#useful-links)

---

## Tech Stack

- **MongoDB** – NoSQL database for flexible, scalable data storage  
- **Express.js** – Backend web framework for RESTful APIs  
- **React** – Frontend library for interactive UI  
- **Node.js** – Server-side JavaScript runtime  
- **TypeScript** – Type-safe language for backend code  
- **Mongoose** – ODM for MongoDB  
- **Axios** – Handles HTTP requests from client to server  
- **JWT Authentication** – Secure user login and session handling

---

## Features

- **User Authentication**  
  Secure registration, login and logout using JWT tokens  

- **Readiness Assessment Quiz**  
  Initial quiz evaluates user level: Foundation → Beginner → Intermediate → Advanced  

- **Goal Setting**  
  Set learning goals with personal deadlines  

- **Structured ML Content**  
  Four levels of curated content with visuals and code snippets  

- **Quizzes & Evaluation**  
  Track understanding with quizzes and instant feedback  

- **Progress Tracking**  
  Visual progress bar and historical score tracking  

- **Certificate Generation**  
  Auto-generate personalised certificates after course completion  

- **Built-in User Guide**  
  Integrated help section for seamless onboarding  

---

## Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/)
- [MongoDB](https://www.mongodb.com/)
- [Git](https://git-scm.com/)

---

### Installation Instructions

1. **Open the project directory**  
   Make sure your terminal is in the root folder that contains both `client` and `server`.

2. **Install backend dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../client
   npm install
   ```

4. **Return to the project root**
   ```bash
   cd ..
   ```

5. **Start the full app**
   ```bash
   npm run dev
   ```
   This starts both the backend and frontend from the root folder.

6. **Open the app**
   Visit [http://localhost:3000](http://localhost:3000) if the browser does not open automatically.

### Run Services Separately

If you want to start each service manually:

```bash
cd server
npm run dev
```

```bash
cd client
npm start
```

---

## Screenshots


![Goals Screenshot](./screenshots/goals.png)  
*Setting Goals*

![Quiz Screenshot](./screenshots/quiz.png)  
*Interactive quiz module with immediate feedback*

![Assessment Screenshot](./screenshots/assessment.png)  
*ML readiness assessment*


---

## Deployment

### Deploy Frontend with [Vercel](https://vercel.com)

1. Push frontend code to GitHub  
2. Log in to Vercel and import the GitHub repo  
3. Set build settings (e.g., `npm run build`, output dir: `dist`)  
4. Deploy and get a live URL

### Deploy Backend with [Render](https://render.com) or [Heroku](https://heroku.com)

1. Push backend code to GitHub  
2. Connect repo on Render or Heroku  
3. Set environment variables:
   - `JWT_SECRET`
   - `MONGO_URI`
4. Deploy and test API endpoint

---

## Future Work

- **Video Content**  
  Embed tutorials and explanations for ML topics  

- **Integrated Code Editor**  
  Run Python and JS snippets directly in the app  

- **Community Forums**  
  Discussion boards for peer support and Q&A  

- **Personalized Learning Paths**  
  Smart suggestions based on user performance  

- **Social Integration**  
  Link profiles with GitHub, LinkedIn for certification sharing  

---

## Useful Links

- [React Documentation](https://reactjs.org/)
- [Express.js Docs](https://expressjs.com/)
- [MongoDB Docs](https://www.mongodb.com/docs/)
- [Node.js Docs](https://nodejs.org/en/docs)
- [TypeScript Docs](https://www.typescriptlang.org/docs/)
- [JWT Intro](https://jwt.io/introduction)

---
