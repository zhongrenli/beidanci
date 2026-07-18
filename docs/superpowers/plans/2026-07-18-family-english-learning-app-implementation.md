# Family English Learning App Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a self-hosted responsive family English learning web app with parent login, two child profiles, Yangyang's theme-based vocabulary levels, Tongtong's picture-first starter route, progress tracking, and deployment packaging.

**Architecture:** Use a single full-stack Next.js app so the child UI, parent dashboard, and API routes live in one deployable project. Store shared family progress in PostgreSQL through Prisma, store uploaded avatars and generated audio files on disk under a persistent uploads directory, and run locally or on the user's VPS through Docker Compose.

**Tech Stack:** Next.js 15 App Router, TypeScript, React, Tailwind CSS, Prisma, PostgreSQL, bcryptjs, jose, Zod, Vitest, Playwright, Docker Compose.

## Global Constraints

- Responsive mobile-first web app.
- Family login in version 1; Dad and Mom may share one parent login.
- Two default child profiles: Yangyang, boy, primary route; Tongtong, girl, kindergarten route.
- Child profiles support display name, route type, and avatar upload.
- Yangyang uses PDF-derived theme-based levels; one level contains about 10 new words.
- Tongtong uses a separate kindergarten-friendly picture-first track; one level contains about 6 words.
- AI-generated audio is primary; browser speech synthesis is fallback.
- Browser fallback should prefer a Samantha-like clear American English female voice when available.
- Cloud-backed storage from the start.
- Self-hosted deployment target: one VPS with Docker, PostgreSQL, persistent volumes, and Nginx or Caddy in front.
- Version 1 may seed a small curated vocabulary subset first, then import the full PDF-derived vocabulary after extraction and cleanup.

---

## File Structure

Create this project structure:

- `package.json`: scripts and dependencies.
- `next.config.ts`: Next.js configuration.
- `tsconfig.json`: TypeScript configuration.
- `postcss.config.mjs`: Tailwind PostCSS configuration.
- `tailwind.config.ts`: Tailwind content and theme.
- `eslint.config.mjs`: lint rules.
- `.env.example`: required local/server environment variables.
- `.gitignore`: Node, build, uploads, and environment ignores.
- `docker-compose.yml`: app plus PostgreSQL for server deployment.
- `Dockerfile`: production app image.
- `prisma/schema.prisma`: database models.
- `prisma/seed.ts`: seed parent user, two child profiles, starter themes, levels, and vocabulary.
- `src/app/layout.tsx`: app shell.
- `src/app/page.tsx`: landing redirect based on session.
- `src/app/login/page.tsx`: parent login.
- `src/app/(app)/profiles/page.tsx`: child profile picker.
- `src/app/(app)/parent/page.tsx`: parent dashboard.
- `src/app/(app)/learn/[childId]/page.tsx`: child route dashboard.
- `src/app/(app)/learn/[childId]/levels/[levelId]/page.tsx`: level learning flow.
- `src/app/(app)/settings/children/page.tsx`: child settings and avatar upload.
- `src/app/api/auth/login/route.ts`: login API.
- `src/app/api/auth/logout/route.ts`: logout API.
- `src/app/api/children/[childId]/avatar/route.ts`: avatar upload API.
- `src/app/api/levels/[levelId]/attempts/route.ts`: exercise result API.
- `src/components/*`: focused presentational components for profile cards, progress, exercises, audio buttons.
- `src/lib/auth.ts`: session cookie helpers.
- `src/lib/db.ts`: Prisma singleton.
- `src/lib/learning.ts`: level/progress calculations.
- `src/lib/audio.ts`: audio URL and browser fallback helpers.
- `src/lib/routes.ts`: route constants.
- `src/data/tongtong-starter.ts`: kindergarten starter words.
- `src/data/yangyang-starter.ts`: PDF-derived starter words.
- `src/styles/globals.css`: global styles.
- `tests/unit/learning.test.ts`: progress calculation tests.
- `tests/unit/auth.test.ts`: password/session helper tests.
- `tests/e2e/smoke.spec.ts`: login/profile/level smoke flow.

---

### Task 1: Project Scaffold And Tooling

**Files:**
- Create: `package.json`
- Create: `next.config.ts`
- Create: `tsconfig.json`
- Create: `postcss.config.mjs`
- Create: `tailwind.config.ts`
- Create: `eslint.config.mjs`
- Create: `.gitignore`
- Create: `.env.example`
- Create: `src/app/layout.tsx`
- Create: `src/app/page.tsx`
- Create: `src/styles/globals.css`

