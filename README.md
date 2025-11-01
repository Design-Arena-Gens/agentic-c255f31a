## Aurora Card Vault

Aurora Card Vault is a neon-soaked business card cockpit built with Next.js 16 (App Router + React 19), Prisma, and TailwindCSS v4. Capture cards via camera, drag in multi-angle uploads, preview them in a holographic inspector, and slice through your archive with cinematic filters.

### ✨ Feature highlights

- **Account control** – registration, login, logout, and password reset (token-based) backed by Prisma sessions + secure cookies.
- **Immersive capture** – live camera capture, multi-image upload (six angle limit), tag editor, and vibrant theme selector with a review modal before committing changes.
- **Vault intelligence** – paginated grid with animated previews, sorting by created date/name/company, company and tag filters, and global freeword search across key metadata.
- **Advanced discovery** – dedicated search console mixing keyword queries, field-specific filters, and date ranges with instant results.
- **Detail editing** – full edit surface with re-upload, camera capture, preview-before-save, and destructive delete workflow.

### 🧱 Tech stack

- **UI**: Next.js App Router, React 19, TailwindCSS v4, Framer Motion, Sonner toasts
- **Data**: Prisma ORM + SQLite (local); generated client emitted to `src/generated/prisma`
- **State & Networking**: SWR for client data hydration, custom session helpers, Zod validation

### 🚀 Getting started

```bash
npm install
npx prisma migrate dev   # ensures the SQLite schema + Prisma client
npm run dev              # http://localhost:3000
```

### 🧪 Quality gates

- `npm run lint` – ESLint with Next.js rules *(already executed)*
- `npm run build` – production build verification *(already executed)*

### 🔐 Environment

- `DATABASE_URL` (default `file:./dev.db`) – adjust to a persistent database for hosted environments.

### ☁️ Deployment

Deploy to Vercel using the preconfigured token:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-c255f31a
```

After deployment stabilizes, verify the production URL:

```bash
curl https://agentic-c255f31a.vercel.app
```

Enjoy the glow. ⚡
