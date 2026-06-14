<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=700&size=28&duration=3000&pause=1000&color=00D4AA&center=true&vCenter=true&multiline=true&repeat=false&width=500&height=80&lines=%F0%9F%92%B0+Expense+Tracker;Track+Smart.+Save+Smarter." alt="Expense Tracker" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-black?style=for-the-badge&logo=next.js&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" />
  <img src="https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white" />
  <img src="https://img.shields.io/badge/Vercel-000?style=for-the-badge&logo=vercel&logoColor=white" />
</p>

<p align="center">
  <img src="https://img.shields.io/github/stars/NikhilTrivedii/expense-tracker?style=social" />
  <img src="https://img.shields.io/github/forks/NikhilTrivedii/expense-tracker?style=social" />
  <img src="https://img.shields.io/github/last-commit/NikhilTrivedii/expense-tracker?color=green" />
  <img src="https://img.shields.io/badge/license-MIT-blue" />
</p>

---

A fintech-style personal finance tracker with a clean dark UI, animated charts, and a built-in AI chatbot. Built with Next.js and designed to look and feel like a real product.

> No backend. No database. Just pure frontend magic using `localStorage`. Perfect as a portfolio project or a starting point for something bigger.

---

## What's Inside

```
src/
├── app/
│   ├── budget/          # set monthly budgets
│   ├── dashboard/       # the main hub with cards + charts
│   ├── forgot-password/ # password recovery flow
│   ├── goals/           # savings goals tracker
│   ├── help/            # help & FAQ section
│   ├── login/           # login page
│   ├── notifications/   # alerts & reminders
│   ├── profile/         # user profile settings
│   ├── register/        # sign up page
│   ├── reports/         # PDF export of spending
│   └── transactions/    # add, edit, delete expenses
│
├── components/
│   ├── AnimatedCounter   # smooth number animations
│   ├── AppShell          # sidebar + top nav layout
│   ├── AuthGuard         # route protection
│   ├── Chatbot           # AI finance assistant
│   ├── CursorGlow        # glowing cursor effect
│   ├── DashboardCharts   # pie, bar, line charts
│   ├── RupeeBackground   # rotating 3D ₹ on landing
│   └── ThemeToggle       # light/dark mode switch
│
├── context/              # global state (auth, theme)
├── lib/                  # helpers & config
└── utils/                # utility functions
```

---

## Features at a Glance

| Feature | What it does |
|---------|-------------|
| **Dashboard** | Summary cards, spending breakdown, AI tips |
| **Transactions** | Add income/expenses with categories and notes |
| **Budget** | Set monthly limits, see how much you've used |
| **Goals** | Create savings goals with progress bars |
| **Reports** | Download your spending as a PDF |
| **Chatbot** | Ask questions about your finances |
| **Auth Flow** | Login, register, forgot password (localStorage) |
| **Dark Mode** | Toggle between light and dark themes |
| **Animations** | Framer Motion everywhere, cursor glow, 3D ₹ |

---

## Get it Running

```bash
# clone it
git clone https://github.com/NikhilTrivedii/expense-tracker.git

# go inside
cd expense-tracker

# install packages
npm install

# start dev server
npm run dev
```

Open **http://localhost:3000** and you're good to go.

---

## Deploy to Vercel (free)

1. Push your code to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import the repo
4. Hit deploy

That's it. You get a free `.vercel.app` link to share with anyone.

Full deploy guide here: [DEPLOY.md](./DEPLOY.md)

---

## Tech Stack

| Layer | Tool |
|-------|------|
| Framework | Next.js (App Router) |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| PDF Export | jsPDF + html2canvas |
| Storage | localStorage |
| Hosting | Vercel |

---

## Quick Look

```
Landing Page   →   Login/Register   →   Dashboard
                                           │
                    ┌──────────────────────┤
                    │          │           │
               Transactions  Budget     Goals
                    │          │           │
                    └──────────┴───────────┘
                              │
                           Reports (PDF)
```

---

## Want to Contribute?

Fork it, make changes, send a PR. Keep it simple.

---

<p align="center">
  Built by <a href="https://github.com/NikhilTrivedii">Nikhil Trivedi</a> ☕
</p>