**Interfaces:**
- Produces: a runnable Next.js app with `npm run dev`, `npm run lint`, `npm run test`, and `npm run build`.

- [ ] **Step 1: Create project configuration**

Create `package.json` with these scripts and dependencies:

```json
{
  "name": "beidanci",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "test": "vitest run",
    "test:watch": "vitest",
    "test:e2e": "playwright test",
    "prisma:generate": "prisma generate",
    "prisma:migrate": "prisma migrate dev",
    "prisma:seed": "tsx prisma/seed.ts"
  },
  "dependencies": {
    "@prisma/client": "^5.22.0",
    "bcryptjs": "^2.4.3",
    "clsx": "^2.1.1",
    "jose": "^5.9.6",
    "lucide-react": "^0.468.0",
    "next": "^15.0.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "zod": "^3.23.8"
  },
  "devDependencies": {
    "@playwright/test": "^1.49.0",
    "@types/bcryptjs": "^2.4.6",
    "@types/node": "^22.10.1",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "autoprefixer": "^10.4.20",
    "eslint": "^9.16.0",
    "eslint-config-next": "^15.0.0",
    "postcss": "^8.4.49",
    "prisma": "^5.22.0",
    "tailwindcss": "^3.4.16",
    "tsx": "^4.19.2",
    "typescript": "^5.7.2",
    "vitest": "^2.1.8"
  }
}
```

- [ ] **Step 2: Add TypeScript, Next, Tailwind, lint, env, and ignore files**

Use standard strict TypeScript and App Router configuration. `.env.example` must include:

```bash
DATABASE_URL="postgresql://beidanci:beidanci@localhost:5432/beidanci"
SESSION_SECRET="replace-with-at-least-32-random-characters"
UPLOAD_DIR="./uploads"
NEXT_PUBLIC_APP_NAME="贝单词"
```

`.gitignore` must ignore:

```gitignore
node_modules
.next
out
coverage
.env
.env*.local
uploads
playwright-report
test-results
```

- [ ] **Step 3: Add the root shell**

`src/app/layout.tsx` should import `src/styles/globals.css`, set Chinese metadata, and render children. `src/app/page.tsx` should redirect to `/profiles` when a valid session exists and `/login` otherwise.

- [ ] **Step 4: Run scaffold checks**

Run:

```bash
npm install
npm run lint
npm run test
npm run build
```

Expected: install succeeds, lint succeeds, tests report no test files or pass, build succeeds.

- [ ] **Step 5: Commit**

```bash
git add package.json next.config.ts tsconfig.json postcss.config.mjs tailwind.config.ts eslint.config.mjs .gitignore .env.example src
git commit -m "chore: scaffold next app"
```

---

### Task 2: Database Schema And Seed Data

**Files:**
- Create: `prisma/schema.prisma`
- Create: `prisma/seed.ts`
- Create: `src/lib/db.ts`
- Create: `src/data/yangyang-starter.ts`
- Create: `src/data/tongtong-starter.ts`
- Test: `tests/unit/seed-data.test.ts`

**Interfaces:**
- Produces: Prisma models `ParentUser`, `ChildProfile`, `Theme`, `Level`, `VocabularyItem`, `ExerciseAttempt`, `LevelResult`, `ReviewItem`, `AudioAsset`.
- Produces: seed functions `getYangyangStarterData()` and `getTongtongStarterData()`.

- [ ] **Step 1: Write seed data tests**

Create tests asserting Yangyang starter levels contain 10 items, Tongtong starter levels contain 6 items, each vocabulary item has English and Chinese, and route values are either `YANGYANG` or `TONGTONG`.

- [ ] **Step 2: Implement starter data**

Create Yangyang starter themes from the PDF sample:

- Body Level 1: foot, head, face, hand, leg, eye, ear, nose, mouth, hair.
- School Supplies Level 1: pencil, book, eraser, notebook, textbook, dictionary, calculator, ruler, schoolbag, pen.

Create Tongtong starter themes:

- Animals Level 1: cat, dog, bird, fish, rabbit, duck.
- Colors Level 1: red, blue, yellow, green, black, white.

Each item should include `english`, `chinese`, `type`, `route`, optional `phonetic`, optional `partOfSpeech`, and optional `exampleSentence`.

- [ ] **Step 3: Add Prisma schema**

Model requirements:

