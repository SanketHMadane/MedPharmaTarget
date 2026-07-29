# 🏥 PharmaTarget Command Center: Intelligent Sales Optimizer

> **A Next-Generation Full-Stack MERN + Groq AI Platform for Pharmaceutical Sales Force Automation, Prescriber Intelligence, and Field Route Optimization.**

---

## 🌟 Executive Overview

Pharmaceutical sales representatives handle extensive CMS Medicare Part D prescription datasets containing thousands of physicians. Prior to **PharmaTarget Command Center**, sales teams lacked analytical clarity on which doctors to prioritize each day to maximize therapeutic conversion and drug revenue.

**PharmaTarget Command Center** solves this core challenge by transforming raw CMS Medicare Part D prescriber data into actionable, prioritized sales intelligence. Using a **weighted 0–100 Lead Scoring Algorithm** and real-time **Groq Llama 3 AI Battlecards**, sales reps can instantly identify high-value prescribers, generate tailored talk tracks, plan field routes, and simulate territory ROI.

---

## 🎨 UI & Aesthetic Design System

- **Eye-Care Cream Pastel Canvas (`#E8F5BD`)**: Engineered with zero harsh screen glare for maximum visual comfort during long field usage.
- **Elevated Cream Surface Cards (`#F4FCD9`)**: Clean, border-stroked (`#CBDD8B`) containers with subtle floating drop shadows.
- **High-Contrast Forest Charcoal Typography (`#1A2E05`)**: Crisp WCAG AAA compliant text legibility.
- **Vibrant Chart Data Visualization**: High-contrast Sapphire Blue (`#2563EB`) and Coral Rose (`#F43F5E`) Recharts analytics.

---

## ✨ Core Features & Key Innovations

### 1. 📊 Target Lead Prioritization Algorithm (0–100 Weighted Score)
Automated lead scoring dynamically ranks physicians across territory:
$$\text{Lead Score} = (\text{Normalized Rx Volume} \times 0.4) + (\text{Normalized Drug Spend} \times 0.6)$$

### 2. 🏷️ Dynamic Lead Priority Tiers
- **Tier 1 (High Priority > 80)**: High-margin prescribers with high drug spend ($750k+).
- **Tier 2 (Growth Target 50–80)**: High-volume prescribers with growth expansion potential.
- **Tier 3 (Maintenance < 50)**: Standard maintenance prescribers.

### 3. ⚡ Multi-Model Groq AI Sales Battlecard Generator
Generates a structured 3-part field sales battlecard for any doctor using real-time Groq LLM inference:
- **Opportunity Analysis**: Cost-per-prescription ratio analysis ($/Rx).
- **Customized Talk Tracks**: 3 tailored pitch points matching specialty prescribing metrics.
- **Objections & Data-Driven Rebuttals**: 2 predicted physician objections with clinical rebuttals.

**Supported Groq LLM Engines:**
- `Llama 3.3 (70B Versatile)`: Deep Consultative Analysis
- `Mixtral 8x7B`: High-Throughput Rapid Pitching
- `Llama 3.1 (8B Instant)`: Instant Executive Summary

### 4. 🗺️ Territory Sales Route & Day-Planner Queue
- Add physicians to tomorrow's field visit queue with 1-click `+ Route`.
- Track combined route spend ($), estimated travel duration (hrs), and driving distance (miles).

### 5. 📈 Territory ROI Simulator & Conversion Predictor
- Interactive scenario slider (1% to 50% conversion rate).
- Predicts projected annual revenue lift ($), additional claims won, and specialty revenue expansion.

### 6. 📄 1-Click Executive Battlecard PDF & Print Dossier
- Export physical 1-page executive battlecards formatted for in-clinic consultant visits.

---

## 🛠️ Technology Stack

| Layer | Technology / Library |
| :--- | :--- |
| **Frontend Framework** | React 18, Vite |
| **Styling & Icons** | Tailwind CSS, Lucide Icons |
| **Data Visualization** | Recharts (Stacked Bar & Scatter Plot Matrix) |
| **Backend Runtime** | Node.js, Express.js |
| **Database** | MongoDB & Mongoose (with 150-record dataset generator fallback) |
| **AI LLM Inference** | Groq Cloud SDK (`llama-3.3-70b-versatile`, `mixtral-8x7b-32768`, `llama-3.1-8b-instant`) |

---

## 📐 System Architecture

```mermaid
flowchart TD
    User([Sales Representative]) -->|Accesses Web Interface| ReactClient[Vite + React 18 Client]
    ReactClient -->|REST API Requests| ExpressServer[Express.js Node Backend]
    
    subgraph Data & AI Layer
        ExpressServer -->|Queries / Caches| MongoDb[(MongoDB Database / In-Memory Store)]
        ExpressServer -->|Computes| LeadAlgo[Lead Prioritization Algorithm]
        ExpressServer -->|Real-Time Inference| GroqAI[Groq Cloud AI SDK]
    end

    GroqAI -->|Returns Battlecard| ExpressServer
    LeadAlgo -->|Returns Enriched Scores| ExpressServer
    ExpressServer -->|JSON Data Payload| ReactClient
```

---

## 🔌 API Reference

### Analytics & Intelligence
- `GET /api/analytics` - Returns summary KPIs, territory breakdown, specialty data, and enriched lead list.
- `GET /api/doctors` - Filterable prescriber directory with state, specialty, and lead tier filters.
- `POST /api/seed` - Populates database with 150 multi-specialty CMS prescriber records.

### AI & Strategy Simulation
- `GET /api/battlecard/:npi?model=...` - Generates custom 3-part AI Battlecard via Groq SDK.
- `POST /api/territory/simulate-roi` - Calculates conversion ROI and revenue lift projections.

---

## 🚀 Local Development Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/the-amanshaikh/pharmatarget.git
   cd pharmatarget
   ```

2. **Install dependencies:**
   ```bash
   npm run install-all
   ```

3. **Configure Environment Variables:**
   Create `.env` in the root directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/pharmatarget
   GROQ_API_KEY=your_groq_api_key_here
   ```

4. **Start Development Servers:**
   ```bash
   npm run dev
   ```
   - **Frontend Client**: `http://localhost:3000`
   - **Backend API**: `http://localhost:5000`

---

## 🌐 Cloud Deployment Guide (Render + MongoDB Atlas)

1. **Host Database on MongoDB Atlas**:
   - Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
   - Set Network Access to `0.0.0.0/0` (Allow from anywhere).
2. **Deploy on Render.com**:
   - Create a Web Service linked to your GitHub repo.
   - Build Command: `npm run build`
   - Start Command: `npm start`
   - Set `MONGODB_URI`, `GROQ_API_KEY`, and `NODE_ENV=production`.

---

## 📝 License

This project is open-source and available under the [ISC License](LICENSE).
