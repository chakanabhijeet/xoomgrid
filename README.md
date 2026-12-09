<div align="center">
  <a href="https://xoomgrid.com/">
    <img src="public/images/logo/xoomgrid.webp" alt="XoomGrid Logo" width="220" />
  </a>

  <h1>XoomGrid — Official Website &amp; AI Assistant</h1>
  <p>
    <strong>Connecting dots, creating values — digital &amp; industrial technology solutions</strong><br />
    Industrial IoT • Custom Software • Full-Stack Web &amp; Mobile Apps • UI/UX Design
  </p>

  <p>
    <a href="https://xoomgrid.com/">
      <img src="https://img.shields.io/badge/Live%20Site-xoomgrid.com-dc2626?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Official Website" />
    </a>
    <img src="https://img.shields.io/badge/Next.js-16.5-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16.5" />
    <img src="https://img.shields.io/badge/React-19.3-61dafb?style=for-the-badge&logo=react&logoColor=black" alt="React 19.3" />
    <img src="https://img.shields.io/badge/Tailwind%20CSS-4.3-06b6d4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
    <img src="https://img.shields.io/badge/Gemini%20AI-Streaming%20Chat-8b5cf6?style=for-the-badge&logo=googlegemini&logoColor=white" alt="Gemini AI" />
    <img src="https://img.shields.io/badge/Resend-Transactional%20Email-10b981?style=for-the-badge" alt="Resend Email" />
  </p>

  <p>
    <a href="https://xoomgrid.com/">🌐 Visit Official Website</a> •
    <a href="#-getting-started">🚀 Quick Start</a> •
    <a href="#-api-endpoints">🔌 API Docs</a> •
    <a href="#-customization-guide">🛠️ Customize</a> •
    <a href="#-contact--office">📍 Contact</a>
  </p>
</div>

---