- `ParentUser`: email, passwordHash, createdAt.
- `ChildProfile`: name, gender, route, avatarPath, createdAt.
- `Theme`: route, titleZh, titleEn, sortOrder.
- `Level`: themeId, route, title, orderInTheme.
- `VocabularyItem`: levelId, route, type, english, chinese, phonetic, partOfSpeech, exampleSentence, imagePath.
- `AudioAsset`: vocabularyItemId, normalPath, slowPath, provider.
- `ExerciseAttempt`: childId, levelId, vocabularyItemId, exerciseType, isCorrect, createdAt.
- `LevelResult`: childId, levelId, score, passed, completedAt.
- `ReviewItem`: childId, vocabularyItemId, dueAt, mistakes, mastered.

- [ ] **Step 4: Implement seed script**

Seed:

- parent user `parent@example.com` with password `ChangeMe123!`
- child profile `洋洋`
- child profile `曈曈`
- Yangyang starter themes and levels
- Tongtong starter themes and levels

- [ ] **Step 5: Run migration, seed, and tests**

Run:

```bash
npm run prisma:generate
npm run prisma:migrate -- --name init
npm run prisma:seed
npm run test
```

Expected: database creates all tables, seed completes, tests pass.

- [ ] **Step 6: Commit**

```bash
git add prisma src/data src/lib/db.ts tests/unit/seed-data.test.ts
git commit -m "feat: add learning data model"
```

---

### Task 3: Parent Authentication

**Files:**
- Create: `src/lib/auth.ts`
- Create: `src/app/login/page.tsx`
- Create: `src/app/api/auth/login/route.ts`
- Create: `src/app/api/auth/logout/route.ts`
- Test: `tests/unit/auth.test.ts`

**Interfaces:**
- Produces: `hashPassword(password: string): Promise<string>`
- Produces: `verifyPassword(password: string, hash: string): Promise<boolean>`
- Produces: `createSessionToken(parentUserId: string): Promise<string>`
- Produces: `getSession(): Promise<{ parentUserId: string } | null>`
- Produces: `requireSession(): Promise<{ parentUserId: string }>`

- [ ] **Step 1: Write auth tests**

Tests should verify:

- a hashed password verifies correctly
- a wrong password fails
- a created session token can be decoded
- missing session returns null

- [ ] **Step 2: Implement auth helpers**

Use `bcryptjs` for password hashing and `jose` for signed JWT session tokens. Store the cookie name as `beidanci_session`, set `httpOnly`, `sameSite: "lax"`, `secure` in production, and max age of 30 days.

- [ ] **Step 3: Implement login API**

`POST /api/auth/login` accepts JSON `{ "email": string, "password": string }`. Validate with Zod. On success set the session cookie and return `{ "ok": true }`. On failure return HTTP 401.

- [ ] **Step 4: Implement login page**

Create a mobile-friendly parent login screen with email and password inputs. Default helper text may mention the seeded local credentials in development only.

- [ ] **Step 5: Run auth checks**

Run:

```bash
npm run test -- tests/unit/auth.test.ts
npm run lint
```

Expected: tests and lint pass.

- [ ] **Step 6: Commit**

```bash
git add src/lib/auth.ts src/app/login src/app/api/auth tests/unit/auth.test.ts
git commit -m "feat: add parent authentication"
```

---

### Task 4: Profiles And Parent Dashboard

**Files:**
- Create: `src/components/profile-card.tsx`
- Create: `src/components/progress-summary.tsx`
- Create: `src/app/(app)/profiles/page.tsx`
- Create: `src/app/(app)/parent/page.tsx`
- Create: `src/app/(app)/settings/children/page.tsx`
- Create: `src/app/api/children/[childId]/avatar/route.ts`
- Test: `tests/unit/learning.test.ts`

**Interfaces:**
- Consumes: `requireSession()`
- Produces: `getChildProgress(childId: string): Promise<ChildProgressSummary>`
- Produces type `ChildProgressSummary = { childId: string; completedLevels: number; learnedWords: number; reviewCount: number; latestActivity: string | null }`

- [ ] **Step 1: Write progress summary tests**

Test that completed levels, learned words, and review count are calculated from `LevelResult`, `ExerciseAttempt`, and `ReviewItem`.

- [ ] **Step 2: Implement progress helpers**

Add `src/lib/learning.ts` with `getChildProgress` and pure helper `summarizeProgress(input)` so unit tests can run without a database.

- [ ] **Step 3: Implement profile picker**

`/profiles` shows two child cards with avatar, name, route label, and progress. Clicking Yangyang goes to `/learn/[childId]`; clicking Tongtong goes to `/learn/[childId]`.

