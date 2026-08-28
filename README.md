<div align="center">

# 🍽️ Savoria Restaurant

**A full-stack restaurant management platform built with Next.js 15, Prisma, and PostgreSQL**

[![Next.js](https://img.shields.io/badge/Next.js-15.1.3-black?logo=next.js)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript)](https://www.typescriptlang.org)
[![Prisma](https://img.shields.io/badge/Prisma-6.2-2D3748?logo=prisma)](https://www.prisma.io)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?logo=tailwindcss)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

[Live Demo](https://savoria-restaurant.vercel.app) · [Report Bug](https://github.com/sadiqkhan-eng/Savoria-restaurant/issues) · [Request Feature](https://github.com/sadiqkhan-eng/Savoria-restaurant/issues)

</div>

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Database Setup](#-database-setup)
- [Project Structure](#-project-structure)
- [Scripts](#-scripts)
- [Screenshots](#-screenshots)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

### 🍕 Public-Facing
- **Homepage** — Hero section, featured dishes, gallery, testimonials, newsletter signup
- **Menu Browsing** — Search, filter by category, add to cart with quantity controls
- **Shopping Cart** — Persistent cart with Zustand (localStorage), quantity management
- **Reservation System** — Online table booking with date/time/guests/notes
- **Contact Form** — Validated form with server-side submission

### 👤 User Dashboard
- Profile management (name, email, phone, address)
- Order history with status tracking
- Reservation history with cancellation
- Dark/light theme toggle

### 🔐 Admin Panel
- Dashboard with revenue, order, and reservation stats
- Full menu CRUD (items + categories)
- Order status management (Pending → Confirmed → Preparing → Ready → Delivered)
- Reservation status management (Pending → Confirmed → Completed → Cancelled)

### 🔒 Authentication & Authorization
- Credentials login (email + password)
- Google OAuth sign-in
- Role-based access control (USER / ADMIN)
- Protected routes with middleware

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 15 (App Router) |
| **Language** | TypeScript |
| **UI** | React 19, shadcn/ui, Tailwind CSS |
| **State** | Zustand (cart), React Hook Form (forms) |
| **Validation** | Zod |
| **Database** | PostgreSQL (Neon Serverless) |
| **ORM** | Prisma 6 |
| **Auth** | NextAuth v5 (beta) |
| **Icons** | Lucide React |
| **Toasts** | Sonner |
| **Animations** | Tailwind CSS + custom scroll-reveal |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** or **yarn** or **pnpm**
- **Neon PostgreSQL** account (free tier works)

### Installation

```bash
# Clone the repository
git clone https://github.com/sadiqkhan-eng/Savoria-restaurant.git
cd Savoria-restaurant

# Install dependencies
npm install
```

### Environment Variables

```bash
cp .env.example .env
```

Fill in the values (see [Environment Variables](#environment-variables) below).

### Database Setup

```bash
# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push

# Seed with sample data (24 menu items, 6 categories, 2 users)
npm run db:seed
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔑 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | ✅ | Neon PostgreSQL **pooler** connection string |
| `DIRECT_URL` | ✅ | Neon PostgreSQL **direct** connection string (for migrations) |
| `AUTH_SECRET` | ✅ | Generate with `openssl rand -base64 32` |
| `AUTH_URL` | ✅ | `http://localhost:3000` (dev) or your production URL |
| `GOOGLE_CLIENT_ID` | ❌ | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | ❌ | Google OAuth client secret |
| `NEXT_PUBLIC_APP_URL` | ✅ | `http://localhost:3000` or production URL |
| `NEXT_PUBLIC_APP_NAME` | ✅ | `Savoria Restaurant` |

---

## 🗄️ Database Setup

### Neon PostgreSQL

1. Create a free account at [neon.tech](https://neon.tech)
2. Create a new project
3. Copy the pooler connection string → `DATABASE_URL`
4. Copy the direct connection string → `DIRECT_URL`

### Schema

The database includes 12 models:

```
User, Account, Session, VerificationToken,
Category, MenuItem, Reservation, Order, OrderItem,
ContactMessage, SiteSettings
```

Push the schema with:

```bash
npm run db:push
```

View and edit data with Prisma Studio:

```bash
npm run db:studio
```

---

## 📁 Project Structure

```
├── app/
│   ├── (auth)/              # Login, Register (no header/footer)
│   ├── (public)/            # Homepage, Menu, About, Contact, Cart
│   ├── dashboard/           # User dashboard
│   ├── admin/               # Admin panel
│   └── api/auth/            # NextAuth API route
├── actions/                 # Server Actions (auth, menu, orders, etc.)
├── components/
│   ├── layout/              # Header, Footer
│   ├── providers/           # Theme, Session providers
│   ├── ui/                  # shadcn/ui components (15+)
│   ├── scroll-reveal.tsx    # Scroll-triggered animations
│   ├── count-up.tsx         # Animated stat counters
│   └── newsletter.tsx       # Newsletter signup form
├── lib/
│   ├── auth.ts              # NextAuth configuration
│   ├── db.ts                # Prisma client singleton
│   ├── store/               # Zustand cart store
│   ├── validations.ts       # Zod schemas
│   └── utils.ts             # Utility functions
├── prisma/
│   ├── schema.prisma        # Database schema
│   └── seed.ts              # Seed script
└── public/                  # Static assets
```

---

## 📜 Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run db:generate` | Generate Prisma client |
| `npm run db:push` | Push schema to database |
| `npm run db:migrate` | Run Prisma migrations |
| `npm run db:studio` | Open Prisma Studio |
| `npm run db:seed` | Seed database with sample data |

---

## 👥 Default Users (After Seeding)

| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@savoria.com | admin123 |
| **User** | user@example.com | user123 |

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

**Built with ❤️ by [Sadiq Khan](https://github.com/sadiqkhan-eng)**

</div>
