# Large-Scale Enterprise E-Commerce Application

A modular, enterprise-grade, high-concurrency multi-tenant E-Commerce platform engineered with **TypeScript**, **Node.js (Express & Prisma ORM)**, **Next.js 14 (App Router & Tailwind CSS)**, and a **Python AI/ML Intelligence Microservice (FastAPI & PyTorch/Scikit-Learn)**.

---

## Overview

This repository contains an end-to-end full-stack e-commerce ecosystem designed for scale, high availability, and multi-tenant marketplace operations. It features a modern customer storefront, dedicated vendor management portal, comprehensive executive admin dashboard, resilient backend microservices with CQRS patterns, and AI-powered recommendation & fraud detection systems.

---

## System Architecture

`
                                  +---------------------------------+
                                  |     Next.js 14 Web Frontend     |
                                  | (Storefront / Customer / Admin  |
                                  |  / Seller Vendor Portals)       |
                                  +---------------------------------+
                                                  |
                                                  | HTTPS / REST / WebSockets
                                                  v
                                  +---------------------------------+
                                  |      API Gateway & Backend      |
                                  |     (Express + TypeScript)      |
                                  +---------------------------------+
                                          |                 |
                     +--------------------+                 +--------------------+
                     |                                                           |
        +-------------------------+ +-------------------------+             +-------------------------+
        | PostgreSQL (Primary DB) | | Redis Distributed       |             | Python AI Engine        |
        | Prisma Relational Data  | | Caching & Pub/Sub       |             | (FastAPI & ML)          |
        +-------------------------+ +-------------------------+             +-------------------------+
`

---

## Dependencies

The project is organized into decoupled microservices and application modules:

| Subsystem | Primary Technologies & Libraries | Configuration Manifest |
| :--- | :--- | :--- |
| **Backend API** | Node.js, Express, TypeScript, Prisma ORM, Redis, Winston, Stripe, Joi, JWT, Bcrypt | ackend/package.json |
| **Frontend Web App** | Next.js 14, React 18, Tailwind CSS, Redux Toolkit, Axios, Lucide Icons | rontend/package.json |
| **AI Intelligence Service** | Python 3.10+, FastAPI, Uvicorn, Pydantic, NumPy, Scikit-Learn, Pytest | services/ai_analytics/requirements.txt |
| **Root Workspace** | Concurrently, Docker Compose, Prettier, ESLint | package.json, package-lock.json |

---

## Installation

### 1. Prerequisites
Ensure you have the following installed on your development machine:
- **Node.js**: 20.x or later
- **npm**: 10.x or later
- **Python**: 3.10 or 3.11
- **Docker & Docker Compose** (Optional, for containerized execution)
- **PostgreSQL**: 15 or later
- **Redis**: 7.x or later

### 2. Clone the Repository
`ash
git clone https://github.com/GaddamVasavi/Large-Scale-E-Commerce-Application.git
cd Large-Scale-E-Commerce-Application
`

### 3. Environment Configuration
Create the environment configuration files from the templates:
`ash
cp env.example .env
cp frontend/env.local.example frontend/.env.local
`

### 4. Install Dependencies
`ash
# Install root orchestration dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install

# Install Python AI microservice dependencies
cd ../services/ai_analytics
python -m venv venv
# On Windows:
venv\Scripts\activate
# On Linux/macOS:
source venv/bin/activate
pip install -r requirements.txt
cd ../..
`

### 5. Database Setup & Migrations
`ash
cd backend
# Generate Prisma ORM client
npm run prisma:generate

# Execute database schema migrations
npm run prisma:migrate

# Seed demo catalog, vendor, and user datasets
npm run prisma:seed
cd ..
`

---

## Build

To compile and produce optimized production bundles:

`ash
# Build Backend TypeScript service to dist/
cd backend
npm run build

# Build Next.js Frontend application bundle
cd ../frontend
npm run build
cd ..
`

---

## Run

### Option 1: Local Development Server

Run all services in development mode:

`ash
# Terminal 1: Backend API Gateway (Port 5000)
cd backend
npm run dev

# Terminal 2: Next.js Frontend Application (Port 3000)
cd frontend
npm run dev

# Terminal 3: Python AI Microservice (Port 8000)
cd services/ai_analytics
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
`

### Option 2: Docker Compose (All-in-One Container Stack)

`ash
docker-compose up --build -d
`

### Service Access URLs
- **Web Storefront & Customer Portal**: [http://localhost:3000](http://localhost:3000)
- **Admin Management Portal**: [http://localhost:3000/dashboard](http://localhost:3000/dashboard)
- **Vendor Seller Dashboard**: [http://localhost:3000/vendor/dashboard](http://localhost:3000/vendor/dashboard)
- **Backend REST API**: [http://localhost:5000/api](http://localhost:5000/api)
- **AI Analytics & Swagger OpenAPI**: [http://localhost:8000/docs](http://localhost:8000/docs)

---

## Usage

### Storefront & Checkout Flow
1. Browse products, filter by categories, brand, price range, ratings, and multi-faceted attributes.
2. Add products and configured variants to cart with real-time inventory checks.
3. Apply coupon codes, promotional discounts, and calculate dynamic tax/shipping rates.
4. Complete multi-step checkout with simulated Stripe / PayPal payment gateways.

### Vendor Portal
1. Register and onboard as a seller/merchant.
2. Manage store catalog, variant pricing, bulk inventory updates, and warehouse locations.
3. Track fulfillment orders, print shipping labels, and initiate RMA refund workflows.
4. Review commission breakdowns and automated payout settlement histories.

### Admin Dashboard
1. Monitor platform KPIs, revenue analytics, customer lifetime value, and order funnels.
2. Manage users, RBAC permissions, vendor approval workflows, and catalog taxonomy.
3. Review audit logs, real-time security alerts, and system health metrics.

---

## Testing

Execute automated unit, integration, and end-to-end test suites:

`ash
# Run Backend Jest test suites
cd backend
npm test

# Run Frontend component and state tests
cd ../frontend
npm test

# Run Python AI service pytest suites
cd ../services/ai_analytics
pytest
cd ../..
`

---

## License

Proprietary Software. All Rights Reserved (c) 2026 Gaddam Vasavi.
Unauthorized copying, modification, distribution, or commercial use is strictly prohibited.