- [ ] **Step 4: Implement parent dashboard**

`/parent` shows child switcher, today's activity, levels completed, words learned, review count, and Yangyang wrong-word preview.

- [ ] **Step 5: Implement child settings and avatar upload**

The settings page lets parents update child display name and upload an avatar. Avatar API accepts an image file, stores it under `UPLOAD_DIR/avatars/<childId>.<ext>`, updates `ChildProfile.avatarPath`, and rejects files over 2 MB or non-image MIME types.

- [ ] **Step 6: Run tests**

Run:

```bash
npm run test -- tests/unit/learning.test.ts
npm run lint
```

Expected: tests and lint pass.

- [ ] **Step 7: Commit**

```bash
git add src/components src/app/'(app)' src/app/api/children src/lib/learning.ts tests/unit/learning.test.ts
git commit -m "feat: add family profiles and parent dashboard"
```

---

### Task 5: Yangyang Level Learning Flow

**Files:**
- Create: `src/components/audio-button.tsx`
- Create: `src/components/word-card.tsx`
- Create: `src/components/exercises/multiple-choice.tsx`
- Create: `src/components/exercises/fill-blank.tsx`
- Create: `src/app/(app)/learn/[childId]/page.tsx`
- Create: `src/app/(app)/learn/[childId]/levels/[levelId]/page.tsx`
- Create: `src/app/api/levels/[levelId]/attempts/route.ts`
- Create: `src/lib/audio.ts`
- Test: `tests/unit/exercise.test.ts`

**Interfaces:**
- Consumes: `getChildProgress(childId)`
- Produces: `buildLevelExercises(items: VocabularyItem[]): Exercise[]`
- Produces: `submitLevelResult(childId: string, levelId: string, answers: Answer[]): Promise<LevelResult>`
- Produces type `Exercise = { id: string; type: "choice" | "fillBlank"; prompt: string; answer: string; choices?: string[]; vocabularyItemId: string }`

- [ ] **Step 1: Write exercise generation tests**

Tests should verify:

- choices include the correct answer
- a level with 10 vocabulary items generates at least 10 exercises
- fill-blank examples use the item's `exampleSentence`
- score >= 80 creates a passed result

- [ ] **Step 2: Implement exercise builder**

Create exercises for:

- English to Chinese choice
- Chinese to English choice
- listen and choose word
- simple sentence fill blank when `exampleSentence` exists

- [ ] **Step 3: Implement audio button**

`AudioButton` first tries `audioAsset.normalPath` or `audioAsset.slowPath`. If missing, use browser `speechSynthesis` with `lang = "en-US"`, `rate = 0.78` for slow mode and `rate = 0.95` for normal mode.

- [ ] **Step 4: Implement child route dashboard**

Yangyang sees current theme, next level, review count, completed levels, and a primary "start next level" button. Tongtong should route to the Tongtong page shell from Task 6 when the child route is `TONGTONG`.

- [ ] **Step 5: Implement level page**

Level page has tabs or steps:

- Preview
- Listen
- Practice
- Test
- Result

All controls must be large enough for mobile tapping.

- [ ] **Step 6: Implement attempt API**

Save each answer as `ExerciseAttempt`. Save `LevelResult`. For incorrect answers, create or update `ReviewItem` with increased `mistakes` and `dueAt` set to the next day.

- [ ] **Step 7: Run tests and manual flow**

Run:

```bash
npm run test -- tests/unit/exercise.test.ts
npm run lint
npm run build
```

Manual check:

- Login.
- Open Yangyang profile.
- Start Body Level 1.
- Complete a passing test.
- Confirm parent dashboard progress updates.

- [ ] **Step 8: Commit**

```bash
git add src/components src/app/'(app)'/learn src/app/api/levels src/lib/audio.ts tests/unit/exercise.test.ts
git commit -m "feat: add yangyang level flow"
```

---

### Task 6: Tongtong Picture-First Starter Route

**Files:**
- Create: `src/components/picture-card.tsx`
- Create: `src/components/exercises/listen-and-tap.tsx`
- Create: `src/app/(app)/learn/[childId]/tongtong/page.tsx`
- Modify: `src/app/(app)/learn/[childId]/page.tsx`
- Test: `tests/unit/tongtong.test.ts`

**Interfaces:**
- Consumes: Tongtong seeded levels.
- Produces: `buildPictureExercises(items: VocabularyItem[]): PictureExercise[]`
- Produces type `PictureExercise = { id: string; promptAudioText: string; correctItemId: string; choices: { itemId: string; english: string; chinese: string; imagePath: string | null }[] }`

