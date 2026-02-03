<div align="center">

# 🏛️ AUCIS
### **Autonomous Urban Crime Intelligence System**

*An AI-powered autonomous surveillance system that thinks, decides, and acts — all on its own.*

[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-009688?style=for-the-badge&logo=fastapi)](https://fastapi.tiangolo.com/)
[![Python](https://img.shields.io/badge/Python-3.10+-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://typescriptlang.org/)
[![Gemini AI](https://img.shields.io/badge/Gemini-AI-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev/)

---

**🌟 Built for the Google Developer Groups Hackathon 🌟**

</div>

---

## 🤔 What is AUCIS?

Imagine a city that can **see**, **understand**, and **respond** to problems — without waiting for humans to notice. That's AUCIS.

**AUCIS** is an **Autonomous Urban Crime Intelligence System** that monitors cities through CCTV cameras and citizen reports, analyzes the data using AI, and automatically dispatches response teams — all without human intervention.

> *"It's like having a super-smart city manager that never sleeps, never gets tired, and makes decisions in seconds."*

---

## 🎯 The Problem We're Solving

Urban areas face a common challenge:

- 🚨 **Slow Response Times** — By the time someone reports an issue, it's often too late
- 👁️ **Information Overload** — Thousands of CCTV feeds, but not enough eyes to watch them all
- 🔄 **Manual Coordination** — Dispatching teams requires phone calls, paperwork, delays
- 📊 **No Learning** — The same problems keep happening because the system doesn't learn

**AUCIS fixes all of this.**

---

## 🧠 How It Works — The Brain Behind the System

AUCIS operates on a simple but powerful loop that runs autonomously every 5 seconds:

<div align="center">

### **SENSE → DECIDE → ACT → LEARN**

</div>

![AUCIS Architecture](docs/architecture.svg)

### The Four Pillars:

| Step | What Happens | Service |
|------|-------------|---------|
| **1️⃣ SENSE** | Ingests live data from CCTV cameras, citizen apps, and IoT sensors | `IngestionService` |
| **2️⃣ DECIDE** | AI analyzes the data, identifies threats, and assigns priority scores | `IntelligenceService` |
| **3️⃣ ACT** | Automatically dispatches the right team to the right location | `ActionService` |
| **4️⃣ LEARN** | Feeds results back to improve future decisions | `LearningService` |

**The magic?** All of this happens **without any human pressing a button**.

---

## ✨ Features That Make Us Different

### 🤖 **Fully Autonomous Operation**
Once started, AUCIS runs on its own. It continuously monitors, analyzes, and responds 24/7.

### 🔍 **AI-Powered Computer Vision**
Using Google's Gemini AI, we analyze CCTV feeds to detect:
- Garbage piles & overflowing bins
- Suspicious activities
- Traffic violations
- Infrastructure damage

### 📱 **Real-Time Citizen Integration**
Citizens can report issues through the app. Our NLP engine understands the urgency and prioritizes accordingly.

### ⚡ **Lightning-Fast Decisions**
Traditional systems take hours. AUCIS makes decisions in **under 5 seconds**.

### 📊 **Beautiful Dashboard**
Administrators get a stunning, real-time view of everything happening in the city.

### 🎯 **Smart Priority Scoring**
Not all problems are equal. AUCIS uses a scoring engine to ensure the most critical issues get addressed first.

---

## 🏗️ Project Structure

```
AUCIS/
├── 🖥️ frontend/                 # Next.js 14 Application
│   ├── app/
│   │   ├── (admin)/            # Admin Portal
│   │   │   ├── dashboard/      # Mission Control Center
│   │   │   ├── cctv-surveillance/  # Live Camera Feeds
│   │   │   ├── incident-intel/ # AI-Analyzed Incidents
│   │   │   ├── configuration/  # System Settings
│   │   │   └── system-health/  # Performance Metrics
│   │   └── (field)/            # Field Team Portal
│   │       └── dispatch/       # Team Assignments
│   └── components/             # Reusable UI Components
│
├── ⚡ backend/                  # FastAPI Python Backend
│   ├── main.py                 # API Entry Point
│   └── app/
│       ├── core/
│       │   ├── scheduler.py    # Autonomous Loop Controller
│       │   └── agent_memory.py # System State Store
│       └── services/
│           ├── ingestion.py    # SENSE: Data Collection
│           ├── intelligence.py # DECIDE: AI Analysis
│           ├── action.py       # ACT: Team Dispatch
│           └── learning.py     # LEARN: Improvement Loop
│
└── 📚 docs/                    # Documentation & Assets
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have these installed:
- **Node.js** 18+ 
- **Python** 3.10+
- **npm** or **yarn**

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/akshitag001/AUCIS.git
cd AUCIS
```

### 2️⃣ Set Up the Backend

```bash
cd backend

# Create a virtual environment (recommended)
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Set up your Gemini API key
echo "GEMINI_API_KEY=your_api_key_here" > .env

# Start the server
uvicorn main:app --reload --port 8000
```

The backend will start at `http://localhost:8000`

### 3️⃣ Set Up the Frontend

```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will start at `http://localhost:3000`

### 4️⃣ Open Your Browser

Navigate to `http://localhost:3000/dashboard` and watch the magic happen! ✨

---

## 🎮 Exploring the Dashboard

Once you're in, here's what you'll find:

| Section | What It Shows |
|---------|--------------|
| **Mission Control** | Real-time stats, live map, active incidents |
| **CCTV Surveillance** | Live camera feeds with AI analysis |
| **Incident Intel** | AI-powered investigation of past incidents |
| **Field Dispatch** | Team assignments and tracking |
| **System Health** | Performance metrics and logs |
| **Configuration** | System settings and preferences |

---

## 🔧 API Endpoints

The backend exposes these endpoints:

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | GET | System status check |
| `/health` | GET | Health check |
| `/metrics` | GET | Real-time system metrics |
| `/agent-logs` | GET | Agent activity logs |
| `/vision/analyze-image` | POST | Analyze an image with Gemini AI |
| `/manual-alert` | POST | Trigger a manual alert |
| `/active-jobs` | GET | Get all active dispatch jobs |

---

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** — React framework with App Router
- **TypeScript** — Type-safe development
- **TailwindCSS** — Utility-first styling
- **Framer Motion** — Smooth animations
- **Lucide Icons** — Beautiful icons

### Backend
- **FastAPI** — Modern Python web framework
- **Python 3.10+** — Async-first language
- **Gemini AI** — Google's vision AI for image analysis
- **Uvicorn** — Lightning-fast ASGI server

### AI/ML
- **Computer Vision** — Object detection in CCTV feeds
- **NLP** — Understanding citizen complaints
- **Priority Scoring** — Smart decision making

---

## 👥 The Team

Built with ❤️ by passionate developers for the **Google Developer Groups Hackathon**.

---

## 🤝 Contributing

We'd love your help making AUCIS even better!

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Google Developer Groups** — For the amazing hackathon opportunity
- **Google Gemini AI** — For powerful vision capabilities
- **The Open Source Community** — For incredible tools and frameworks

---

<div align="center">

### 🌆 Making Cities Smarter, One Decision at a Time

**[Live Demo](#)** • **[Report Bug](https://github.com/akshitag001/AUCIS/issues)** • **[Request Feature](https://github.com/akshitag001/AUCIS/issues)**

---

⭐ **If you found this project useful, please give it a star!** ⭐

</div>
