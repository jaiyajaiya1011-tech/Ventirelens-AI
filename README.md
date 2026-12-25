🚀 VentureLens AI – AI-Powered Startup Idea Evaluator

VentureLens AI is an AI-powered startup evaluation platform that helps entrepreneurs analyse their startup ideas and understand their business potential using Google's Gemini AI.

✨ Features

- AI-Powered Evaluation: Uses Google Gemini AI to analyse startup ideas.
- Startup Scoring: Generates an overall score out of 100.
- Market Analysis: Evaluates market demand and problem severity.
- Competition Analysis: Identifies competitive challenges.
- Innovation Assessment: Evaluates the uniqueness of the proposed solution.
- Revenue Potential: Analyses possible business revenue opportunities.
- Technical Feasibility: Evaluates implementation feasibility.
- AI-Generated Insights: Provides strengths, risks, evidence gaps, and improvement recommendations.

📊 Evaluation Categories

Category| Maximum Score
Market Demand| 25
Problem Severity| 15
Competition| 15
Innovation| 15
Revenue Potential| 15
Technical Feasibility| 15
Total| 100

🛠️ Tech Stack

Frontend

- React
- TypeScript
- Vite
- CSS

Backend

- Node.js
- Express.js
- TypeScript

AI Integration

- Google Gemini API
- Google GenAI SDK

📁 Project Structure

VentureLens-AI/
│
├── server/
│   ├── src/
│   │   └── index.ts
│   ├── package.json
│   ├── tsconfig.json
│   └── .env
│
├── venturelens-ai/
│   ├── src/
│   │   ├── App.tsx
│   │   └── App.css
│   ├── package.json
│   └── vite.config.ts
│
└── README.md

⚙️ Run Locally

1. Clone the repository

git clone YOUR_GITHUB_REPOSITORY_URL
cd VentureLens-AI

2. Start the backend

cd server
npm install

Create a ".env" file inside the "server" folder:

GEMINI_API_KEY=YOUR_GEMINI_API_KEY
PORT=5000

Start the backend:

npm run dev

3. Start the frontend

Open another terminal:

cd venturelens-ai
npm install
npm run dev

Open the local URL displayed by Vite.

🔐 Environment Variables

Keep your Gemini API key in the backend environment only.

Never upload ".env" files or API keys to GitHub.

🌐 Deployment

- Frontend: Vercel
- Backend: Render

Add your deployed website URL here after deployment:

Live Demo: https://venturelens-ai-seven.vercel.app/

🎯 Project Objective

The objective of VentureLens AI is to help aspiring entrepreneurs make more informed early-stage decisions by providing structured, AI-generated feedback on startup ideas.

⚠️ Disclaimer

VentureLens AI provides preliminary AI-generated assessments for educational and informational purposes. Its scores are not a guarantee of business success or a substitute for professional market research.

---

Developed with ❤️ using React, TypeScript, Node.js, and Google Gemini AI.
