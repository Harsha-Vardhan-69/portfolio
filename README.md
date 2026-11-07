# Harsha Vardhan Vallabhaneni - Professional QA Portfolio

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)

A high-performance portfolio website for a **Programmer and Software Quality Assurance Engineer**. This project showcases expertise in manual and automated testing through a modern, interactive web experience.

## 🚀 Features

- **Responsive Design**: Fully optimized for mobile, tablet, and desktop.
- **Dynamic Project Showcases**: Interactive modals with detailed architecture and testing insights.
- **Personalization Engine**: Custom visitor tracking (visit count, name) using `localStorage`.
- **Advanced Animations**: Smooth page transitions and component-level motion via Framer Motion.
- **Theme Support**: Seamless Dark/Light mode switching.
- **Secure Contact Form**: Integrated with Formspree, featuring server-side rate limiting and spam protection.
- **SEO Optimized**: Strategic metadata, OpenGraph tags, and canonical URL configuration.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Library**: [React 19](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Forms**: [Formspree](https://formspree.io/)

## 📂 Project Structure

```text
src/
├── app/            # App Router pages and API routes
├── components/     # Reusable UI components and page sections
│   ├── contact/    # Contact-specific components
│   ├── layout/     # Global layout elements (Header, Footer, Background)
│   ├── projects/   # Project grid and detail modal logic
│   ├── resume/     # Resume interaction components
│   ├── forms/      # Specialized form components
│   └── ui/         # Primitive, reusable UI atoms
├── contexts/       # React Context providers (Personalization, Theme)
├── data/           # Centralized portfolio content (Skills, Experience)
├── lib/            # Utility functions and core logic
└── styles/         # Global styles and Tailwind configuration
```

## ⚙️ Environment Variables

To run the contact form correctly, create a `.env.local` file in the root directory:

| Variable | Description | Required |
| -------- | ----------- | -------- |

| `FORMSPREE_FORM_ID` | Your unique Formspree form identifier | Yes |
| `UPSTASH_REDIS_REST_URL` | Upstash Redis REST endpoint for shared contact rate limiting | Yes |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash Redis REST token for shared contact rate limiting | Yes |

## 🏁 Quick Start

### Prerequisites

- Node.js 18.17.0 or later
- npm (installed with Node.js)

### Setup

1. **Clone and Install**

   ```bash
   npm install
   ```
2. **Configure Environment**

   ```bash
   cp .env.local.example .env.local
   # Add your FORMSPREE_FORM_ID to .env.local
   ```
3. **Launch Development Server**

   ```bash
   npm run dev
   ```

   Visit `http://localhost:3000` to see the site in action.

## 📜 Available Scripts

- `npm run dev` - Start a local development server.
- `npm run build` - Create an optimized production build.
- `npm run start` - Run the compiled production server.
- `npm run lint` - Run ESLint to identify code quality issues.
- `npm run clean` - Remove the `.next` build artifacts.

## 🌐 External Links

- **Professional Blog**: Navigation points to [Harsha&#39;s External Blog](https://portfolio.harshavardhanofficial.com).

## 🛡️ Deployment

This project is optimized for deployment on **Vercel**.

**Pre-deployment checklist:**

1. Run `npm run lint` to check for style/error issues.
2. Run `npm run build` to verify the production compilation.
3. Ensure all environment variables are set in your hosting provider's dashboard.

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` (if applicable) for more information.

Developed by **Harsha Vardhan Vallabhaneni**.
