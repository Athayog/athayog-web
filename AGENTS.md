# AGENTS.md — Athayog Web

## Mandatory AI commit and pull request titles

- Use `<type>(<scope>): <imperative summary>` for every commit subject, PR title
  and squash title you write. Always include a short lowercase scope.
- Choose `feat`, `fix`, `docs`, `refactor`, `perf`, `test`, `chore`, `build` or `ci`.
  Start the summary with a lowercase verb. Omit trailing periods and PR numbers.
- Check the title before committing, opening a PR or squash merging, including
  titles GitHub fills in automatically. Correct any mismatch before proceeding.
- Follow [the AI workflow](docs/ai-workflow.md#pull-request-and-commit-workflow).
  Example: `feat(schedule): update the January 2027 Indiranagar timetable`.

## Framework: Next.js 16 (NOT your training data)

- **Read `node_modules/next/dist/docs/` before writing any Next.js code.** APIs, conventions, and file structure differ from older versions.
- `middleware.ts` is **deprecated**. Use `proxy.ts` with `export function proxy()` instead. See `node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/proxy.md`.
- `useSearchParams()` must be wrapped in `<Suspense>`.
- Proxy defaults to Node.js runtime (not Edge). The `runtime` config option is not available in proxy files.
- Turbopack is the default bundler.

## Commands

| Task         | Command                   |
| ------------ | ------------------------- |
| Dev server   | `npm run dev` (port 3000) |
| Build        | `npm run build`           |
| Lint         | `npm run lint`            |
| Format check | `npm run format:check`    |
| Format fix   | `npm run format`          |

Run `npm run build` after changes — it catches TypeScript errors, missing exports, and SSR issues that dev mode misses.

**CRITICAL: NEVER use `--legacy-peer-deps` or `--force` without explicit user permission.** Prismic has an unresolved peer dependency conflict with Next.js 16 that forces `--legacy-peer-deps` on every `npm install`. If you encounter this, warn the user before proceeding — never silently apply the flag.

**Always consult `GAPS.md` before starting work** — it tracks pending, in-progress, and completed infrastructure tasks. If idle between tasks, check GAPS.md and ask the user if they want to pick up an In Progress item or continue with the current workstream.

**Always consult `docs/` before touching any flow** — `docs/README.md` indexes architecture, auth & security, payments, forms, content/SEO, deployment, and an AI workflow guide. Update the relevant doc whenever you change behavior; never leave docs stale (see `docs/ai-workflow.md`).

## CSS Strategy: No Tailwind — Global Tokens + CSS Modules

- **Global styles** in `src/app/globals.css`: design tokens (CSS custom properties), reset, typography (`h2`, `.eyebrow`, `.lead`), buttons (`.btn-primary`, `.btn-ghost`, `.btn-light`, `.btn-cream`), layout grids (`.grid-2/3/4`, `.split`, `.wrap`), section variants (`.band`, `.final`), responsive breakpoints (960px, 640px).
- **Component-scoped styles** use CSS Modules: `Component.module.css`.
- Use existing token names (`--ink`, `--brand-deep`, `--cream`, etc.) — never hardcode colors.
- Fonts: `--font-display` (Cormorant Garamond), `--font-label` (Cinzel), `--font-body` (Inter). All via `next/font/google` in `layout.tsx`.

## Auth Architecture

- **Firebase client SDK** (`src/lib/firebase.ts`): `auth`, `googleProvider`, `db` (Firestore).
- **Firebase Admin SDK** (`src/lib/firebaseAdmin.ts`): server-only, guarded by `import "server-only"`. Exposes `verifyIdToken`, `createSessionCookie`, `verifySessionCookie`.
- **Zustand store** (`src/store/useAuthStore.ts`): manages `user`, `loading`, `isAuthenticated`, `redirectPath`. Bootstrapped by `AuthBootstrap` component in `layout.tsx` (not in Navbar).
- **Session cookies**: httpOnly, secure, sameSite=strict, 7-day expiry. Set via `POST /api/auth/session`, cleared via `POST /api/auth/logout`.
- **Route protection**: `src/proxy.ts` verifies `__session` cookie for `/account` routes. Redirects to `/login?redirect=...`.
- **Login flow**: Google popup + Phone OTP (reCAPTCHA). On Firebase auth success, POST ID token to `/api/auth/session` to set server cookie.
- **`withAuth` HOC** (`src/lib/withAuth.tsx`): client-side fallback for components that need auth state.
- **Env vars**: `NEXT_PUBLIC_FIREBASE_*` for client, `FIREBASE_CLIENT_EMAIL` + `FIREBASE_PRIVATE_KEY` for admin. Note: env uses `NEXT_PUBLIC_FIREBASE_APPID` (no underscore before ID).

## Code Style

- **Tabs**, not spaces (`.prettierrc`: `useTabs: true`, `tabWidth: 4`).
- **Double quotes** (`singleQuote: false`).
- **Trailing commas** (`trailingComma: "all"`).
- **Print width**: 90.
- **No comments** unless explicitly asked.

## Key File Locations

| Area                     | Path                                                                                      |
| ------------------------ | ----------------------------------------------------------------------------------------- |
| Global CSS tokens        | `src/app/globals.css`                                                                     |
| Navigation structure     | `src/constants/navItems.ts`                                                               |
| Header (desktop)         | `src/components/Header.tsx` + `Header.module.css`                                         |
| Mobile drawer            | `src/components/MobileDrawer.tsx` + `MobileDrawer.module.css`                             |
| Footer                   | `src/components/Footer.tsx` + `Footer.module.css`                                         |
| Reveal animation         | `src/components/Reveal.tsx` + `src/hooks/useReveal.ts`                                    |
| Legal pages (web)        | `src/app/privacy-policy/`, `/terms-of-service/`, `/refund-policy/`                        |
| Legal pages (mobile app) | `src/app/athayog-app/privacy/`, `/terms/`, `/refund/` — uses "mobile application" wording |
| Firebase client          | `src/lib/firebase.ts`                                                                     |
| Firebase admin           | `src/lib/firebaseAdmin.ts`                                                                |
| Auth store               | `src/store/useAuthStore.ts`                                                               |
| Proxy (route protection) | `src/proxy.ts`                                                                            |
| Login page               | `src/app/login/page.tsx`                                                                  |
| Protected account        | `src/app/(protected)/account/page.tsx`                                                    |
| Form field component     | `src/components/forms/FormField.tsx`                                                      |
| Form submit button       | `src/components/forms/SubmitButton.tsx`                                                   |
| Zod schemas + adapter    | `src/lib/forms/schemas.ts`, `validate.ts`                                                 |
| Form submission API      | `src/app/api/submit-form/route.ts`                                                        |

## Form System

- **TanStack Form v1** (`@tanstack/react-form-nextjs`) + **Zod** for validation.
- `useForm` must be imported from `@tanstack/react-form-nextjs` (NOT plain `@tanstack/react-form`).
- `FormField` is the single reusable field component — renders label, input/textarea, hint, and error.
- `SubmitButton` wraps submit with `isSubmitting` prop for loading state.
- `src/lib/forms/schemas.ts` exports reusable Zod fragments (`strings.name`, `strings.email`, `strings.phone`, `strings.message`, plus `optional.*` variants).
- `src/lib/forms/validate.ts` exports `zodField()` — wraps a Zod schema into a TanStack Form validator function.
- New forms: define a Zod schema → call `useForm({ defaultValues, validators, onSubmit })` → compose `<FormField>` + `<SubmitButton>`.
- API: `POST /api/submit-form` accepts `{ collection, data }` — validates with Zod server-side, writes to Firestore, returns 201/400/429/500.

## SEO

Every page must have proper metadata for search engines and social sharing. Follow these patterns when creating or modifying pages.

### Server component pages (most pages)

```ts
import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Page Title | Athayog Living",
	description:
		"Compelling 150-160 character description with keywords for search engines.",
	alternates: { canonical: "https://athayogliving.com/path" },
};
```

All OG images, Twitter cards, and siteName inherit from root layout — no need to repeat them per page. Only set `title`, `description`, and `alternates.canonical`.

### "use client" pages (cannot export metadata)

Create a sibling `layout.tsx` in the same directory:

```ts
// src/app/example/layout.tsx
import type { Metadata } from "next";
export const metadata: Metadata = {
    title: "Page Title | Athayog Living",
    description: "...",
    alternates: { canonical: "https://athayogliving.com/example" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
```

### Blog posts (dynamic Prismic content)

```tsx
export async function generateMetadata({ params }): Promise<Metadata> {
	const client = createClient();
	const page = await client.getByUID("blog_post", uid).catch(() => notFound());
	return {
		title: page.data.meta_title || prismic.asText(page.data.title),
		description: page.data.meta_description,
		openGraph: {
			title: page.data.meta_title || undefined,
			images: page.data.meta_image?.url ? [{ url: page.data.meta_image.url }] : [],
		},
	};
}
```

### `<main>` landmark

Every page **must** wrap its content in a `<main>` tag (not a `<>` fragment). This is critical for accessibility and SEO.

### `<h1>` — one per page

Every page must have exactly one `<h1>`. Pages that start with `<h2>` as their top heading need the `<h2>` changed to `<h1>`. Pages with no heading at all should add a visually-hidden `<h1>` for screen readers.

### JSON-LD structured data

| Page                   | Schema type                                 | Where                                        |
| ---------------------- | ------------------------------------------- | -------------------------------------------- |
| Home                   | `LocalBusiness` + `EducationalOrganization` | Inline in page.tsx, before `</main>`         |
| Blog posts             | `BlogPosting`                               | Inline in [uid]/page.tsx, after `</article>` |
| Service pages (future) | `Service` or `Product`                      | Inline before `</main>`                      |

### Static SEO files

| File                          | Purpose                                 | Rules                                                                    |
| ----------------------------- | --------------------------------------- | ------------------------------------------------------------------------ |
| `src/app/opengraph-image.tsx` | OG image via `next/og` (Edge, 1200×630) | No editing needed                                                        |
| `src/app/robots.ts`           | Crawler rules                           | Disallow: `/login`, `/account`, `/payment-success`, `/athayog-app/*`     |
| `src/app/sitemap.ts`          | URL listing                             | Add new pages to `indexedPages` array; remove pages that no longer exist |
| `public/manifest.json`        | PWA manifest                            | Update `name`/`short_name` when branding changes                         |

### Page-specific metadata checklist

When creating a new page, verify:

- [ ] `export const metadata` with `title`, `description`, `alternates.canonical`
- [ ] Content wrapped in `<main>` landmark
- [ ] Exactly one `<h1>` per page
- [ ] Added to `sitemap.ts` `indexedPages` array
- [ ] JSON-LD structured data if applicable (service pages, blog posts)
- [ ] Image alt text on all `<Image>` components
- [ ] Running `npm run build` to verify zero errors

### SEO checklist for new pages

When creating a new page, verify:

- [ ] `export const metadata` with title, description, alternates.canonical
- [ ] Content wrapped in `<main>` landmark (not `<>`)
- [ ] Exactly one `<h1>` per page
- [ ] Added to `sitemap.ts` `indexedPages` array
- [ ] JSON-LD structured data if applicable (service pages, blog posts)
- [ ] Image alt text on all `<Image>` components

---

## Testing

- **Vitest v4** with jsdom for unit/integration tests. **Testing Library v16** for component rendering.
- `npm test` — runs all tests once. `npm run test:watch` — watch mode.
- `npm run build` runs tests as a pre-build gate (`vitest run && next build`).
- **Test files** live in `__tests__/` directories alongside the code they test: `src/lib/forms/__tests__/`, `src/components/forms/__tests__/`, `src/app/api/submit-form/__tests__/`.
- **No E2E yet** — Playwright planned for critical flows (login, form submission, blog browsing).
- `vitest.config.ts` uses `@vitejs/plugin-react`, `jsdom` environment, and `@` path aliases matching Next.js.
- **When adding images**, write a test for non-empty `alt` + LCP image `priority` (pattern: `src/app/about-us/__tests__/page.test.tsx`).

## Project Context

- **Legacy project**: `/home/harsimransinghbarki/Projects/Work/Athayog` — Next.js + Prismic + MUI. Reference for content, routes, and features. Do NOT copy MUI or Prismic patterns.
- **HTML mockups**: `/home/harsimransinghbarki/Projects/Work/Athayog/DELETE/` — 9 HTML files for design reference.
- **Logo**: `public/Logo.png` used in Header.
- **Radix UI** for navigation (`@radix-ui/react-dropdown-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-collapsible`).
- **No external CSS framework** — pure CSS custom properties + modules.
- **JSON-LD structured data**: skip for now, add later.
