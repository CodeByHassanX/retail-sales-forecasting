# Retail Sales Forecasting Application

A full-stack web application designed to predict future retail store sales using machine learning (XGBoost). It features a beautiful, dynamic frontend built with React and Vite, backed by a robust FastAPI backend.

## ✨ Features

- **Single Record Prediction:** Quickly enter store metrics (store ID, customers, day of week, etc.) to get an instant sales forecast.
- **Batch Processing & Upload:** Upload a CSV file containing multiple records to generate bulk predictions instantly.
- **Dynamic Dashboard:** A rich, interactive dashboard that visualizes your uploaded batch data, including Top Stores, Predicted Sales Trends, and model Feature Importance.
- **Prediction History:** A built-in SQLite database tracks all your past predictions (both single and batch) so you can review them at any time.
- **Export Data:** Download your batch predictions easily to a CSV file.

## 🛠️ Technology Stack

- **Frontend:** React, Vite, Recharts, Lucide-React, custom Glassmorphism CSS styling.
- **Backend:** Python, FastAPI, XGBoost, Pandas, SQLAlchemy (SQLite).
- **Deployment Ready:** Docker configuration (`docker-compose.yml`) included for easy containerized setup.

---

## 🚀 Getting Started Locally

### Prerequisites
- Node.js (v16+)
- Python (3.11/3.12)
- Docker (optional)

### 1. Backend Setup

Open a terminal and navigate to the `backend` directory:
```bash
cd backend
```

Create a virtual environment and install the dependencies:
```bash
python -m venv venv
venv\Scripts\activate      # On Windows
# source venv/bin/activate # On Mac/Linux

pip install -r requirements.txt
```

Run the FastAPI server:
```bash
uvicorn app:app --reload
```
The backend will be running at `http://localhost:8000`. You can view the API documentation at `http://localhost:8000/docs`.

### 2. Frontend Setup

Open a new terminal and navigate to the `frontend` directory:
```bash
cd frontend
```

Install the dependencies:
```bash
npm install
```

Start the Vite development server:
```bash
npm run dev
```
The frontend will be running at `http://localhost:5173`. Open this URL in your browser to interact with the application!

---

## 🐳 Running with Docker

If you prefer to run everything in isolated containers, ensure Docker Desktop is running and execute:

```bash
docker-compose up --build
```
This single command will build and spin up both the frontend and backend services.

---

## 📁 Project Structure

```
retail-sales-forecasting/
├── backend/
│   ├── app.py                 # FastAPI application entry point
│   ├── database.py            # SQLAlchemy setup for history logging
│   ├── requirements.txt       # Python dependencies
│   ├── models/                # Saved XGBoost ML models & feature columns
│   ├── routers/               # API endpoints (health, predict, upload, history)
│   ├── schemas/               # Pydantic validation schemas
│   └── services/              # Model inference logic
├── frontend/
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── src/
│       ├── App.jsx            # Routing and main layout
│       ├── index.css          # Core CSS variables and glassmorphism styling
│       ├── components/        # Reusable UI components (Sidebar, Navbar, Chart)
│       ├── pages/             # Route pages (Home, Dashboard, Upload, Predict)
│       └── services/          # Axios API communication
├── docker-compose.yml
└── README.md
```
