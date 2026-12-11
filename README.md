<div align="center">

<img src="public/base-logic-head-hero.webp" alt="Base Logic Labs: BJJ Champ, JFit, Fructus and Veni Bible Study" width="100%" />

<br />
<br />

# Base Logic Labs

**Engineered for Growth.** A product studio that designs, builds and ships web and mobile software, then helps it find customers.

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-20232a?style=flat-square&logo=react&logoColor=61dafb)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Prisma](https://img.shields.io/badge/Prisma-5-2d3748?style=flat-square&logo=prisma&logoColor=white)](https://www.prisma.io)
[![Neon](https://img.shields.io/badge/Neon-Postgres-34d59a?style=flat-square&logo=postgresql&logoColor=white)](https://neon.tech)

[Portfolio](https://ismaelsilva.com/portfolio) · [Contact](https://ismaelsilva.com/contact) · [Fructus](https://ismaelsilva.com/fructus)

</div>

---

## About

Base Logic Labs is a Vertical SaaS studio based in Auckland, New Zealand, working with small businesses in New Zealand and the US. This repository is the studio's marketing site: a bold, dark, bilingual (English and Brazilian Portuguese) Next.js app that presents the work, the services and the stack, and takes enquiries by email.

## Products

| Product              | What it is                                         | Page                                                       |
| -------------------- | -------------------------------------------------- | ---------------------------------------------------------- |
| **BJJ Champ**        | Strength, recovery and game plans for BJJ athletes | [bjjchamp.net/app](https://bjjchamp.net/app)               |
| **JFit**             | The training app for lifters and their trainers    | [jackiesouto.com/jfit](https://jackiesouto.com/jfit)       |
| **Fructus**          | A private, multi-currency investment tracker       | [ismaelsilva.com/fructus](https://ismaelsilva.com/fructus) |
| **Veni Bible Study** | Scripture, study and resources in one place        | [ismaelsilva.org/veni](https://ismaelsilva.org/veni)       |

## What's in the site

- **Home, Portfolio, About, Services, Contact** in one design system: a dark studio theme with a cyan and indigo palette taken from the logo.
- **Project panels** painted in each product's own brand colours, with the real stack and a link to the live page. Data lives in [`src/lib/projects.ts`](src/lib/projects.ts), the component in [`src/components/ProjectPanel.tsx`](src/components/ProjectPanel.tsx).
- **Bilingual** with a custom context (`src/contexts/LanguageContext.tsx`) and translations in `src/locales/en.json` and `pt.json`.
- **Contact form** that emails through [Resend](https://resend.com) from a Next.js route handler (`src/app/api/contact`), with validation and a honeypot field.
- **Authenticated dashboards** for finance and investments, using custom JWT auth (`jose` + `bcryptjs`) and Prisma on Neon.
- **Accessible motion**: marquees and entrance animations respect `prefers-reduced-motion`.

## Tech stack

| Layer     | Tools                                                           |
| --------- | --------------------------------------------------------------- |
| Framework | Next.js 16 (App Router), React 19, TypeScript                   |
| Styling   | Tailwind CSS 3, shadcn/ui (Radix), plain CSS for the site theme |
| Data      | Prisma 5, PostgreSQL on Neon                                    |
| Auth      | JWT with `jose` and `bcryptjs`                                  |
| Email     | Resend                                                          |
| Quality   | Vitest, Prettier, Commitizen (conventional commits)             |
| Hosting   | Vercel                                                          |

## Getting started

```bash
git clone https://github.com/ismaelthesilva/base-logic.git
cd base-logic
npm install
cp .env.example .env   # then fill in the values
npm run db:generate
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

| Variable             | Purpose                                          |
| -------------------- | ------------------------------------------------ |
| `DATABASE_URL`       | Neon PostgreSQL pooled connection string         |
| `JWT_SECRET`         | Signs session tokens (`openssl rand -base64 64`) |
| `NEXTAUTH_URL`       | Base URL, `http://localhost:3000` locally        |
| `RESEND_API_KEY`     | Sends the contact form email                     |
| `CONTACT_TO_EMAIL`   | Where enquiries are delivered                    |
| `CONTACT_FROM_EMAIL` | Sender on a domain verified in Resend            |

## Scripts

| Command                            | Description                          |
| ---------------------------------- | ------------------------------------ |
| `npm run dev`                      | Start the Next.js dev server         |
| `npm run build`                    | Generate the Prisma client and build |
| `npm test`                         | Run the Vitest suite                 |
| `npm run test:coverage`            | Coverage report                      |
| `npm run lint:check` / `lint:fix`  | Check or apply Prettier formatting   |
| `npm run db:migrate` / `db:studio` | Run migrations / open Prisma Studio  |
| `npm run commit`                   | Guided conventional commit           |

## Project structure

```
src/
├── app/          # App Router pages and API routes (home, portfolio, about, services, contact)
├── components/   # Navbar, footer, ProjectPanel and shadcn/ui primitives
├── contexts/     # Language and theme providers
├── lib/          # Auth, Prisma client, project data, helpers
└── locales/      # en.json and pt.json
public/           # Product images, logos and flags
prisma/           # Schema, migrations and seed
```

## Contact

Ismael Silva, founder. Auckland, New Zealand.

[me@ismaelsilva.com](mailto:me@ismaelsilva.com) · [ismaelsilva.com](https://ismaelsilva.com) · [GitHub](https://github.com/ismaelthesilva)

<sub>© Base Logic Labs. All rights reserved.</sub>
