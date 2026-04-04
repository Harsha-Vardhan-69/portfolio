# Technical Documentation: Harsha Portfolio

## 📖 System Overview

The Harsha Portfolio is a high-performance, accessible, and secure web application built using the latest **Next.js 15 (App Router)** and **React 19** primitives. It is designed to demonstrate technical proficiency in both software development and quality assurance.

### Core Stack

- **Framework**: Next.js 15 (Static and Dynamic Rendering)
- **Styling**: Tailwind CSS (Utility-first, design-system driven)
- **State Management**: React Context & Hooks (Personalization layer)
- **Interactions**: Framer Motion (Declarative animations)

---

## 🏗️ Architecture & Core Modules

### 1. Routing Strategy

The application utilizes Next.js App Router for optimized performance:

- **Static Rendering**: `/`, `/about`, `/projects`, and `/resume` are pre-rendered for maximum speed.
- **Dynamic Islands**: Client-side components are used selectively for interactive elements (Contact form, Project filtering, Resume downloads).
- **Layout Transitions**: A root-level `template.tsx` ensures smooth Framer Motion transitions between all pages.

### 2. Personalization Logic

A custom personalization engine tracks visitor interactions:

- **Storage**: Persists data via `localStorage` (logic in `src/lib/personalization.ts`).
- **Context**: Managed via `PersonalizationProvider` to allow reactive UI updates (e.g., "Welcome back, [Name]").
- **Metrics**: Tracks visit counts and timestamps for returning users.

### 3. Contact API Pipeline

The contact form features a robust server-side processing layer:

- **Location**: `src/app/api/contact/route.ts`
- **Security Guards**:
  - **Origin Check**: Verifies requests originate from the application host.
  - **Honeypot**: Silently rejects bots filling hidden form fields.
  - **Rate Limiting**: Custom in-memory implementation (5 requests/hour per IP).
  - **Sanitization**: Rigorous field-level cleaning to prevent injection.
- **Integration**: Securely forwards validated payloads to Formspree.

---

## 🔒 Security Posture

Security is a foundational pillar of this project, configured via `next.config.js`:

| Header | Purpose |
|--------|---------|

| `Content-Security-Policy` | Strict control over script, style, and frame sources. |
| `Strict-Transport-Security` | Enforces HTTPS for a one-year period. |
| `X-Frame-Options` | Prevents clickjacking by restricting framing to `SAMEORIGIN`. |
| `X-Content-Type-Options` | Disables MIME type sniffing. |
| `Referrer-Policy` | Protects user privacy during external navigation. |

> **Note**: Static `.pdf` files are exempted from certain CSP headers using a negative lookahead regex to ensure browser-level PDF plugins function correctly in production.

---

## 🛠️ Development & Operations

### Deployment Requirements

- **Hosting**: Optimized for Vercel.
- **Environment**: `FORMSPREE_FORM_ID` must be configured for the Contact page to function.
- **Validation**:
  - Mandatory: `npm run lint && npm run build`

### Coding Standards

- **TypeScript**: Strict mode enabled; no implicit `any`.
- **Naming**: Kebab-case for file names; PascalCase for React components.
- **Styling**: Adhere to tokens defined in `tailwind.config.js` (primary/secondary/accent).
- **Interactivity**: Use the `ScrollReveal` component for scroll-triggered entrance animations.

---

## ⚠️ Known Limitations & Roadmap

- **Rate Limiting**: Current implementation is process-local. Distributed environments would require a Redis-backed store for absolute accuracy.
- **PDF Previews**: Some browsers may block the iframe preview on mobile devices; the "Download" fallback is provided to ensure accessibility.
- **Blog Content**: Currently redirected to an external domain to maintain a focused QA portfolio scope.
