# CLP Loyalty Card

Christian Life Program (CLP) attendance and reward system — QR-based check-in, automatic point tracking, badge unlocking, reward claiming, and live leaderboard.

## Tech Stack

- **Next.js 16** (App Router)
- **TypeScript** (strict mode)
- **Prisma 7** ORM + PostgreSQL
- **Tailwind CSS 4**
- **Docker** (PostgreSQL container)
- **ESLint + Prettier**

## Getting Started

### 1. Start the database

```bash
docker compose up -d
```

### 2. Install dependencies

```bash
npm install
```

### 3. Generate Prisma client & run migrations

```bash
npx prisma generate
npx prisma migrate dev --name init
```

### 4. Start the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/                    # Next.js App Router pages & API routes
│   ├── api/
│   │   ├── attendance/     # POST attendance recording
│   │   ├── badges/         # GET badges
│   │   ├── leaderboard/    # GET leaderboard
│   │   ├── rewards/        # GET/POST rewards
│   │   └── sessions/       # GET/POST sessions
│   ├── attendance/         # QR scan landing page
│   ├── dashboard/          # User dashboard (badges, rewards)
│   └── leaderboard/        # Leaderboard page
├── components/             # React UI components
├── generated/prisma/       # Auto-generated Prisma client
├── lib/                    # Shared library (Prisma singleton)
├── repositories/           # Data access layer (Prisma queries)
├── services/               # Business logic layer
├── types/                  # TypeScript interfaces
└── utils/                  # Pure utility functions
prisma/
└── schema.prisma           # Database models & enums
```

## System Flow

1. **Admin** creates a session → gets a unique QR code
2. **Participant** scans the QR code → lands on `/attendance?session=<id>`
3. Participant confirms → attendance is recorded
4. System automatically awards **points**
5. Points contribute to **badge unlocks**, **reward claiming**, and **leaderboard rankings**

## Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run lint` | Run ESLint |
| `npm run format` | Format with Prettier |
| `npm run db:generate` | Generate Prisma client |
| `npm run db:migrate` | Run Prisma migrations |
| `npm run db:push` | Push schema to DB |
| `npm run db:studio` | Open Prisma Studio |
| `npm run docker:up` | Start PostgreSQL container |
| `npm run docker:down` | Stop PostgreSQL container |

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/attendance` | Record attendance `{ userId, sessionId }` |
| GET | `/api/leaderboard` | Get leaderboard rankings |
| GET | `/api/badges?userId=` | Get user badges or all badges |
| GET | `/api/rewards` | List all rewards |
| POST | `/api/rewards` | Claim a reward `{ userId, rewardId }` |
| GET | `/api/sessions` | List all sessions |
| POST | `/api/sessions` | Create session `{ title, date }` |
