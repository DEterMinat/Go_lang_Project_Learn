# Luxury Clinic - Tech Stack Documentation

## 🌐 Frontend – Web & Admin

**Scope:** Admin Panel + Web App (Staff / Doctor / Customer)

| Technology               | Usage                                         | Status                         |
| :----------------------- | :-------------------------------------------- | :----------------------------- |
| **Next.js (App Router)** | Framework for SSR, Routing, Layouts           | ✅ Implemented (v16)           |
| **React**                | Core UI Library                               | ✅ Implemented (v19)           |
| **TypeScript**           | Type safety & Shared types                    | ✅ Implemented                 |
| **Tailwind CSS**         | Utility-first CSS Framework                   | ✅ Implemented (v4)            |
| **DaisyUI**              | UI Component Library (Themes, Modal, Buttons) | ✅ Implemented (v5)            |
| **TanStack Query**       | Server State Management (Fetch, Cache, Sync)  | ⚠️ **Planned (Not Installed)** |
| **Zod**                  | Schema Validation (Forms & API)               | ✅ Implemented (in Shared Pkg) |
| **Bun**                  | Package Manager & Monorepo Tooling            | ✅ Implemented                 |

---

## 📱 Mobile – Customer App

**Scope:** iOS / Android App for Customers

| Technology              | Usage                           | Status                           |
| :---------------------- | :------------------------------ | :------------------------------- |
| **Expo (React Native)** | Cross-platform Mobile Framework | ✅ Implemented (SDK 54)          |
| **TypeScript**          | Type safety                     | ✅ Implemented                   |
| **NativeWind**          | Tailwind CSS for Mobile         | ✅ Implemented (v4)              |
| **EAS**                 | Build & Deploy Service          | ⚠️ Configured (Requires Account) |
| **Shared API Client**   | Standardized Fetcher            | ✅ Setup in `packages/shared`    |

---

## 🧠 Backend – API Service

**Scope:** Main System "Brain"

| Technology               | Usage                                  | Status                      |
| :----------------------- | :------------------------------------- | :-------------------------- |
| **Go (Golang)**          | Core Language                          | ✅ Implemented (v1.24)      |
| **Fiber**                | High-performance Web Framework         | ✅ Implemented (v2)         |
| **Modular Architecture** | Clean Arch (Handlers, Services, Repos) | ✅ Implemented              |
| **JWT**                  | Authentication & Tokens                | ✅ Implemented              |
| **RBAC**                 | Role-Based Access Control              | ✅ Implemented (Middleware) |

---

## 🗄️ Database & Cache

| Technology     | Usage                  | Status                         |
| :------------- | :--------------------- | :----------------------------- |
| **PostgreSQL** | Primary Relational DB  | ✅ Driver Installed (GORM)     |
| **Redis**      | Speed Cache / Sessions | ✅ Driver Installed (go-redis) |

---

## 🔐 Security

- [x] **RBAC**: Implemented in Backend Middleware.
- [x] **Input Validation**: Zod schemas in `packages/shared`, Backend Validator.
- [ ] **Rate Limiting**: To be configured in Nginx/Fiber.
- [ ] **Audit Log**: Schema designed, awaiting implementation.

---

## 🚀 DevOps & Infra

- [x] **Docker**: `docker-compose.yml` for services.
- [ ] **Nginx**: Reverse Proxy configuration.
- [ ] **CI/CD**: GitHub Actions workflows.
- [ ] **Vercel/VPS**: Deployment targets.

---

## 📦 Shared Monorepo

**Structure:**

- `apps/admin-web`: Next.js
- `apps/mobile`: Expo
- `apps/backend`: Go Fiber
- `packages/shared`: Common Logic

**Shared Components:**

- **Types**: Interfaces & DTOs
- **Validation**: Zod Schemas
