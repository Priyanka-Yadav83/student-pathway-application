# Student Personalised Learning Pathway

This is a React + TypeScript application built using **Vite** that visualizes a student's personalised learning pathway based on academic performance data.

The application displays:
- Student overview
- Subject-wise learning insights
- Academic scores (EOL / FA / SA)
- Predicted performance
- Descriptive & prescriptive feedback

All data is rendered dynamically from a provided JSON file.

## Tech Stack
- React 19
- TypeScript
- Vite
- React Router DOM
- CSS (no UI libraries)
- Local JSON data (mock API)

---

## 📂 Project Structure
src/
├── components/
│ ├── StudentOverview.tsx
│ ├── SubjectRail.tsx
│ └── SubjectDetail.tsx
├── data/
│ └── grade8A_dev.json
├── services/
│ └── dataService.ts
├── App.tsx
├── main.tsx
└── styles
    ├── global.css
├── tests/
 │    ├── InfoBox.test.tsx
 │    ├── ProgressBar.test.tsx
 │    └── StudentCard.test.tsx

## Data Handling -  
Data is fetched from a local JSON file using a mock async service.(grade8A_dev (1).json)

## Setup Instructions

### Install Dependencies
npm install
npm run dev
The app will run at:http://localhost:5173

### Run the test 
npm test