- [ ] **Step 1: Write picture exercise tests**

Tests should verify each exercise has 2-3 choices, includes the correct picture, and does not require spelling.

- [ ] **Step 2: Implement picture exercises**

Use seeded words for animals and colors. If no real image exists, use a simple colored tile for colors and a neutral starter illustration panel for animals in version 1.

- [ ] **Step 3: Implement Tongtong page**

Tongtong sees large image cards, play buttons, and two simple games:

- listen and tap
- picture to word

No formal pass/fail score is shown; completion gives celebration feedback.

- [ ] **Step 4: Save lightweight progress**

Record each tap as an `ExerciseAttempt`. Mark level complete after all picture exercises are answered.

- [ ] **Step 5: Run tests**

Run:

```bash
npm run test -- tests/unit/tongtong.test.ts
npm run lint
```

Expected: tests and lint pass.

- [ ] **Step 6: Commit**

```bash
git add src/components src/app/'(app)'/learn src/lib tests/unit/tongtong.test.ts
git commit -m "feat: add tongtong starter route"
```

---

### Task 7: Deployment Packaging

**Files:**
- Create: `Dockerfile`
- Create: `docker-compose.yml`
- Create: `scripts/deploy-check.sh`
- Modify: `.env.example`
- Modify: `README.md`

**Interfaces:**
- Produces: `docker compose up --build` starts the app and PostgreSQL.
- Produces: README deployment instructions for the user's VPS.

- [ ] **Step 1: Add Dockerfile**

Use Node 22 Alpine. Install dependencies, generate Prisma client, build Next.js, and run `npm run start`.

- [ ] **Step 2: Add docker-compose**

Services:

- `postgres` with persistent volume `postgres_data`
- `app` depending on postgres
- app volume `./uploads:/app/uploads`
- ports `3000:3000`

- [ ] **Step 3: Add deploy check script**

`scripts/deploy-check.sh` should run:

```bash
npm run lint
npm run test
npm run build
```

- [ ] **Step 4: Update README**

README should include:

- local development setup
- seeded login
- Docker Compose setup
- server deployment notes
- environment variable list

- [ ] **Step 5: Run deployment checks**

Run:

```bash
bash scripts/deploy-check.sh
docker compose config
```

Expected: check script passes and Compose config is valid.

- [ ] **Step 6: Commit**

```bash
git add Dockerfile docker-compose.yml scripts/deploy-check.sh README.md .env.example
git commit -m "chore: add self-hosted deployment"
```

---

### Task 8: Browser QA And Repository Publish

**Files:**
- Create: `tests/e2e/smoke.spec.ts`
- Modify: files touched by QA fixes only.

**Interfaces:**
- Consumes: all previous tasks.
- Produces: verified local browser flow and pushed GitHub branch.

- [ ] **Step 1: Write Playwright smoke test**

Smoke flow:

- open `/login`
- log in with seeded credentials
- choose Yangyang
- start a level
- answer enough questions to pass
- return to parent dashboard
- verify progress changed

- [ ] **Step 2: Run full verification**

Run:

```bash
npm run lint
npm run test
npm run build
npm run test:e2e
```

Expected: all pass.

- [ ] **Step 3: Visual QA**

Start local dev server and inspect:

- mobile 390px width
- desktop 1440px width
- login page
- profile picker
- Yangyang level page
- Tongtong page
- parent dashboard

Fix any clipped text, overlapping controls, or unusable tap targets.

- [ ] **Step 4: Commit QA fixes**

```bash
git add .
git commit -m "test: add smoke coverage"
```

- [ ] **Step 5: Push branch**

```bash
git push -u origin feature/family-english-learning-app
```

Expected: branch is available in `zhongrenli/beidanci`.

---

## Self-Review

Spec coverage:

- Family account: Task 3.
- Two child profiles and avatar upload: Task 2 and Task 4.
- Yangyang theme levels and exercises: Task 2 and Task 5.
- Tongtong picture-first route: Task 2 and Task 6.
- Parent dashboard: Task 4.
- AI audio architecture with browser fallback: Task 5.
- Cloud-backed storage: Task 2.
- Self-hosted deployment: Task 7.
- Browser verification: Task 8.

Known first-version limit:

- Full PDF extraction and full AI audio batch generation are not included in this first implementation plan. The app will seed a small working subset first and keep the data/audio schema ready for the full import pass.
