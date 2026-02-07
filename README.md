# ✨ LuxeAura: Premium Aesthetic Clinic Platform

**LuxeAura** is a state-of-the-art, full-stack platform designed for high-end aesthetic clinics. It combines a premium "Gold & Dark" design system with robust backend architecture and AI integration.

![LuxeAura Banner](https://via.placeholder.com/800x200?text=LuxeAura+Premium+Platform)

---

## � Project Overview

This project simulates a real-world enterprise system with three core components:

| Component           | Technology                  | Description                                                         |
| :------------------ | :-------------------------- | :------------------------------------------------------------------ |
| **📱 Mobile App**   | **Flutter** (Dart)          | Customer-facing app for booking, shopping, and AI chat.             |
| **🖥️ Admin Portal** | **Next.js 14** (TypeScript) | Web dashboard for staff to manage appointments, CRM, and inventory. |
| **⚙️ Backend API**  | **Go (Fiber)**              | High-performance API handling business logic, Auth, and PostgreSQL. |
| **🤖 AI Agent**     | **LangChain + RAG**         | Smart assistant for answering customer queries.                     |

---

## 📂 Project Structure

The project is organized into standalone specialized applications:

```text
/
├── apps/
│   ├── admin-portal/       # Next.js Web Application (refactored to src/ layout)
│   ├── mobile-app/         # Flutter Mobile Application
│   └── backend-api/        # Go Fiber API
│
├── infrastructure/
│   └── database/           # SQL initialization & schema migrations
│
├── docker-compose.yml      # Root orchestration for all services
└── README.md
```

---

## ✨ Key Features

### � Customer Mobile App (Flutter)

- **Premium UI**: "Luxe" Gold/Dark theme using `LuxeTheme` and custom widgets.
- **Booking System**: Interactive calendar, time slot selection, and service filtering.
- **Shop**: Product grid with "Add to Bag" functionality.
- **AI Chat (Aura)**: Real-time chat assistant with distinct **AI Logo**.
- **Profile**: Digital membership card (Gold Tier) and user settings.

### 🖥️ Admin Web Portal (Next.js)

- **Dashboard**: Comprehensive view of appointments, patients, and revenue.
- **Inventory**: Real-time stock tracking.
- **AI Widget**: Floating chat assistant integrated for staff support.
- **CRM**: Patient management and history.

### ⚙️ Backend & AI

- **Authentication**: JWT-based secure login.
- **Database**: PostgreSQL with advanced schema (Triggers, Functions).
- **RAG AI**: Retrieval-Augmented Generation for context-aware answers.

---

## �️ Setup & Run

## 🚀 Quick Start (Recommended)

1. **Install Docker**: Ensure you have Docker and Docker Compose installed.
2. **Run System**:
   ```bash
   docker-compose up --build
   ```
3. **Access**:
   - Web Portal: http://localhost:3000
   - Backend Docs: http://localhost:8080/docs/index.html

## 🛠️ Setup & Run (Manual)

### 1. Prerequisites

- [Flutter SDK](https://flutter.dev/docs/get-started/install)
- [Go 1.21+](https://go.dev/dl/)
- [Node.js 18+](https://nodejs.org/)
- [Docker](https://www.docker.com/) (for PostgreSQL/Redis)

### 2. Start Backend (Go)

```bash
cd apps/backend-api
go mod tidy
go run ./cmd/server/main.go
# Server runs on port 8080
```

### 3. Start Admin Portal (Web)

```bash
cd apps/admin-portal
npm install
npm run dev
# Open http://localhost:3000
```

### 4. Start Mobile App (Flutter)

```bash
cd apps/mobile-app
flutter pub get
flutter run
# Launches on connected device or emulator
```

---

## 🎨 Branding

- **Logo**: `logo_ai.jpg` (Aura Agent)
- **Colors**: Gold (`#D4AF37`), Dark Charcoal (`#1A1A1A`), Cream (`#F5F5F1`)
- **Typography**: Playfair Display (Headings), Lato (Body)

---

2026 © LuxeAura Clinic System. All Rights Reserved.