## 📑 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Architecture](#-architecture)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [API Endpoints](#-api-endpoints)
- [Customization Guide](#-customization-guide)
- [Deployment](#-deployment)
- [Contact & Office](#-contact--office)

---

## 🌟 Overview

This repository powers the official website of **XoomGrid** ([xoomgrid.com](https://xoomgrid.com/)), a Pune-based technology studio specializing in **Industrial IoT**, **Custom Software**, **Full-Stack Web & Mobile Applications**, and **UI/UX Design**.

Built with **Next.js 16 App Router (Turbopack)** and **Tailwind CSS v4**, the site combines responsive marketing pages with a **streaming Gemini AI assistant** grounded in company knowledge and a **validated enquiry pipeline** backed by **Resend**.

---

## ✨ Key Features

- **4 Multi-Section Pages**:
  - **Home (`/`)**: Hero showcase, stats banner, alternating featured services, handwritten *"We are ready to serve"* sector grid (`Caveat` script font), Why Us, FAQ accordion, and CTA.
  - **About (`/about`)**: Studio story, mission & vision cards, core values, 4-step process, and interactive tech stack explorer.
  - **Services (`/services`)**: Category-filterable service explorer across 12 services, animated 4-stage IoT pipeline (*Sensors → Edge Gateway → Cloud → Dashboards*), and 3 engagement models.
  - **Contact (`/contact`)**: Direct email/phone/WhatsApp cards, office address, next-steps timeline, and a validated enquiry form supporting `?service=` URL presets.
- **Interactive Waving Robot AI Chat (`ChatWidget`)**:
  - Custom animated SVG waving-robot launcher button (`robotWave`, `robotBob`, `robotBlink`).
  - Streams live replies from Google Gemini via `POST /api/chat`.
  - Safe custom Markdown renderer (`**bold**`, `- ` lists, and sanitized internal/`wa.me`/`mailto:`/`tel:` links).
  - Persists conversation history in `sessionStorage` (`xoomgrid-chat-v1`) and suggests quick-start prompts.
- **Strict Shared Form & API Validation**:
  - Shared rules in `lib/contactValidation.js` enforce client (`onBlur`, live error clearing, `onSubmit`) and server validation identically.
  - Includes 10–15 digit phone validation, email/name/message quality checks, `website` honeypot bot trap, and production IP rate limiting.
- **Responsive Mobile-First UI**:
  - Sticky scroll-shrinking navbar, `16px` mobile form inputs (preventing iOS auto-zoom), `dvh`-aware chat drawer, and responsive grids across every section.

---

## 🏗️ Architecture

```mermaid
flowchart LR
  User["Visitor Browser"] --> Pages["App Router Pages\n(/, /about, /services, /contact)"]
  User --> ChatUI["ChatWidget\n(Waving Robot + Stream Reader)"]
  Pages --> Data["lib/data.js\n(Single Source of Truth)"]
  Pages --> Form["ContactForm\n(lib/contactValidation.js)"]

  ChatUI -->|"POST /api/chat"| ChatAPI["Gemini Streaming API\n(@google/genai)"]
  ChatAPI --> Knowledge["lib/chatbotKnowledge.js"]
  Knowledge --> Data

  Form -->|"POST /api/contact"| ContactAPI["Contact API\n(Validation + Honeypot + Rate Limit)"]
  ContactAPI --> Validation["lib/contactValidation.js"]
  ContactAPI --> EmailTpl["lib/emailTemplate.js"]
  EmailTpl --> Resend["Resend Email Delivery"]
```

---

## 🧰 Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | Next.js `16.5.1` (Turbopack, `cacheComponents`, `partialPrefetching`) | Routing, SSR/caching, API routes |
| **UI Library** | React `19.3.1` | Component rendering & interactive state |
| **Styling** | Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`) | Responsive design & keyframe animations |
| **Typography** | `next/font/google` (`Caveat`) + System UI stack | Handwritten section accent & crisp body text |
| **AI Assistant** | `@google/genai` (`^3.8.0`) | Streaming responses with automatic model fallback |
| **Email** | `resend` (`^6.43.0`) | HTML + plain-text enquiry notifications |
| **Linting** | ESLint `^10` + `eslint-config-next` `16.5.1` | Code quality & Next.js Core Web Vitals checks |

---

## 📂 Project Structure

<details>
<summary><strong>Click to expand full repository tree</strong></summary>

```text
xoomgrid/
├── app/
│   ├── about/page.js                 # About page
│   ├── api/
│   │   ├── chat/route.js             # Gemini streaming chat & dev test endpoint
│   │   └── contact/route.js          # Contact submission & dev email test endpoint
│   ├── contact/page.js               # Contact page (Suspense-wrapped form)
│   ├── services/page.js              # Services page
│   ├── favicon.ico                   # Website tab icon
│   ├── globals.css                   # Theme variables & custom animations
│   ├── layout.js                     # Root layout (Navbar, Footer, ChatWidget)
│   └── page.js                       # Home page
├── components/
│   ├── chat/
│   │   └── ChatWidget.js             # Floating waving-robot AI chat drawer
│   ├── layout/
│   │   ├── Footer.js                 # Cached copyright year + site links
│   │   └── Navbar.js                 # Sticky scroll-responsive navigation
│   ├── sections/
│   │   ├── about/                    # AboutHero, Story, Values
│   │   ├── contact/                  # ContactHero, ContactInfo, ContactForm
│   │   ├── services/                 # ServicesHero, ServiceExplorer, IoTPipeline, Engagement
│   │   ├── CTA.js                    # Call-to-action banner
│   │   ├── FAQ.js                    # Expandable FAQ accordion
│   │   ├── FeaturedServices.js       # Home page alternating service showcases
│   │   ├── Hero.js                   # Home hero section
│   │   ├── Industries.js             # Industries grid (supports handwritten home mode)
│   │   ├── Process.js                # 4-step workflow
│   │   ├── Stats.js                  # Highlight metrics bar
│   │   ├── TechStack.js              # Filterable, searchable, sortable toolbox
│   │   └── WhyUs.js                  # Value proposition section
│   └── ui/
│       ├── Button.js                 # Reusable primary / outline / light button
│       ├── SectionTitle.js           # Centered section header
│       └── ServiceCard.js            # Reusable service card
├── lib/
│   ├── chatbotKnowledge.js           # Grounded system prompt builder for AI assistant
│   ├── contactValidation.js          # Shared client & server validation rules
│   ├── data.js                       # Centralized company, service, tech & FAQ data
│   └── emailTemplate.js              # Responsive HTML & plain-text enquiry emails
├── public/images/                    # Optimized .webp logo & page visuals
├── next.config.mjs                   # Turbopack CSS, cacheComponents & dev origins
└── package.json                      # Dependencies & npm scripts
```

</details>

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** `18.18+` (recommended `20+`)
- **npm** (or compatible package manager)
- A **Google Gemini API key** (for the AI chat assistant)
- A **Resend API key** (for contact form email notifications)

### Installation & Local Run

```bash
# 1. Clone the repository and enter the app directory
git clone <your-repo-url>
cd InfoMiles/xoomgrid

# 2. Install dependencies
npm install

# 3. Configure environment variables (see section below)
# Create .env.local in xoomgrid/

# 4. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts Next.js development server with Turbopack |
| `npm run build` | Creates an optimized production build |
| `npm run start` | Runs the compiled production server |
| `npm run lint` | Runs ESLint across the project |

---

## 🔐 Environment Variables

Create a `.env.local` file inside `xoomgrid/` with the following keys (restart the dev server after editing):

```env
# Google Gemini AI (used by /api/chat)
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-2.5-flash

# Resend Email (used by /api/contact)
RESEND_API_KEY=your_resend_api_key
CONTACT_TO_EMAIL=your_receiving_email@example.com
```

<details>
<summary><strong>Notes on API keys &amp; fallback behavior</strong></summary>

- **`GEMINI_MODEL`**: Optional. `/api/chat` tries `GEMINI_MODEL`, then `gemini-flash-latest`, then `gemini-2.5-flash` in order until one succeeds.
- **`CONTACT_TO_EMAIL`**: While using Resend's default test sender (`onboarding@resend.dev` in `app/api/contact/route.js`), Resend only delivers to the email address registered on your Resend account. Verify your custom domain (e.g. `xoomgrid.com`) in Resend and update `FROM` in `app/api/contact/route.js` before going live for any recipient.

</details>

---

## 🔌 API Endpoints

### 1. AI Chat Assistant — `/api/chat`

- **`POST /api/chat`**: Streams plain-text AI responses using `@google/genai` and `buildSystemPrompt()`.
  - Limits history to the last `12` messages (`1000` chars max per message).
  - Rate limit (production): `20` requests / `10 minutes` / IP.
- **`GET /api/chat`** *(Development only — returns `404` in production)*: Tests `GEMINI_API_KEY` and reports which model responds.

<details>
<summary><strong>Example Chat Request Payload</strong></summary>

```json
{
  "messages": [
    { "role": "user", "content": "How does an IoT project work with XoomGrid?" }
  ]
}
```

</details>

### 2. Contact Enquiry — `/api/contact`

- **`POST /api/contact`**: Validates fields via `validateContactForm`, ignores honeypot spam (`body.website`), and sends HTML + plain-text emails via Resend.
  - Rate limit (production): `5` requests / `10 minutes` / IP.
- **`GET /api/contact`** *(Development only — returns `404` in production)*: Sends a sample enquiry email to `CONTACT_TO_EMAIL` for quick verification.

<details>
<summary><strong>Validation Rules &amp; Example Payload</strong></summary>

| Field | Rule |
| :--- | :--- |
| `name` | Required, `2–100` chars, letters/spaces/`.`/`'`/`-` |
| `email` | Required, valid email format (`max 150` chars, no `..`) |
| `phone` | Required, `10–15` digits, valid phone characters only, no repeated single-digit spam |
| `company` | Optional; if entered, `2–120` chars with ≥ 2 alphanumeric chars |
| `services` | Optional array; items must belong to `contactData.services` |
| `budget` / `timeline` | Optional; if selected, must match `contactData.budgets` / `contactData.timelines` |
| `message` | Required, `10–1500` chars, meaningful text |

```json
{
  "name": "Aarav Kulkarni",
  "email": "aarav@example.com",
  "phone": "+91 98765 43210",
  "company": "Kulkarni Precision Works",
  "services": ["Industrial IoT", "Custom Software"],
  "budget": "₹1L – ₹5L",
  "timeline": "Within 1 month",
  "message": "We want to monitor CNC machine uptime and energy usage across 12 machines."
}
```

</details>

---

## 🛠️ Customization Guide

<details>
<summary><strong>Checklist: Where to edit site content, branding, and prompts</strong></summary>

1. **Company Info, Services, Tech Stack, FAQs**: Edit [`lib/data.js`](lib/data.js) — updates the UI pages, footer, contact dropdowns, and chatbot knowledge automatically.
2. **AI Assistant Rules & Tone**: Edit [`lib/chatbotKnowledge.js`](lib/chatbotKnowledge.js).
3. **Form Validation Rules**: Edit [`lib/contactValidation.js`](lib/contactValidation.js) (shared by client form & API).
4. **Enquiry Email Design**: Edit [`lib/emailTemplate.js`](lib/emailTemplate.js).
5. **Brand Color & Animations**: Edit `--brand` and keyframes in [`app/globals.css`](app/globals.css).
6. **Logo & Tab Favicon**: Replace [`public/images/logo/xoomgrid.webp`](public/images/logo/xoomgrid.webp) (navbar/footer) and [`app/favicon.ico`](app/favicon.ico) (browser tab icon).

</details>

---

## ☁️ Deployment

The project is ready for deployment on **Vercel** or any Node.js host supporting Next.js 16:

1. Add all 4 environment variables (`GEMINI_API_KEY`, `GEMINI_MODEL`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`) in your hosting dashboard.
2. Verify your sending domain (`xoomgrid.com`) in Resend and update `FROM` in [`app/api/contact/route.js`](app/api/contact/route.js).
3. Build and start:
   ```bash
   npm run build
   npm run start
   ```

---

## 📍 Contact & Office

- **Official Website**: [https://xoomgrid.com/](https://xoomgrid.com/)
- **Email**: [info@xoomgrid.com](mailto:info@xoomgrid.com)
- **Phone / WhatsApp**: [+91 9764007155](tel:+919764007155)
- **Address**: N591, Mayur Nagari Phase 2, Near Katepuram Chowk, Pimple Gurav, Pune, Maharashtra 411061
- **Working Hours**: Mon – Sat, 10:00 AM – 7:00 PM IST

---

<div align="center">
  Built for <a href="https://xoomgrid.com/"><strong>XoomGrid</strong></a> • Pune, India
</div>
