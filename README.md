# Utkal Janata Party (UJP) — Membership Portal

A web application for joining the Utkal Janata Party (UJP), a political party representing Odisha's youth.

## Features

- Membership registration form (Full Name, Age, Phone, District, Aadhaar, Motivation)
- Digital identity card preview displayed after successful submission
- Auto-generated member ID (e.g. `UJP2026XXXX`)
- Spam protection via honeypot field
- Fully serverless — no backend required (Netlify Forms)

## Tech Stack

- **Framework:** TanStack Start (React + Vite)
- **Styling:** Tailwind CSS v4
- **Forms:** Netlify Forms (serverless form handling)
- **Hosting:** Netlify

## Running Locally

```bash
npm install
netlify dev
```

The app will be available at `http://localhost:8888`.
