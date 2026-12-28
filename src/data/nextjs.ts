import type { SubjectData } from '../types/exam';

export const nextjsData: SubjectData = {
  "id": "nextjs",
  "mcqs": [
    {
      "id": "njs-mcq-1",
      "number": 1,
      "topic": "Foundations",
      "question": "Next.js is a framework built on top of which library?",
      "options": [
        {
          "label": "A",
          "text": "React"
        },
        {
          "label": "B",
          "text": "Vue"
        },
        {
          "label": "C",
          "text": "Svelte"
        },
        {
          "label": "D",
          "text": "Angular"
        }
      ],
      "correctIndex": 0,
      "explanation": "Next.js is a full-stack React framework built on top of the React UI library.",
      "memoryTip": "React = UI library (bricks); Next.js = full-stack React framework (house blueprint)."
    },
    {
      "id": "njs-mcq-2",
      "number": 2,
      "topic": "Foundations",
      "question": "What is the main SEO problem of a traditional React single-page application (SPA)?",
      "options": [
        {
          "label": "A",
          "text": "It cannot use JavaScript"
        },
        {
          "label": "B",
          "text": "It cannot run in the browser"
        },
        {
          "label": "C",
          "text": "It cannot use components"
        },
        {
          "label": "D",
          "text": "The first HTML sent to the browser is almost empty"
        }
      ],
      "correctIndex": 3,
      "explanation": "A traditional React SPA sends an almost empty HTML shell, so crawlers wait for JS execution before seeing content.",
      "memoryTip": "SPA sends an empty <div id=\"root\"></div> first; Next.js sends real pre-rendered HTML."
    },
    {
      "id": "njs-mcq-3",
      "number": 3,
      "topic": "Foundations",
      "question": "Which of the following is **not** a built-in feature of Next.js?",
      "options": [
        {
          "label": "A",
          "text": "A built-in database"
        },
        {
          "label": "B",
          "text": "File-based routing"
        },
        {
          "label": "C",
          "text": "Server-side rendering"
        },
        {
          "label": "D",
          "text": "Image optimization"
        }
      ],
      "correctIndex": 0,
      "explanation": "Next.js provides routing, rendering, and APIs, but does not bundle a database—you connect Postgres/MongoDB separately.",
      "memoryTip": "Next.js gives routing, SSR, APIs, and image optimization—you bring your own DB (MongoDB/Postgres)."
    },
    {
      "id": "njs-mcq-4",
      "number": 4,
      "topic": "Foundations",
      "question": "Which command creates a new Next.js project?",
      "options": [
        {
          "label": "A",
          "text": "`npx next new`"
        },
        {
          "label": "B",
          "text": "`npm install next-app`"
        },
        {
          "label": "C",
          "text": "`npx create-next-app@latest`"
        },
        {
          "label": "D",
          "text": "`npm create react-next`"
        }
      ],
      "correctIndex": 2,
      "explanation": "npx create-next-app@latest scaffolds a fresh Next.js project with App Router and TypeScript.",
      "memoryTip": "Think 'create-next-app@latest' via npx—no global install needed."
    },
    {
      "id": "njs-mcq-5",
      "number": 5,
      "topic": "Foundations",
      "question": "Which command starts the Next.js development server?",
      "options": [
        {
          "label": "A",
          "text": "`npm run build`"
        },
        {
          "label": "B",
          "text": "`npm run dev`"
        },
        {
          "label": "C",
          "text": "`npm start`"
        },
        {
          "label": "D",
          "text": "`npm run serve`"
        }
      ],
      "correctIndex": 1,
      "explanation": "npm run dev runs `next dev` (powered by Turbopack by default in Next.js 16) with Fast Refresh on localhost.",
      "memoryTip": "dev = develop locally, build = compile for prod, start = run the production build."
    },
    {
      "id": "njs-mcq-6",
      "number": 6,
      "topic": "Foundations",
      "question": "On which port does the Next.js development server run by default?",
      "options": [
        {
          "label": "A",
          "text": "5173"
        },
        {
          "label": "B",
          "text": "4200"
        },
        {
          "label": "C",
          "text": "3000"
        },
        {
          "label": "D",
          "text": "8080"
        }
      ],
      "correctIndex": 2,
      "explanation": "Next.js dev server runs on http://localhost:3000 by default.",
      "memoryTip": "Next.js defaults to port 3000 (Vite uses 5173, Angular uses 4200)."
    },
    {
      "id": "njs-mcq-7",
      "number": 7,
      "topic": "Foundations",
      "question": "Which command creates an optimized production build of a Next.js app?",
      "options": [
        {
          "label": "A",
          "text": "`npm run prod`"
        },
        {
          "label": "B",
          "text": "`npm run build`"
        },
        {
          "label": "C",
          "text": "`npm run dev`"
        },
        {
          "label": "D",
          "text": "`npm run compile`"
        }
      ],
      "correctIndex": 1,
      "explanation": "npm run build compiles and optimizes the app for production.",
      "memoryTip": "Always run `npm run build` before `npm start` when deploying to production."
    },
    {
      "id": "njs-mcq-8",
      "number": 8,
      "topic": "Foundations",
      "question": "Which folder is used to serve static files such as images and the favicon?",
      "options": [
        {
          "label": "A",
          "text": "`public/`"
        },
        {
          "label": "B",
          "text": "`assets/`"
        },
        {
          "label": "C",
          "text": "`static/`"
        },
        {
          "label": "D",
          "text": "`src/`"
        }
      ],
      "correctIndex": 0,
      "explanation": "The public/ folder holds static assets served directly without bundling.",
      "memoryTip": "Static files live in `public/`—never in `assets/` or `static/`."
    },
    {
      "id": "njs-mcq-9",
      "number": 9,
      "topic": "Foundations",
      "question": "A file stored at `public/logo.png` is accessed in the browser at:",
      "options": [
        {
          "label": "A",
          "text": "`/public/logo.png`"
        },
        {
          "label": "B",
          "text": "`/assets/logo.png`"
        },
        {
          "label": "C",
          "text": "`/static/logo.png`"
        },
        {
          "label": "D",
          "text": "`/logo.png`"
        }
      ],
      "correctIndex": 3,
      "explanation": "Files inside public/ map directly to the root path /, so public/logo.png is served at /logo.png.",
      "memoryTip": "Drop the word `public` from the URL: `public/logo.png` -> `/logo.png`."
    },
    {
      "id": "njs-mcq-10",
      "number": 10,
      "topic": "Foundations",
      "question": "Which file is used to configure Next.js settings for a project?",
      "options": [
        {
          "label": "A",
          "text": "`next.config.ts`"
        },
        {
          "label": "B",
          "text": "`package.json`"
        },
        {
          "label": "C",
          "text": "`.env.local`"
        },
        {
          "label": "D",
          "text": "`tsconfig.json`"
        }
      ],
      "correctIndex": 0,
      "explanation": "next.config.ts (natively supported in Next.js 15/16) configures images, redirects, headers, and compiler/caching options.",
      "memoryTip": "Project behavior = `next.config.ts`; secrets = `.env.local`; TypeScript rules = `tsconfig.json`."
    },
    {
      "id": "njs-mcq-11",
      "number": 11,
      "topic": "Foundations",
      "question": "Where are environment variables for local development usually stored?",
      "options": [
        {
          "label": "A",
          "text": "`tsconfig.json`"
        },
        {
          "label": "B",
          "text": "`next.config.ts`"
        },
        {
          "label": "C",
          "text": "`.env.local`"
        },
        {
          "label": "D",
          "text": "`package.json`"
        }
      ],
      "correctIndex": 2,
      "explanation": ".env.local stores local environment variables and secrets (ignored by Git by default).",
      "memoryTip": "`.env.local` is gitignored by default—the standard home for local secrets and DB URIs."
    },
    {
      "id": "njs-mcq-12",
      "number": 12,
      "topic": "Foundations",
      "question": "Which environment variable should remain server-only?",
      "options": [
        {
          "label": "A",
          "text": "`NEXT_PUBLIC_DATABASE_URL`"
        },
        {
          "label": "B",
          "text": "`NEXT_PUBLIC_API_KEY`"
        },
        {
          "label": "C",
          "text": "`NEXT_PUBLIC_API_URL`"
        },
        {
          "label": "D",
          "text": "`DATABASE_URL`"
        }
      ],
      "correctIndex": 3,
      "explanation": "Variables without NEXT_PUBLIC_ (like DATABASE_URL) stay private on the server and are never exposed to the browser.",
      "memoryTip": "Rule of thumb: NO `NEXT_PUBLIC_` prefix = stays private on the server; WITH `NEXT_PUBLIC_` = inlined into browser JS."
    },
    {
      "id": "njs-mcq-13",
      "number": 13,
      "topic": "Foundations",
      "question": "Which folder name creates a dynamic route for a product page such as `/products/101`?",
      "options": [
        {
          "label": "A",
          "text": "`products/{id}`"
        },
        {
          "label": "B",
          "text": "`products/(id)`"
        },
        {
          "label": "C",
          "text": "`products/:id`"
        },
        {
          "label": "D",
          "text": "`products/[id]`"
        }
      ],
      "correctIndex": 3,
      "explanation": "Square brackets [id] inside products/ create a dynamic segment matching /products/101.",
      "memoryTip": "Next.js uses `[id]` square brackets for dynamic folders (not Express `:id` or `{id}`)."
    },
    {
      "id": "njs-mcq-14",
      "number": 14,
      "topic": "Foundations",
      "question": "Which file makes a route segment publicly accessible as a page?",
      "options": [
        {
          "label": "A",
          "text": "`loading.tsx`"
        },
        {
          "label": "B",
          "text": "`page.tsx`"
        },
        {
          "label": "C",
          "text": "`layout.tsx`"
        },
        {
          "label": "D",
          "text": "`template.tsx`"
        }
      ],
      "correctIndex": 1,
      "explanation": "A folder only becomes a publicly reachable URL route when it contains a page.tsx (or page.js) file.",
      "memoryTip": "No `page.tsx` (or `route.ts`) inside a folder = private folder, NOT a public URL."
    },
    {
      "id": "njs-mcq-15",
      "number": 15,
      "topic": "Foundations",
      "question": "The file `app/about/page.tsx` is shown at which URL?",
      "options": [
        {
          "label": "A",
          "text": "`/pages/about`"
        },
        {
          "label": "B",
          "text": "`/about`"
        },
        {
          "label": "C",
          "text": "`/app/about`"
        },
        {
          "label": "D",
          "text": "`/about/page`"
        }
      ],
      "correctIndex": 1,
      "explanation": "In the App Router, folder paths under app/ map directly to URLs: app/about/page.tsx → /about.",
      "memoryTip": "Drop `app/` and `page.tsx`: `app/about/page.tsx` -> `/about`."
    },
    {
      "id": "njs-mcq-16",
      "number": 16,
      "topic": "Foundations",
      "question": "What is the syntax of a catch-all route segment?",
      "options": [
        {
          "label": "A",
          "text": "`@slug`"
        },
        {
          "label": "B",
          "text": "`(slug)`"
        },
        {
          "label": "C",
          "text": "`[slug]`"
        },
        {
          "label": "D",
          "text": "`[...slug]`"
        }
      ],
      "correctIndex": 3,
      "explanation": "[...slug] catches one or more URL segments into an array.",
      "memoryTip": "Three dots inside single brackets `[...slug]` = spread/catch 1 or more URL segments."
    },
    {
      "id": "njs-mcq-17",
      "number": 17,
      "topic": "Foundations",
      "question": "What is the syntax of an optional catch-all route segment?",
      "options": [
        {
          "label": "A",
          "text": "`[slug?]`"
        },
        {
          "label": "B",
          "text": "`((slug))`"
        },
        {
          "label": "C",
          "text": "`[[...slug]]`"
        },
        {
          "label": "D",
          "text": "`[...slug]`"
        }
      ],
      "correctIndex": 2,
      "explanation": "Double brackets [[...slug]] make the catch-all segment optional (matches zero or more segments).",
      "memoryTip": "Double brackets `[[...slug]]` = optional (0 or more segments, includes the base route)."
    },
    {
      "id": "njs-mcq-18",
      "number": 18,
      "topic": "Foundations",
      "question": "Which URL is matched by `app/docs/[[...slug]]/page.tsx` but **not** by `app/docs/[...slug]/page.tsx`?",
      "options": [
        {
          "label": "A",
          "text": "`/docs`"
        },
        {
          "label": "B",
          "text": "`/docs/a/b/c`"
        },
        {
          "label": "C",
          "text": "`/docs/intro`"
        },
        {
          "label": "D",
          "text": "`/docs/intro/setup`"
        }
      ],
      "correctIndex": 0,
      "explanation": "Optional catch-all [[...slug]] matches the base /docs path as well, whereas [...slug] requires at least 1 segment.",
      "memoryTip": "Double brackets = base path works too (`/docs` gives `slug = undefined`)."
    },
    {
      "id": "njs-mcq-19",
      "number": 19,
      "topic": "Foundations",
      "question": "For the URL `/shop/a/b/c` and the route `app/shop/[...slug]/page.tsx`, what is the value of `slug`?",
      "options": [
        {
          "label": "A",
          "text": "`[\"shop\", \"a\", \"b\", \"c\"]`"
        },
        {
          "label": "B",
          "text": "`\"c\"`"
        },
        {
          "label": "C",
          "text": "`\"a/b/c\"`"
        },
        {
          "label": "D",
          "text": "`[\"a\", \"b\", \"c\"]`"
        }
      ],
      "correctIndex": 3,
      "explanation": "For /shop/a/b/c, [...slug] captures all three segments as the array ['a', 'b', 'c'].",
      "memoryTip": "The static parent folder (`shop`) is excluded—`slug` only captures the dynamic tail `['a', 'b', 'c']`."
    },
    {
      "id": "njs-mcq-20",
      "number": 20,
      "topic": "Foundations",
      "question": "Which route matches `/docs/react/hooks`?",
      "options": [
        {
          "label": "A",
          "text": "`app/docs/react/page.tsx`"
        },
        {
          "label": "B",
          "text": "`app/docs/[slug]/page.tsx`"
        },
        {
          "label": "C",
          "text": "`app/docs/page.tsx`"
        },
        {
          "label": "D",
          "text": "`app/docs/[...slug]/page.tsx`"
        }
      ],
      "correctIndex": 3,
      "explanation": "app/docs/[...slug]/page.tsx catches multi-segment paths under /docs/ like /docs/react/hooks.",
      "memoryTip": "Single `[slug]` matches only 1 segment (`/docs/react`); multi-segment `/docs/react/hooks` needs `[...slug]`."
    },
    {
      "id": "njs-mcq-21",
      "number": 21,
      "topic": "Foundations",
      "question": "What is the syntax of a route group?",
      "options": [
        {
          "label": "A",
          "text": "`@marketing`"
        },
        {
          "label": "B",
          "text": "`(marketing)`"
        },
        {
          "label": "C",
          "text": "`[marketing]`"
        },
        {
          "label": "D",
          "text": "`_marketing`"
        }
      ],
      "correctIndex": 1,
      "explanation": "Folder names wrapped in parentheses like (marketing) define route groups.",
      "memoryTip": "Parentheses `(group)` = invisible in URL; `[id]` = dynamic; `@slot` = parallel route; `_folder` = private."
    },
    {
      "id": "njs-mcq-22",
      "number": 22,
      "topic": "Foundations",
      "question": "What is the main purpose of a route group?",
      "options": [
        {
          "label": "A",
          "text": "To create a dynamic segment"
        },
        {
          "label": "B",
          "text": "To hide pages from search engines"
        },
        {
          "label": "C",
          "text": "To organize routes without changing the URL"
        },
        {
          "label": "D",
          "text": "To create a parallel route slot"
        }
      ],
      "correctIndex": 2,
      "explanation": "Route groups organize files and share layouts without adding the folder name to the URL.",
      "memoryTip": "Think of parentheses `(like a side note)`—skipped when reading the URL aloud."
    },
    {
      "id": "njs-mcq-23",
      "number": 23,
      "topic": "Foundations",
      "question": "A project has the file `app/(shop)/cart/page.tsx`. At which URL is this page shown?",
      "options": [
        {
          "label": "A",
          "text": "`/(shop)/cart`"
        },
        {
          "label": "B",
          "text": "`/shop`"
        },
        {
          "label": "C",
          "text": "`/cart`"
        },
        {
          "label": "D",
          "text": "`/shop/cart`"
        }
      ],
      "correctIndex": 2,
      "explanation": "The (shop) group name is omitted from the URL, so app/(shop)/cart/page.tsx serves at /cart.",
      "memoryTip": "Erase every `(parenthesized)` segment to get the URL: `app/(shop)/cart/page.tsx` -> `/cart`."
    },
    {
      "id": "njs-mcq-24",
      "number": 24,
      "topic": "Foundations",
      "question": "Which component is used for client-side navigation between pages?",
      "options": [
        {
          "label": "A",
          "text": "`<Navigate>`"
        },
        {
          "label": "B",
          "text": "`<a>`"
        },
        {
          "label": "C",
          "text": "`<Route>`"
        },
        {
          "label": "D",
          "text": "`<Link>`"
        }
      ],
      "correctIndex": 3,
      "explanation": "<Link> performs fast client-side navigation and prefetches routes without reloading the page.",
      "memoryTip": "Internal links = `<Link>` (no reload + prefetch); external websites = standard `<a>`."
    },
    {
      "id": "njs-mcq-25",
      "number": 25,
      "topic": "Foundations",
      "question": "The `<Link>` component is imported from:",
      "options": [
        {
          "label": "A",
          "text": "`next/router`"
        },
        {
          "label": "B",
          "text": "`next/link`"
        },
        {
          "label": "C",
          "text": "`react-router-dom`"
        },
        {
          "label": "D",
          "text": "`next/navigation`"
        }
      ],
      "correctIndex": 1,
      "explanation": "Next.js's Link component is imported from 'next/link'.",
      "memoryTip": "Watch the import trap: `<Link>` is from `next/link`, while `useRouter`/`usePathname` are from `next/navigation`."
    },
    {
      "id": "njs-mcq-26",
      "number": 26,
      "topic": "Foundations",
      "question": "Which `useRouter()` method navigates without adding a history entry?",
      "options": [
        {
          "label": "A",
          "text": "`router.back()`"
        },
        {
          "label": "B",
          "text": "`router.refresh()`"
        },
        {
          "label": "C",
          "text": "`router.push()`"
        },
        {
          "label": "D",
          "text": "`router.replace()`"
        }
      ],
      "correctIndex": 3,
      "explanation": "router.replace() navigates to a new URL while replacing the current browser history entry.",
      "memoryTip": "`push()` adds to Back history; `replace()` overwrites current entry (great after login redirects)."
    },
    {
      "id": "njs-mcq-27",
      "number": 27,
      "topic": "Foundations",
      "question": "Which hook reads the current URL path in an App Router Client Component?",
      "options": [
        {
          "label": "A",
          "text": "`useSearchParams()`"
        },
        {
          "label": "B",
          "text": "`useRouter()`"
        },
        {
          "label": "C",
          "text": "`usePathname()`"
        },
        {
          "label": "D",
          "text": "`useParams()`"
        }
      ],
      "correctIndex": 2,
      "explanation": "usePathname() (from next/navigation) returns the active URL pathname in Client Components.",
      "memoryTip": "Path = `usePathname()`, query string = `useSearchParams()`, dynamic brackets = `useParams()` (all from `next/navigation`)."
    },
    {
      "id": "njs-mcq-28",
      "number": 28,
      "topic": "Foundations",
      "question": "Which file is required in every App Router project and must contain the `<html>` and `<body>` tags?",
      "options": [
        {
          "label": "A",
          "text": "`app/layout.tsx`"
        },
        {
          "label": "B",
          "text": "`app/page.tsx`"
        },
        {
          "label": "C",
          "text": "`pages/_document.tsx`"
        },
        {
          "label": "D",
          "text": "`app/template.tsx`"
        }
      ],
      "correctIndex": 0,
      "explanation": "app/layout.tsx is the required Root Layout that wraps the whole app with <html> and <body>.",
      "memoryTip": "App Router replaces `pages/_document.tsx` with the mandatory root `app/layout.tsx` containing `<html>` and `<body>`."
    },
    {
      "id": "njs-mcq-29",
      "number": 29,
      "topic": "Foundations",
      "question": "Which prop does a layout receive to render the page or nested layout inside it?",
      "options": [
        {
          "label": "A",
          "text": "`page`"
        },
        {
          "label": "B",
          "text": "`children`"
        },
        {
          "label": "C",
          "text": "`content`"
        },
        {
          "label": "D",
          "text": "`slot`"
        }
      ],
      "correctIndex": 1,
      "explanation": "Every layout receives the children prop representing the active page or nested child layout.",
      "memoryTip": "Every `layout.tsx` is a wrapper component that renders `{children}` (plus named props for `@slots`)."
    },
    {
      "id": "njs-mcq-30",
      "number": 30,
      "topic": "Foundations",
      "question": "When a user moves between two pages that share a layout, the layout:",
      "options": [
        {
          "label": "A",
          "text": "Loses all its state"
        },
        {
          "label": "B",
          "text": "Is fully reloaded from the server"
        },
        {
          "label": "C",
          "text": "Keeps its state and is not re-mounted"
        },
        {
          "label": "D",
          "text": "Is unmounted and mounted again"
        }
      ],
      "correctIndex": 2,
      "explanation": "Layouts persist across sibling/child navigations, preserving DOM and React state without re-mounting.",
      "memoryTip": "Layout = Lasts (persists state across child navigations); Template = Temporary (remounts every time)."
    },
    {
      "id": "njs-mcq-31",
      "number": 31,
      "topic": "Foundations",
      "question": "Which file is similar to a layout but is re-mounted on every navigation?",
      "options": [
        {
          "label": "A",
          "text": "`template.tsx`"
        },
        {
          "label": "B",
          "text": "`page.tsx`"
        },
        {
          "label": "C",
          "text": "`default.tsx`"
        },
        {
          "label": "D",
          "text": "`layout.tsx`"
        }
      ],
      "correctIndex": 0,
      "explanation": "template.tsx wraps child routes like layout.tsx, but creates a fresh instance and re-mounts on every navigation.",
      "memoryTip": "Remember 'L = Lasts (`layout.tsx`), T = Fresh Take (`template.tsx` remounts on every navigation)'."
    },
    {
      "id": "njs-mcq-32",
      "number": 32,
      "topic": "Foundations",
      "question": "Where should a layout that applies only to the `/dashboard` section be created?",
      "options": [
        {
          "label": "A",
          "text": "`app/dashboard/page.tsx`"
        },
        {
          "label": "B",
          "text": "`app/dashboard/layout.tsx`"
        },
        {
          "label": "C",
          "text": "`app/layout.tsx`"
        },
        {
          "label": "D",
          "text": "`app/layouts/dashboard.tsx`"
        }
      ],
      "correctIndex": 1,
      "explanation": "Placing layout.tsx inside app/dashboard/ scopes that nested layout to /dashboard routes only.",
      "memoryTip": "Nested layouts live directly inside the segment folder they wrap: `app/dashboard/layout.tsx`."
    },
    {
      "id": "njs-mcq-33",
      "number": 33,
      "topic": "Foundations",
      "question": "In the App Router, components are by default:",
      "options": [
        {
          "label": "A",
          "text": "Web Components"
        },
        {
          "label": "B",
          "text": "Client Components"
        },
        {
          "label": "C",
          "text": "Server Components"
        },
        {
          "label": "D",
          "text": "Static HTML only"
        }
      ],
      "correctIndex": 2,
      "explanation": "All components inside app/ are Server Components by default unless marked with 'use client'.",
      "memoryTip": "App Router = Server-first by default; opt into the browser only with `'use client'`."
    },
    {
      "id": "njs-mcq-34",
      "number": 34,
      "topic": "Foundations",
      "question": "Which directive must be written at the top of a file to make it a Client Component?",
      "options": [
        {
          "label": "A",
          "text": "`\"use client\"`"
        },
        {
          "label": "B",
          "text": "`\"use strict\"`"
        },
        {
          "label": "C",
          "text": "`\"use browser\"`"
        },
        {
          "label": "D",
          "text": "`\"use server\"`"
        }
      ],
      "correctIndex": 0,
      "explanation": "Adding 'use client' at the top of a file marks it as a Client Component.",
      "memoryTip": "`'use client'` must be on line 1 (above all imports) to mark the client boundary."
    },
    {
      "id": "njs-mcq-35",
      "number": 35,
      "topic": "Foundations",
      "question": "Which of these can be used **only** in a Client Component?",
      "options": [
        {
          "label": "A",
          "text": "Importing another component"
        },
        {
          "label": "B",
          "text": "`useState`"
        },
        {
          "label": "C",
          "text": "`fetch()`"
        },
        {
          "label": "D",
          "text": "Returning JSX"
        }
      ],
      "correctIndex": 1,
      "explanation": "React state/effect hooks (useState, useEffect) only run in the browser inside Client Components.",
      "memoryTip": "Hooks (`useState`, `useEffect`), browser APIs (`window`), and event handlers (`onClick`) require `'use client'`."
    },
    {
      "id": "njs-mcq-36",
      "number": 36,
      "topic": "Foundations",
      "question": "Which of these is allowed in a Server Component but **not** in a Client Component?",
      "options": [
        {
          "label": "A",
          "text": "Making the component `async` and using `await` to fetch data"
        },
        {
          "label": "B",
          "text": "Using an `onClick` handler"
        },
        {
          "label": "C",
          "text": "Using `useState`"
        },
        {
          "label": "D",
          "text": "Using `useEffect`"
        }
      ],
      "correctIndex": 0,
      "explanation": "Server Components can be async functions that await database or API calls directly on the server.",
      "memoryTip": "Only Server Components can be `export default async function Page()` with direct `await`."
    },
    {
      "id": "njs-mcq-37",
      "number": 37,
      "topic": "Foundations",
      "question": "What is a main benefit of Server Components?",
      "options": [
        {
          "label": "A",
          "text": "Less JavaScript is sent to the browser"
        },
        {
          "label": "B",
          "text": "They can handle click events"
        },
        {
          "label": "C",
          "text": "They can use `useState`"
        },
        {
          "label": "D",
          "text": "They can access `window`"
        }
      ],
      "correctIndex": 0,
      "explanation": "Server Components run on the server and don't ship their JS code to the browser, reducing bundle size.",
      "memoryTip": "Server Component code stays on the server -> zero component JS shipped to the browser."
    },
    {
      "id": "njs-mcq-38",
      "number": 38,
      "topic": "Foundations",
      "question": "Which type of component can safely use secret API keys and access the database directly?",
      "options": [
        {
          "label": "A",
          "text": "Client Component"
        },
        {
          "label": "B",
          "text": "Neither"
        },
        {
          "label": "C",
          "text": "Server Component"
        },
        {
          "label": "D",
          "text": "Both, with no difference"
        }
      ],
      "correctIndex": 2,
      "explanation": "Server Components never run in the browser, so DB queries and private API keys stay safe.",
      "memoryTip": "Secrets & DB drivers belong strictly in Server Components, Server Actions, or Route Handlers—never Client Components."
    },
    {
      "id": "njs-mcq-39",
      "number": 39,
      "topic": "Foundations",
      "question": "When a file has `\"use client\"`, the components it imports:",
      "options": [
        {
          "label": "A",
          "text": "Stay Server Components"
        },
        {
          "label": "B",
          "text": "Also become part of the client bundle"
        },
        {
          "label": "C",
          "text": "Cause a build error"
        },
        {
          "label": "D",
          "text": "Are ignored"
        }
      ],
      "correctIndex": 1,
      "explanation": "Any component imported into a 'use client' file becomes part of the client JS bundle automatically.",
      "memoryTip": "`'use client'` is a boundary: everything imported inside that file automatically enters the client bundle."
    },
    {
      "id": "njs-mcq-40",
      "number": 40,
      "topic": "Foundations",
      "question": "Which value can be passed as a serializable prop from a Server Component to a Client Component?",
      "options": [
        {
          "label": "A",
          "text": "A server function"
        },
        {
          "label": "B",
          "text": "A live database connection"
        },
        {
          "label": "C",
          "text": "A private API key string"
        },
        {
          "label": "D",
          "text": "A product object"
        }
      ],
      "correctIndex": 3,
      "explanation": "Plain serializable data (like a product object) safely crosses the Server-to-Client boundary; never pass DB connections, plain JS functions (non-Server-Actions), or secret API keys.",
      "memoryTip": "Server -> Client props must be React-serializable (plain objects, primitives, arrays, Dates) and non-secret."
    },
    {
      "id": "njs-mcq-41",
      "number": 41,
      "topic": "Foundations",
      "question": "How can a Server Component be rendered inside a Client Component?",
      "options": [
        {
          "label": "A",
          "text": "It is not possible in any way"
        },
        {
          "label": "B",
          "text": "By passing it as `children` or another prop"
        },
        {
          "label": "C",
          "text": "By using `useEffect`"
        },
        {
          "label": "D",
          "text": "By importing it directly inside the client file"
        }
      ],
      "correctIndex": 1,
      "explanation": "A Client Component can wrap a Server Component passed from a parent Server Component via the children prop.",
      "memoryTip": "Don't import a Server Component inside `'use client'`—pass it as `{children}` from a Server parent (donut pattern)."
    },
    {
      "id": "njs-mcq-42",
      "number": 42,
      "topic": "Foundations",
      "question": "A page fetches product data on the server, but only its cart button needs interaction. What is the best approach?",
      "options": [
        {
          "label": "A",
          "text": "Make the entire page a Client Component"
        },
        {
          "label": "B",
          "text": "Make every component a Client Component and fetch data on the server"
        },
        {
          "label": "C",
          "text": "Move all data fetching to the browser and render the component on the server"
        },
        {
          "label": "D",
          "text": "Keep the page on the server and the button on the client"
        }
      ],
      "correctIndex": 3,
      "explanation": "Keep data fetching on the server and push 'use client' down to just the small interactive leaf button.",
      "memoryTip": "Push `'use client'` down to the smallest interactive leaf (the button), keeping data fetching on the server."
    },
    {
      "id": "njs-mcq-43",
      "number": 43,
      "topic": "Foundations",
      "question": "Which special file shows a fallback UI while a route segment is loading?",
      "options": [
        {
          "label": "A",
          "text": "`suspense.tsx`"
        },
        {
          "label": "B",
          "text": "`loading.tsx`"
        },
        {
          "label": "C",
          "text": "`pending.tsx`"
        },
        {
          "label": "D",
          "text": "`fallback.tsx`"
        }
      ],
      "correctIndex": 1,
      "explanation": "loading.tsx shows an automatic fallback UI while the route's Server Component is loading.",
      "memoryTip": "Exact filename: `loading.tsx` (not `pending.tsx` or `suspense.tsx`)."
    },
    {
      "id": "njs-mcq-44",
      "number": 44,
      "topic": "Foundations",
      "question": "Which function is called inside a Server Component to show the 404 page when data is not found?",
      "options": [
        {
          "label": "A",
          "text": "`error()`"
        },
        {
          "label": "B",
          "text": "`throw404()`"
        },
        {
          "label": "C",
          "text": "`notFound()`"
        },
        {
          "label": "D",
          "text": "`redirect()`"
        }
      ],
      "correctIndex": 2,
      "explanation": "Calling notFound() from 'next/navigation' halts rendering and displays the nearest not-found.tsx UI with HTTP 404.",
      "memoryTip": "Function `notFound()` (from `next/navigation`) triggers file `not-found.tsx`."
    },
    {
      "id": "njs-mcq-45",
      "number": 45,
      "topic": "Foundations",
      "question": "A product request returns a non-OK response because the product does not exist. What is the recommended way to handle it?",
      "options": [
        {
          "label": "A",
          "text": "Display `loading.tsx` until the request succeeds"
        },
        {
          "label": "B",
          "text": "Return an empty product object and render the page"
        },
        {
          "label": "C",
          "text": "Call `notFound()` to display the nearest `not-found.tsx` UI"
        },
        {
          "label": "D",
          "text": "Throw an error so `error.tsx` handles the missing product"
        }
      ],
      "correctIndex": 2,
      "explanation": "Using notFound() renders a clean 404 UI with proper 404 HTTP status when a record doesn't exist.",
      "memoryTip": "Missing record = `notFound()` (404); unexpected crash/network outage = `error.tsx` (500)."
    },
    {
      "id": "njs-mcq-46",
      "number": 46,
      "topic": "Foundations",
      "question": "The `error.tsx` file must be a:",
      "options": [
        {
          "label": "A",
          "text": "Server Component"
        },
        {
          "label": "B",
          "text": "Route Handler"
        },
        {
          "label": "C",
          "text": "`async` component"
        },
        {
          "label": "D",
          "text": "Client Component"
        }
      ],
      "correctIndex": 3,
      "explanation": "React Error Boundaries require client-side state/handlers, so error.tsx must have 'use client'.",
      "memoryTip": "Trap alert: `error.tsx` (and `global-error.tsx`) MUST start with `'use client'`."
    },
    {
      "id": "njs-mcq-47",
      "number": 47,
      "topic": "Foundations",
      "question": "Which props does an `error.tsx` component receive?",
      "options": [
        {
          "label": "A",
          "text": "`error` and `reset`"
        },
        {
          "label": "B",
          "text": "`children` and `slot`"
        },
        {
          "label": "C",
          "text": "`request` and `response`"
        },
        {
          "label": "D",
          "text": "`params` and `searchParams`"
        }
      ],
      "correctIndex": 0,
      "explanation": "Next.js passes { error, reset } props to error.tsx so you can show the error and retry.",
      "memoryTip": "`error.tsx` gets `{ error, reset }`: display `error.message` and attach `reset` to a 'Try again' button."
    },
    {
      "id": "njs-mcq-48",
      "number": 48,
      "topic": "Foundations",
      "question": "What does the `reset()` function in `error.tsx` do?",
      "options": [
        {
          "label": "A",
          "text": "Logs the user out"
        },
        {
          "label": "B",
          "text": "Reloads the whole browser window"
        },
        {
          "label": "C",
          "text": "Tries to render the route segment again"
        },
        {
          "label": "D",
          "text": "Clears all cached data"
        }
      ],
      "correctIndex": 2,
      "explanation": "Calling reset() attempts to re-render the failed route segment to recover from transient errors.",
      "memoryTip": "`reset()` re-renders only the failed route segment—no full browser reload needed."
    },
    {
      "id": "njs-mcq-49",
      "number": 49,
      "topic": "Foundations",
      "question": "An `error.tsx` file is placed inside `app/dashboard/`. Which errors does it catch?",
      "options": [
        {
          "label": "A",
          "text": "Only errors in API routes"
        },
        {
          "label": "B",
          "text": "Errors in the whole application, including the root layout"
        },
        {
          "label": "C",
          "text": "Errors in the dashboard segment and its child segments"
        },
        {
          "label": "D",
          "text": "Only errors in the root layout"
        }
      ],
      "correctIndex": 2,
      "explanation": "error.tsx wraps page.tsx and nested child segments inside its folder (it does not catch errors thrown by layout.tsx at the same level).",
      "memoryTip": "Exam trap: `app/dashboard/error.tsx` catches `dashboard/page.tsx` & children, NOT `dashboard/layout.tsx`."
    },
    {
      "id": "njs-mcq-50",
      "number": 50,
      "topic": "Foundations",
      "question": "Which file handles errors that happen in the root layout?",
      "options": [
        {
          "label": "A",
          "text": "`error.tsx`"
        },
        {
          "label": "B",
          "text": "`root-error.tsx`"
        },
        {
          "label": "C",
          "text": "`not-found.tsx`"
        },
        {
          "label": "D",
          "text": "`global-error.tsx`"
        }
      ],
      "correctIndex": 3,
      "explanation": "global-error.tsx at the app/ root catches errors inside root layout.tsx; it must be a Client Component and render its own <html> and <body> tags.",
      "memoryTip": "`global-error.tsx` is the safety net for root `app/layout.tsx`—must include `'use client'`, `<html>`, and `<body>`."
    },
    {
      "id": "njs-mcq-51",
      "number": 51,
      "topic": "Foundations",
      "question": "`loading.tsx` works by wrapping the page in a React:",
      "options": [
        {
          "label": "A",
          "text": "Fragment"
        },
        {
          "label": "B",
          "text": "`<Suspense>` boundary"
        },
        {
          "label": "C",
          "text": "Context provider"
        },
        {
          "label": "D",
          "text": "Error boundary"
        }
      ],
      "correctIndex": 1,
      "explanation": "Next.js automatically wraps page.tsx inside a React <Suspense fallback={<Loading />}> boundary.",
      "memoryTip": "`loading.tsx` is literally syntactic sugar for `<Suspense fallback={<Loading />}><Page /></Suspense>`."
    },
    {
      "id": "njs-mcq-52",
      "number": 52,
      "topic": "Foundations",
      "question": "Which prop of `<Suspense>` sets the UI shown while content is loading?",
      "options": [
        {
          "label": "A",
          "text": "`fallback`"
        },
        {
          "label": "B",
          "text": "`placeholder`"
        },
        {
          "label": "C",
          "text": "`pending`"
        },
        {
          "label": "D",
          "text": "`loading`"
        }
      ],
      "correctIndex": 0,
      "explanation": "The fallback prop specifies the temporary skeleton or spinner shown while Suspense awaits children.",
      "memoryTip": "`<Suspense fallback={<Skeleton />}>`—remember the prop is `fallback`, never `loading` or `placeholder`."
    },
    {
      "id": "njs-mcq-53",
      "number": 53,
      "topic": "Foundations",
      "question": "A product page fetches reviews inside an `async` Server Component wrapped in `<Suspense>`. Product details are outside the boundary. What happens if reviews take longer to load?",
      "options": [
        {
          "label": "A",
          "text": "The entire page waits until reviews finish"
        },
        {
          "label": "B",
          "text": "The fallback appears while the product details render independently"
        },
        {
          "label": "C",
          "text": "The `loading.tsx` file automatically replaces only the reviews"
        },
        {
          "label": "D",
          "text": "The `error.tsx` fallback replaces the product details"
        }
      ],
      "correctIndex": 1,
      "explanation": "Wrapping only the slow component in <Suspense> streams the rest of the page immediately while showing fallback for reviews.",
      "memoryTip": "Granular `<Suspense>` enables streaming: fast parts render right away while slow widgets stream in."
    },
    {
      "id": "njs-mcq-54",
      "number": 54,
      "topic": "Foundations",
      "question": "How is data fetched in a Server Component?",
      "options": [
        {
          "label": "A",
          "text": "By making the component `async` and using `await`"
        },
        {
          "label": "B",
          "text": "By using `componentDidMount`"
        },
        {
          "label": "C",
          "text": "By using `useEffect`"
        },
        {
          "label": "D",
          "text": "By using `getInitialProps`"
        }
      ],
      "correctIndex": 0,
      "explanation": "Server Components can simply be declared async and call await fetch() directly inside the component body.",
      "memoryTip": "App Router Server Components replace `useEffect`/`getInitialProps` with plain `async`/`await`."
    },
    {
      "id": "njs-mcq-55",
      "number": 55,
      "topic": "Foundations",
      "question": "A page needs data from three independent APIs. Which method runs these requests in parallel and avoids a request waterfall?",
      "options": [
        {
          "label": "A",
          "text": "`useEffect()`"
        },
        {
          "label": "B",
          "text": "`setTimeout()`"
        },
        {
          "label": "C",
          "text": "Several `await` statements one after another"
        },
        {
          "label": "D",
          "text": "`Promise.all()`"
        }
      ],
      "correctIndex": 3,
      "explanation": "Promise.all([req1, req2, req3]) fires all independent fetches concurrently instead of one after another.",
      "memoryTip": "Sequential `await`s = slow waterfall; `Promise.all([a, b, c])` = parallel speed."
    },
    {
      "id": "njs-mcq-56",
      "number": 56,
      "topic": "Foundations",
      "question": "Which function is used to pre-render dynamic routes at build time?",
      "options": [
        {
          "label": "A",
          "text": "`revalidatePath`"
        },
        {
          "label": "B",
          "text": "`getServerSideProps`"
        },
        {
          "label": "C",
          "text": "`generateStaticParams`"
        },
        {
          "label": "D",
          "text": "`generateMetadata`"
        }
      ],
      "correctIndex": 2,
      "explanation": "generateStaticParams() returns an array of param objects so Next.js pre-renders dynamic routes at build time.",
      "memoryTip": "`generateStaticParams` is the App Router replacement for Pages Router's `getStaticPaths`."
    },
    {
      "id": "njs-mcq-57",
      "number": 57,
      "topic": "Foundations",
      "question": "Which rendering method builds the page in the browser using JavaScript?",
      "options": [
        {
          "label": "A",
          "text": "SSR"
        },
        {
          "label": "B",
          "text": "ISR"
        },
        {
          "label": "C",
          "text": "SSG"
        },
        {
          "label": "D",
          "text": "CSR"
        }
      ],
      "correctIndex": 3,
      "explanation": "CSR (Client-Side Rendering) renders UI in the browser using JavaScript after initial load.",
      "memoryTip": "CSR = Client (Browser) builds the UI after downloading JS."
    },
    {
      "id": "njs-mcq-58",
      "number": 58,
      "topic": "Foundations",
      "question": "Which rendering method regenerates a static page in the background after a set amount of time?",
      "options": [
        {
          "label": "A",
          "text": "SSG"
        },
        {
          "label": "B",
          "text": "ISR"
        },
        {
          "label": "C",
          "text": "SSR"
        },
        {
          "label": "D",
          "text": "CSR"
        }
      ],
      "correctIndex": 1,
      "explanation": "ISR (Incremental Static Regeneration) serves cached static HTML and updates it in the background after a timeout.",
      "memoryTip": "ISR = Incremental Static Regeneration = Static speed + timed background refresh."
    },
    {
      "id": "njs-mcq-59",
      "number": 59,
      "topic": "Foundations",
      "question": "In Server-Side Rendering (SSR), the HTML is generated:",
      "options": [
        {
          "label": "A",
          "text": "On the server for every request"
        },
        {
          "label": "B",
          "text": "Only when the cache is cleared"
        },
        {
          "label": "C",
          "text": "Only in the browser"
        },
        {
          "label": "D",
          "text": "Once at build time"
        }
      ],
      "correctIndex": 0,
      "explanation": "SSR renders fresh HTML on the server for each incoming request.",
      "memoryTip": "SSR = Server builds fresh HTML on EVERY incoming request."
    },
    {
      "id": "njs-mcq-60",
      "number": 60,
      "topic": "Foundations",
      "question": "In Static Site Generation (SSG), the HTML is generated:",
      "options": [
        {
          "label": "A",
          "text": "On every request"
        },
        {
          "label": "B",
          "text": "Only after the user logs in"
        },
        {
          "label": "C",
          "text": "Only in the browser"
        },
        {
          "label": "D",
          "text": "At build time"
        }
      ],
      "correctIndex": 3,
      "explanation": "SSG pre-builds the HTML once during 'npm run build'.",
      "memoryTip": "SSG = Static Site Generation = built ONCE during `npm run build`."
    },
    {
      "id": "njs-mcq-61",
      "number": 61,
      "topic": "Foundations",
      "question": "Which rendering method is best for a blog post that rarely changes?",
      "options": [
        {
          "label": "A",
          "text": "CSR"
        },
        {
          "label": "B",
          "text": "Rendering on every request"
        },
        {
          "label": "C",
          "text": "SSG"
        },
        {
          "label": "D",
          "text": "SSR"
        }
      ],
      "correctIndex": 2,
      "explanation": "Static content that rarely changes loads fastest from CDN via SSG.",
      "memoryTip": "Rarely changing public content (blog, docs, marketing) -> SSG for instant CDN delivery."
    },
    {
      "id": "njs-mcq-62",
      "number": 62,
      "topic": "Foundations",
      "question": "Which rendering method is best for a user dashboard that shows personal data on every request?",
      "options": [
        {
          "label": "A",
          "text": "SSG"
        },
        {
          "label": "B",
          "text": "SSR"
        },
        {
          "label": "C",
          "text": "Build-time rendering"
        },
        {
          "label": "D",
          "text": "ISR"
        }
      ],
      "correctIndex": 1,
      "explanation": "Per-user private dashboards need fresh data per request, making SSR ideal.",
      "memoryTip": "Per-user private/live data (dashboard, cart) -> SSR (dynamic rendering per request)."
    },
    {
      "id": "njs-mcq-63",
      "number": 63,
      "topic": "Foundations",
      "question": "Which rendering method is best for a large product catalog whose prices change every few minutes?",
      "options": [
        {
          "label": "A",
          "text": "ISR"
        },
        {
          "label": "B",
          "text": "Rendering only at build time"
        },
        {
          "label": "C",
          "text": "CSR only"
        },
        {
          "label": "D",
          "text": "SSG without revalidation"
        }
      ],
      "correctIndex": 0,
      "explanation": "ISR gives CDN speed while refreshing changing prices every few minutes in the background.",
      "memoryTip": "Large catalog with periodic updates (minutes/hours) -> ISR balances CDN speed with freshness."
    },
    {
      "id": "njs-mcq-64",
      "number": 64,
      "topic": "Foundations",
      "question": "With ISR, what does the first visitor see after the revalidation time has passed?",
      "options": [
        {
          "label": "A",
          "text": "An error page"
        },
        {
          "label": "B",
          "text": "A blank page until the new one is ready"
        },
        {
          "label": "C",
          "text": "The loading page until the build finishes"
        },
        {
          "label": "D",
          "text": "The old page, while a new one is generated in the background"
        }
      ],
      "correctIndex": 3,
      "explanation": "ISR follows stale-while-revalidate: the visitor gets the cached page fast while a fresh version builds in background.",
      "memoryTip": "ISR is stale-while-revalidate: 1st visitor after expiry sees cached page fast; 2nd visitor gets the fresh rebuild."
    },
    {
      "id": "njs-mcq-65",
      "number": 65,
      "topic": "Foundations",
      "question": "Which of these makes a route dynamically rendered?",
      "options": [
        {
          "label": "A",
          "text": "Importing a component"
        },
        {
          "label": "B",
          "text": "Using `next/image`"
        },
        {
          "label": "C",
          "text": "Exporting `metadata`"
        },
        {
          "label": "D",
          "text": "Calling `cookies()`"
        }
      ],
      "correctIndex": 3,
      "explanation": "Calling async request APIs like await cookies(), await headers(), or reading await searchParams opts a route into dynamic rendering.",
      "memoryTip": "Request-dependent APIs (`cookies()`, `headers()`, `searchParams`) always force dynamic rendering."
    },
    {
      "id": "njs-mcq-66",
      "number": 66,
      "topic": "Foundations",
      "question": "What does `export const dynamic = \"force-dynamic\"` do?",
      "options": [
        {
          "label": "A",
          "text": "Disables the route"
        },
        {
          "label": "B",
          "text": "Renders the route only at build time"
        },
        {
          "label": "C",
          "text": "Renders the route on every request"
        },
        {
          "label": "D",
          "text": "Renders the route only in the browser"
        }
      ],
      "correctIndex": 2,
      "explanation": "export const dynamic = 'force-dynamic' forces Next.js to render the route fresh on every request.",
      "memoryTip": "`dynamic = 'force-dynamic'` disables Full Route Cache and renders on every request."
    },
    {
      "id": "njs-mcq-67",
      "number": 67,
      "topic": "Foundations",
      "question": "Which export regenerates a page at most once every 60 seconds?",
      "options": [
        {
          "label": "A",
          "text": "`export const dynamic = 60`"
        },
        {
          "label": "B",
          "text": "`export const refresh = 60`"
        },
        {
          "label": "C",
          "text": "`export const cache = 60`"
        },
        {
          "label": "D",
          "text": "`export const revalidate = 60`"
        }
      ],
      "correctIndex": 3,
      "explanation": "export const revalidate = 60 sets a 60-second ISR revalidation interval for the route.",
      "memoryTip": "Route segment config `export const revalidate = 60` is always in SECONDS (60s = 1 min, 3600 = 1 hr)."
    },
    {
      "id": "njs-mcq-68",
      "number": 68,
      "topic": "Foundations",
      "question": "Which function clears the cached data of a specific path on demand?",
      "options": [
        {
          "label": "A",
          "text": "`clearCache()`"
        },
        {
          "label": "B",
          "text": "`revalidatePath()`"
        },
        {
          "label": "C",
          "text": "`refreshPath()`"
        },
        {
          "label": "D",
          "text": "`router.reload()`"
        }
      ],
      "correctIndex": 1,
      "explanation": "revalidatePath('/path') purges cached data for a specific route on demand.",
      "memoryTip": "Purge by URL -> `revalidatePath('/products')`; purge by label -> `revalidateTag('products', 'max')`."
    },
    {
      "id": "njs-mcq-69",
      "number": 69,
      "topic": "Foundations",
      "question": "Which caching layer removes duplicate `fetch` calls with the same URL and options during a single server render?",
      "options": [
        {
          "label": "A",
          "text": "Request Memoization"
        },
        {
          "label": "B",
          "text": "Data Cache"
        },
        {
          "label": "C",
          "text": "Full Route Cache"
        },
        {
          "label": "D",
          "text": "Client Router Cache"
        }
      ],
      "correctIndex": 0,
      "explanation": "Request Memoization automatically deduplicates identical GET/HEAD fetch() calls made within a single React server render pass.",
      "memoryTip": "Request Memoization = 1 single request only (gone after render); Data Cache = persists across requests."
    },
    {
      "id": "njs-mcq-70",
      "number": 70,
      "topic": "Foundations",
      "question": "What does `revalidateTag()` do?",
      "options": [
        {
          "label": "A",
          "text": "Clears every cache in the app"
        },
        {
          "label": "B",
          "text": "Clears the cache of a single path"
        },
        {
          "label": "C",
          "text": "Clears the cached data of all fetch requests with a given tag"
        },
        {
          "label": "D",
          "text": "Clears the browser cache"
        }
      ],
      "correctIndex": 2,
      "explanation": "revalidateTag('tag', 'max') invalidates fetch responses tagged with that label across any route (Next.js 16 takes a second cache profile argument, or use updateTag() in Server Actions).",
      "memoryTip": "Next.js 16 signature: `revalidateTag('products', 'max')` for SWR, or `updateTag('products')` inside Server Actions for instant refresh."
    },
    {
      "id": "njs-mcq-71",
      "number": 71,
      "topic": "Foundations",
      "question": "Which method refreshes the current route's server data from a Client Component?",
      "options": [
        {
          "label": "A",
          "text": "`window.cache.clear()`"
        },
        {
          "label": "B",
          "text": "`router.refresh()`"
        },
        {
          "label": "C",
          "text": "`revalidate()`"
        },
        {
          "label": "D",
          "text": "`router.reset()`"
        }
      ],
      "correctIndex": 1,
      "explanation": "router.refresh() tells the client to re-fetch Server Component data for the current route without losing client state.",
      "memoryTip": "`router.refresh()` re-fetches Server Components for the current route while keeping Client Component state intact."
    },
    {
      "id": "njs-mcq-72",
      "number": 72,
      "topic": "Foundations",
      "question": "How is a tag added to a `fetch` request?",
      "options": [
        {
          "label": "A",
          "text": "`fetch(url, { tags: [\"products\"] })`"
        },
        {
          "label": "B",
          "text": "`fetch(url, { revalidate: \"products\" })`"
        },
        {
          "label": "C",
          "text": "`fetch(url, { cache: \"products\" })`"
        },
        {
          "label": "D",
          "text": "`fetch(url, { next: { tags: [\"products\"] } })`"
        }
      ],
      "correctIndex": 3,
      "explanation": "Tags are attached to fetch via the options object: next: { tags: ['products'] }.",
      "memoryTip": "Next.js fetch extensions always sit inside the nested `next: { tags: [...], revalidate: N }` object."
    },
    {
      "id": "njs-mcq-73",
      "number": 73,
      "topic": "Foundations",
      "question": "Which `fetch` option skips the cache and fetches fresh data on every request?",
      "options": [
        {
          "label": "A",
          "text": "`cache: \"default-store\"`"
        },
        {
          "label": "B",
          "text": "`cache: \"no-store\"`"
        },
        {
          "label": "C",
          "text": "`cache: \"force-cache\"`"
        },
        {
          "label": "D",
          "text": "`cache: \"always\"`"
        }
      ],
      "correctIndex": 1,
      "explanation": "In Next.js 15/16, fetch() is already uncached by default; setting cache: 'no-store' explicitly disables Data Cache storage and opts the route into dynamic rendering.",
      "memoryTip": "Next.js 15/16 trap: `fetch()` is uncached by default—use `cache: 'force-cache'` to opt IN, `cache: 'no-store'` to guarantee fresh dynamic fetches."
    },
    {
      "id": "njs-mcq-74",
      "number": 74,
      "topic": "Foundations",
      "question": "How do you make a single `fetch` request revalidate every hour?",
      "options": [
        {
          "label": "A",
          "text": "`fetch(url, { next: { revalidate: 3600 } })`"
        },
        {
          "label": "B",
          "text": "`fetch(url, { expire: 3600 })`"
        },
        {
          "label": "C",
          "text": "`fetch(url, { revalidate: \"1h\" })`"
        },
        {
          "label": "D",
          "text": "`fetch(url, { cache: 3600 })`"
        }
      ],
      "correctIndex": 0,
      "explanation": "3600 seconds equals 1 hour, so next: { revalidate: 3600 } refreshes that fetch hourly.",
      "memoryTip": "1 hour = 60 × 60 = `3600` seconds inside `next: { revalidate: 3600 }`."
    },
    {
      "id": "njs-mcq-75",
      "number": 75,
      "topic": "Foundations",
      "question": "A route contains a `fetch` configured with `next: { revalidate: 60 }`. What does this setting mean?",
      "options": [
        {
          "label": "A",
          "text": "The entire application rebuilds every 60 seconds"
        },
        {
          "label": "B",
          "text": "The data is guaranteed to refresh exactly every 60 seconds before any request"
        },
        {
          "label": "C",
          "text": "The cached data is revalidated periodically, with a 60-second interval"
        },
        {
          "label": "D",
          "text": "The fetch result is never stored in the Data Cache"
        }
      ],
      "correctIndex": 2,
      "explanation": "next: { revalidate: 60 } caches the fetch response and marks it for background revalidation after 60 seconds.",
      "memoryTip": "Revalidation is lazy (triggered on the next request after 60s), not a background cron timer."
    },
    {
      "id": "njs-mcq-76",
      "number": 76,
      "topic": "Foundations",
      "question": "What does the Data Cache store?",
      "options": [
        {
          "label": "A",
          "text": "Session cookies"
        },
        {
          "label": "B",
          "text": "Results of `fetch` requests across requests and deployments"
        },
        {
          "label": "C",
          "text": "Data in the browser's memory"
        },
        {
          "label": "D",
          "text": "Data only for a single render"
        }
      ],
      "correctIndex": 1,
      "explanation": "The Data Cache persists opted-in fetch() responses (e.g., cache: 'force-cache' or next: { revalidate }) on the server across requests and deployments.",
      "memoryTip": "Data Cache = raw fetched payloads on the server; Full Route Cache = rendered HTML + RSC payload."
    },
    {
      "id": "njs-mcq-77",
      "number": 77,
      "topic": "Foundations",
      "question": "What does the Full Route Cache store?",
      "options": [
        {
          "label": "A",
          "text": "Environment variables"
        },
        {
          "label": "B",
          "text": "Only images"
        },
        {
          "label": "C",
          "text": "Data in the browser"
        },
        {
          "label": "D",
          "text": "The rendered HTML and RSC payload of static routes on the server"
        }
      ],
      "correctIndex": 3,
      "explanation": "Full Route Cache stores the pre-rendered HTML and React Server Component payload on the server.",
      "memoryTip": "Full Route Cache = pre-rendered static HTML + RSC payload stored on the server."
    },
    {
      "id": "njs-mcq-78",
      "number": 78,
      "topic": "Foundations",
      "question": "What does the Client Router Cache store?",
      "options": [
        {
          "label": "A",
          "text": "Fetch results across deployments"
        },
        {
          "label": "B",
          "text": "Images on a CDN"
        },
        {
          "label": "C",
          "text": "Visited route segments in the browser's memory"
        },
        {
          "label": "D",
          "text": "Database records on the server"
        }
      ],
      "correctIndex": 2,
      "explanation": "The Client Router Cache keeps prefetched and visited layout/route segments in browser memory during a session (dynamic page segments default to staleTime 0 in Next.js 15/16).",
      "memoryTip": "Only ONE of the 4 Next.js caches lives in the browser: the Client Router Cache."
    },
    {
      "id": "njs-mcq-79",
      "number": 79,
      "topic": "Foundations",
      "question": "While debugging stale product information, which statement correctly describes the Data Cache and the Full Route Cache?",
      "options": [
        {
          "label": "A",
          "text": "Both caches store only fetched JSON and are interchangeable"
        },
        {
          "label": "B",
          "text": "The Data Cache stores fetched data, while the Full Route Cache stores rendered route output"
        },
        {
          "label": "C",
          "text": "The Data Cache stores browser route segments, while the Full Route Cache stores API responses"
        },
        {
          "label": "D",
          "text": "The Full Route Cache prevents duplicate requests only within a single render"
        }
      ],
      "correctIndex": 1,
      "explanation": "Data Cache holds fetched API/DB payloads; Full Route Cache holds the rendered route HTML/RSC output.",
      "memoryTip": "Data Cache = JSON/fetch data; Full Route Cache = HTML + RSC render output."
    },
    {
      "id": "njs-mcq-80",
      "number": 80,
      "topic": "Foundations",
      "question": "Which Zod method validates data and returns a success or error result **without throwing** an error?",
      "options": [
        {
          "label": "A",
          "text": "`safeParse()`"
        },
        {
          "label": "B",
          "text": "`check()`"
        },
        {
          "label": "C",
          "text": "`parse()`"
        },
        {
          "label": "D",
          "text": "`validate()`"
        }
      ],
      "correctIndex": 0,
      "explanation": "safeParse() returns { success: true, data } or { success: false, error } without throwing exceptions.",
      "memoryTip": "`safeParse()` is safe (never throws, returns `{ success, data/error }`); `parse()` throws on bad input."
    },
    {
      "id": "njs-mcq-81",
      "number": 81,
      "topic": "Foundations",
      "question": "Which library is commonly used with Next.js to define a schema and validate form data?",
      "options": [
        {
          "label": "A",
          "text": "Express"
        },
        {
          "label": "B",
          "text": "Zod"
        },
        {
          "label": "C",
          "text": "Lodash"
        },
        {
          "label": "D",
          "text": "Axios"
        }
      ],
      "correctIndex": 1,
      "explanation": "Zod is a TypeScript-first schema validation library widely paired with Next.js forms and Server Actions.",
      "memoryTip": "Zod = TypeScript-first schema validation shared cleanly between client forms and Server Actions."
    },
    {
      "id": "njs-mcq-82",
      "number": 82,
      "topic": "Foundations",
      "question": "What does Zod's `parse()` do when the data is invalid?",
      "options": [
        {
          "label": "A",
          "text": "Throws an error"
        },
        {
          "label": "B",
          "text": "Ignores the invalid fields"
        },
        {
          "label": "C",
          "text": "Returns `false`"
        },
        {
          "label": "D",
          "text": "Returns `null`"
        }
      ],
      "correctIndex": 0,
      "explanation": "parse() throws a ZodError immediately if validation fails (unlike safeParse).",
      "memoryTip": "`parse()` = Panic (throws `ZodError`); `safeParse()` = Safe object return."
    },
    {
      "id": "njs-mcq-83",
      "number": 83,
      "topic": "Foundations",
      "question": "Which property of the `safeParse()` result tells whether validation passed?",
      "options": [
        {
          "label": "A",
          "text": "`success`"
        },
        {
          "label": "B",
          "text": "`passed`"
        },
        {
          "label": "C",
          "text": "`valid`"
        },
        {
          "label": "D",
          "text": "`ok`"
        }
      ],
      "correctIndex": 0,
      "explanation": "Check result.success (boolean) to know if safeParse() passed validation.",
      "memoryTip": "Always branch on `if (!result.success)` before touching `result.data`."
    },
    {
      "id": "njs-mcq-84",
      "number": 84,
      "topic": "Foundations",
      "question": "Which HTML attribute makes a form field mandatory?",
      "options": [
        {
          "label": "A",
          "text": "`mandatory`"
        },
        {
          "label": "B",
          "text": "`required`"
        },
        {
          "label": "C",
          "text": "`needed`"
        },
        {
          "label": "D",
          "text": "`validate`"
        }
      ],
      "correctIndex": 1,
      "explanation": "The HTML required attribute prevents submitting an empty input in the browser.",
      "memoryTip": "Standard HTML5 attribute is `required` (good UX, but always re-validate on the server!)."
    },
    {
      "id": "njs-mcq-85",
      "number": 85,
      "topic": "Foundations",
      "question": "How do you read the `email` field from a `FormData` object?",
      "options": [
        {
          "label": "A",
          "text": "`formData.read(\"email\")`"
        },
        {
          "label": "B",
          "text": "`formData.email`"
        },
        {
          "label": "C",
          "text": "`formData.get(\"email\")`"
        },
        {
          "label": "D",
          "text": "`formData[\"email\"]`"
        }
      ],
      "correctIndex": 2,
      "explanation": "FormData exposes fields via formData.get('fieldName').",
      "memoryTip": "`FormData` is a Web API Map-like object, so read fields with `formData.get('name')`."
    },
    {
      "id": "njs-mcq-86",
      "number": 86,
      "topic": "Foundations",
      "question": "Which directive marks a function as a Server Action?",
      "options": [
        {
          "label": "A",
          "text": "`\"use client\"`"
        },
        {
          "label": "B",
          "text": "`\"use action\"`"
        },
        {
          "label": "C",
          "text": "`\"use server\"`"
        },
        {
          "label": "D",
          "text": "`\"use strict\"`"
        }
      ],
      "correctIndex": 2,
      "explanation": "Adding 'use server' marks an async function as a Server Action callable from client UI.",
      "memoryTip": "`'use client'` = browser component; `'use server'` = Server Action RPC function."
    },
    {
      "id": "njs-mcq-87",
      "number": 87,
      "topic": "Foundations",
      "question": "Which hook is used to show errors and a pending state for a form that uses a Server Action?",
      "options": [
        {
          "label": "A",
          "text": "`useEffect`"
        },
        {
          "label": "B",
          "text": "`useActionState`"
        },
        {
          "label": "C",
          "text": "`useState`"
        },
        {
          "label": "D",
          "text": "`useRouter`"
        }
      ],
      "correctIndex": 1,
      "explanation": "React's useActionState connects a form's Server Action to its returned state (errors/success) and pending flag.",
      "memoryTip": "React 19 / Next.js 16 uses `useActionState(action, init)` -> returns `[state, formAction, isPending]`."
    },
    {
      "id": "njs-mcq-88",
      "number": 88,
      "topic": "Foundations",
      "question": "How is a Server Action connected to a form?",
      "options": [
        {
          "label": "A",
          "text": "`<form action={createTodo}>`"
        },
        {
          "label": "B",
          "text": "`<form method={createTodo}>`"
        },
        {
          "label": "C",
          "text": "`<form href={createTodo}>`"
        },
        {
          "label": "D",
          "text": "`<form onSubmit={createTodo}>`"
        }
      ],
      "correctIndex": 0,
      "explanation": "Pass the Server Action function directly to the form's action prop: <form action={createTodo}>.",
      "memoryTip": "Pass the Server Action directly to `<form action={myAction}>`—no `onSubmit` or manual `fetch` needed."
    },
    {
      "id": "njs-mcq-89",
      "number": 89,
      "topic": "Foundations",
      "question": "When a Server Action is used as a form action, what does it receive?",
      "options": [
        {
          "label": "A",
          "text": "A `Response` object"
        },
        {
          "label": "B",
          "text": "A `Request` object"
        },
        {
          "label": "C",
          "text": "A `FormData` object"
        },
        {
          "label": "D",
          "text": "A JSON string"
        }
      ],
      "correctIndex": 2,
      "explanation": "A direct <form action={fn}> passes FormData as the argument; when wrapped with useActionState, the action receives (prevState, formData).",
      "memoryTip": "Direct `<form action={fn}>` -> `(formData)`; with `useActionState` -> `(prevState, formData)`."
    },
    {
      "id": "njs-mcq-90",
      "number": 90,
      "topic": "Foundations",
      "question": "`useActionState` is imported from:",
      "options": [
        {
          "label": "A",
          "text": "`react`"
        },
        {
          "label": "B",
          "text": "`next/server`"
        },
        {
          "label": "C",
          "text": "`next/form`"
        },
        {
          "label": "D",
          "text": "`next/navigation`"
        }
      ],
      "correctIndex": 0,
      "explanation": "useActionState is a React 19 hook imported directly from 'react'.",
      "memoryTip": "Import trap: `useActionState` is from `'react'`, whereas `useFormStatus` is from `'react-dom'`."
    },
    {
      "id": "njs-mcq-91",
      "number": 91,
      "topic": "Foundations",
      "question": "Which hook gives the pending status of the `<form>` it is used inside?",
      "options": [
        {
          "label": "A",
          "text": "`useParams`"
        },
        {
          "label": "B",
          "text": "`useRouter`"
        },
        {
          "label": "C",
          "text": "`useEffect`"
        },
        {
          "label": "D",
          "text": "`useFormStatus`"
        }
      ],
      "correctIndex": 3,
      "explanation": "useFormStatus (from 'react-dom') reads the pending state of its parent <form> inside a child submit button.",
      "memoryTip": "`useFormStatus()` (from `react-dom`) MUST be called inside a child component nested inside the `<form>`."
    },
    {
      "id": "njs-mcq-92",
      "number": 92,
      "topic": "Foundations",
      "question": "Which HTTP method is used to call a Server Action?",
      "options": [
        {
          "label": "A",
          "text": "`PUT`"
        },
        {
          "label": "B",
          "text": "`POST`"
        },
        {
          "label": "C",
          "text": "`DELETE`"
        },
        {
          "label": "D",
          "text": "`GET`"
        }
      ],
      "correctIndex": 1,
      "explanation": "Server Actions always execute via HTTP POST requests under the hood.",
      "memoryTip": "Server Actions are mutations, so Next.js always invokes them over HTTP `POST`."
    },
    {
      "id": "njs-mcq-93",
      "number": 93,
      "topic": "Foundations",
      "question": "What happens when `\"use server\"` is written at the top of a file?",
      "options": [
        {
          "label": "A",
          "text": "The directive is ignored"
        },
        {
          "label": "B",
          "text": "The file becomes a Route Handler"
        },
        {
          "label": "C",
          "text": "The file runs only in the browser"
        },
        {
          "label": "D",
          "text": "Every exported function in the file becomes a Server Action"
        }
      ],
      "correctIndex": 3,
      "explanation": "File-level 'use server' makes every exported async function in that file a Server Action.",
      "memoryTip": "File-top `'use server'` turns EVERY exported async function in that file into a callable Server Action."
    },
    {
      "id": "njs-mcq-94",
      "number": 94,
      "topic": "Foundations",
      "question": "Which JavaScript method is used to pass an extra argument, such as a product id, to a Server Action?",
      "options": [
        {
          "label": "A",
          "text": "`reduce()`"
        },
        {
          "label": "B",
          "text": "`filter()`"
        },
        {
          "label": "C",
          "text": "`bind()`"
        },
        {
          "label": "D",
          "text": "`map()`"
        }
      ],
      "correctIndex": 2,
      "explanation": "fn.bind(null, extraArg) pre-binds extra arguments like an item id to a Server Action.",
      "memoryTip": "Use `updateItem.bind(null, itemId)` (or a hidden `<input>`) to pass extra IDs to a form Server Action."
    },
    {
      "id": "njs-mcq-95",
      "number": 95,
      "topic": "Foundations",
      "question": "Why must a Server Action validate its input and check authentication?",
      "options": [
        {
          "label": "A",
          "text": "Server Actions are public endpoints that can be called directly"
        },
        {
          "label": "B",
          "text": "The browser validates everything automatically"
        },
        {
          "label": "C",
          "text": "Next.js validates the input automatically"
        },
        {
          "label": "D",
          "text": "Server Actions are private and cannot be called directly"
        }
      ],
      "correctIndex": 0,
      "explanation": "Every Server Action acts like a public HTTP POST endpoint, so inputs and auth must always be verified inside it.",
      "memoryTip": "Security rule: treat every Server Action like a public `POST` API—always validate input AND check auth/role."
    },
    {
      "id": "njs-mcq-96",
      "number": 96,
      "topic": "Foundations",
      "question": "A Route Handler for an API endpoint must be written in a file named:",
      "options": [
        {
          "label": "A",
          "text": "`route.ts`"
        },
        {
          "label": "B",
          "text": "`server.ts`"
        },
        {
          "label": "C",
          "text": "`handler.ts`"
        },
        {
          "label": "D",
          "text": "`api.ts`"
        }
      ],
      "correctIndex": 0,
      "explanation": "App Router HTTP endpoints live in route.ts files inside app/api/ (or any route folder without page.tsx).",
      "memoryTip": "UI page = `page.tsx`; HTTP API endpoint = `route.ts`."
    },
    {
      "id": "njs-mcq-97",
      "number": 97,
      "topic": "Foundations",
      "question": "Which function is used to return a JSON response from a Route Handler?",
      "options": [
        {
          "label": "A",
          "text": "`res.send()`"
        },
        {
          "label": "B",
          "text": "`NextResponse.json()`"
        },
        {
          "label": "C",
          "text": "`render.json()`"
        },
        {
          "label": "D",
          "text": "`sendJSON()`"
        }
      ],
      "correctIndex": 1,
      "explanation": "NextResponse.json(data, { status }) returns a properly formatted JSON HTTP response.",
      "memoryTip": "App Router uses Web-standard `NextResponse.json(data, { status })` (no Express `res.send()`)."
    },
    {
      "id": "njs-mcq-98",
      "number": 98,
      "topic": "Foundations",
      "question": "Which HTTP status code should be returned when a new product is created successfully?",
      "options": [
        {
          "label": "A",
          "text": "204"
        },
        {
          "label": "B",
          "text": "200"
        },
        {
          "label": "C",
          "text": "404"
        },
        {
          "label": "D",
          "text": "201"
        }
      ],
      "correctIndex": 3,
      "explanation": "HTTP 201 Created indicates a POST request successfully created a new resource.",
      "memoryTip": "`200` = OK (read/update); `201` = Created (new resource via `POST`)."
    },
    {
      "id": "njs-mcq-99",
      "number": 99,
      "topic": "Foundations",
      "question": "How do you return JSON with status code 201 from a Route Handler?",
      "options": [
        {
          "label": "A",
          "text": "`NextResponse.json(201, data)`"
        },
        {
          "label": "B",
          "text": "`NextResponse.status(201)`"
        },
        {
          "label": "C",
          "text": "`res.status(201).json(data)`"
        },
        {
          "label": "D",
          "text": "`NextResponse.json(data, { status: 201 })`"
        }
      ],
      "correctIndex": 3,
      "explanation": "Pass { status: 201 } as the second argument to NextResponse.json().",
      "memoryTip": "Data goes FIRST, options `{ status: 201 }` goes SECOND: `NextResponse.json(data, { status: 201 })`."
    },
    {
      "id": "njs-mcq-100",
      "number": 100,
      "topic": "Foundations",
      "question": "How is a `GET` handler defined in a Route Handler?",
      "options": [
        {
          "label": "A",
          "text": "`export default function get()`"
        },
        {
          "label": "B",
          "text": "`app.get(\"/\", handler)`"
        },
        {
          "label": "C",
          "text": "`export async function GET(request)`"
        },
        {
          "label": "D",
          "text": "`export const handleGet = ()`"
        }
      ],
      "correctIndex": 2,
      "explanation": "Exporting an async function named GET handles HTTP GET requests to that route.",
      "memoryTip": "Export UPPERCASE HTTP verb names (`GET`, `POST`, `PATCH`, `DELETE`) from `route.ts`."
    },
    {
      "id": "njs-mcq-101",
      "number": 101,
      "topic": "Foundations",
      "question": "How is the JSON body of a request read in a Route Handler?",
      "options": [
        {
          "label": "A",
          "text": "`await request.json()`"
        },
        {
          "label": "B",
          "text": "`JSON.parse(request)`"
        },
        {
          "label": "C",
          "text": "`request.data`"
        },
        {
          "label": "D",
          "text": "`request.body.json`"
        }
      ],
      "correctIndex": 0,
      "explanation": "await request.json() parses the incoming JSON request body.",
      "memoryTip": "Standard Web Fetch Request API: always `await request.json()` to parse a JSON body."
    },
    {
      "id": "njs-mcq-102",
      "number": 102,
      "topic": "Foundations",
      "question": "How is the query parameter `q` read in a Route Handler?",
      "options": [
        {
          "label": "A",
          "text": "`request.query.q`"
        },
        {
          "label": "B",
          "text": "`request.body.q`"
        },
        {
          "label": "C",
          "text": "`request.params.q`"
        },
        {
          "label": "D",
          "text": "`request.nextUrl.searchParams.get(\"q\")`"
        }
      ],
      "correctIndex": 3,
      "explanation": "When typing the parameter as NextRequest (from next/server), read query strings via request.nextUrl.searchParams.get('q').",
      "memoryTip": "NextRequest shortcut: `request.nextUrl.searchParams.get('q')` (not Express `request.query`)."
    },
    {
      "id": "njs-mcq-103",
      "number": 103,
      "topic": "Foundations",
      "question": "In `app/api/products/[id]/route.ts`, how is the `id` read?",
      "options": [
        {
          "label": "A",
          "text": "`request.query.id`"
        },
        {
          "label": "B",
          "text": "`process.env.id`"
        },
        {
          "label": "C",
          "text": "From the second argument: `const { id } = await params`"
        },
        {
          "label": "D",
          "text": "`request.id`"
        }
      ],
      "correctIndex": 2,
      "explanation": "In Next.js 16, route params are passed as a Promise in the second context argument: const { id } = await params.",
      "memoryTip": "Next.js 16 rule: `params` is ALWAYS a `Promise`—never forget `await params`!"
    },
    {
      "id": "njs-mcq-104",
      "number": 104,
      "topic": "Foundations",
      "question": "The file `app/api/products/route.ts` handles requests to which URL?",
      "options": [
        {
          "label": "A",
          "text": "`/api/products`"
        },
        {
          "label": "B",
          "text": "`/products`"
        },
        {
          "label": "C",
          "text": "`/api/products/route`"
        },
        {
          "label": "D",
          "text": "`/app/api/products`"
        }
      ],
      "correctIndex": 0,
      "explanation": "Folders under app/ map to URL paths: app/api/products/route.ts → /api/products.",
      "memoryTip": "Drop `app/` and `route.ts`: `app/api/products/route.ts` -> `/api/products`."
    },
    {
      "id": "njs-mcq-105",
      "number": 105,
      "topic": "Foundations",
      "question": "Can `route.ts` and `page.tsx` be placed in the same route folder?",
      "options": [
        {
          "label": "A",
          "text": "Yes, but only in production"
        },
        {
          "label": "B",
          "text": "No, they conflict"
        },
        {
          "label": "C",
          "text": "Yes, but only in `app/api/`"
        },
        {
          "label": "D",
          "text": "Yes, always"
        }
      ],
      "correctIndex": 1,
      "explanation": "A folder cannot contain both page.tsx and route.ts because both would claim the exact same URL.",
      "memoryTip": "Same folder cannot hold both `page.tsx` and `route.ts`—one URL cannot be both HTML page and raw API."
    },
    {
      "id": "njs-mcq-106",
      "number": 106,
      "topic": "Foundations",
      "question": "A Next.js application needs a mutation endpoint used by its web frontend, a mobile app and an external service. Which approach fits best?",
      "options": [
        {
          "label": "A",
          "text": "Use `useActionState()` as the shared HTTP endpoint"
        },
        {
          "label": "B",
          "text": "Use a Server Action attached to a form in the web frontend"
        },
        {
          "label": "C",
          "text": "Use `revalidatePath()` as the mutation interface"
        },
        {
          "label": "D",
          "text": "Create a Route Handler that exposes an HTTP API"
        }
      ],
      "correctIndex": 3,
      "explanation": "Route Handlers expose standard HTTP/REST endpoints that mobile apps, external services, and web clients can all call.",
      "memoryTip": "Mobile apps / external services / webhooks -> Route Handler (`route.ts`); internal Next.js forms -> Server Action."
    },
    {
      "id": "njs-mcq-107",
      "number": 107,
      "topic": "Foundations",
      "question": "Which status code means the request had invalid input?",
      "options": [
        {
          "label": "A",
          "text": "500"
        },
        {
          "label": "B",
          "text": "400"
        },
        {
          "label": "C",
          "text": "200"
        },
        {
          "label": "D",
          "text": "301"
        }
      ],
      "correctIndex": 1,
      "explanation": "HTTP 400 Bad Request signals invalid input or malformed client data.",
      "memoryTip": "`400` = Bad input, `401` = Not logged in, `403` = Forbidden role, `404` = Not found, `500` = Server crash."
    },
    {
      "id": "njs-mcq-108",
      "number": 108,
      "topic": "Foundations",
      "question": "Which status code means the user is not logged in (not authenticated)?",
      "options": [
        {
          "label": "A",
          "text": "409"
        },
        {
          "label": "B",
          "text": "403"
        },
        {
          "label": "C",
          "text": "404"
        },
        {
          "label": "D",
          "text": "401"
        }
      ],
      "correctIndex": 3,
      "explanation": "HTTP 401 Unauthorized means the client is not authenticated (missing/invalid login session).",
      "memoryTip": "401 = Who are you? (unauthenticated); 403 = I know you, but NO permission (unauthorized)."
    },
    {
      "id": "njs-mcq-109",
      "number": 109,
      "topic": "Foundations",
      "question": "Which HTTP method is used to partially update a resource?",
      "options": [
        {
          "label": "A",
          "text": "`POST`"
        },
        {
          "label": "B",
          "text": "`PATCH`"
        },
        {
          "label": "C",
          "text": "`DELETE`"
        },
        {
          "label": "D",
          "text": "`GET`"
        }
      ],
      "correctIndex": 1,
      "explanation": "PATCH applies partial updates to an existing resource (whereas PUT replaces the whole resource).",
      "memoryTip": "`PATCH` = Partial update (patch a hole); `PUT` = Replace the entire resource."
    },
    {
      "id": "njs-mcq-110",
      "number": 110,
      "topic": "Foundations",
      "question": "Which cookie option prevents JavaScript in the browser from reading a cookie?",
      "options": [
        {
          "label": "A",
          "text": "`httpOnly`"
        },
        {
          "label": "B",
          "text": "`maxAge`"
        },
        {
          "label": "C",
          "text": "`secure`"
        },
        {
          "label": "D",
          "text": "`sameSite`"
        }
      ],
      "correctIndex": 0,
      "explanation": "httpOnly blocks client-side JavaScript (document.cookie) from reading the cookie, protecting against XSS.",
      "memoryTip": "`httpOnly` hides the cookie from JS (`document.cookie`), blocking XSS token theft."
    },
    {
      "id": "njs-mcq-111",
      "number": 111,
      "topic": "Foundations",
      "question": "Which cookie option makes sure a cookie is sent only over HTTPS?",
      "options": [
        {
          "label": "A",
          "text": "`path`"
        },
        {
          "label": "B",
          "text": "`httpOnly`"
        },
        {
          "label": "C",
          "text": "`secure`"
        },
        {
          "label": "D",
          "text": "`sameSite`"
        }
      ],
      "correctIndex": 2,
      "explanation": "secure ensures the browser sends the cookie only over encrypted HTTPS connections.",
      "memoryTip": "`secure: true` = HTTPS only (in dev on localhost, often `process.env.NODE_ENV === 'production'`)."
    },
    {
      "id": "njs-mcq-112",
      "number": 112,
      "topic": "Foundations",
      "question": "Checking whether a logged-in user has the admin role before allowing them to delete a product is an example of:",
      "options": [
        {
          "label": "A",
          "text": "Authorization"
        },
        {
          "label": "B",
          "text": "Validation"
        },
        {
          "label": "C",
          "text": "Authentication"
        },
        {
          "label": "D",
          "text": "Caching"
        }
      ],
      "correctIndex": 0,
      "explanation": "Checking whether a user's role permits deleting a resource is Authorization (access control).",
      "memoryTip": "Role/permission check (`admin` vs `user`) = Authorization (AuthZ)."
    },
    {
      "id": "njs-mcq-113",
      "number": 113,
      "topic": "Foundations",
      "question": "What is authentication?",
      "options": [
        {
          "label": "A",
          "text": "Validating form data"
        },
        {
          "label": "B",
          "text": "Verifying who the user is"
        },
        {
          "label": "C",
          "text": "Encrypting the database"
        },
        {
          "label": "D",
          "text": "Deciding what the user is allowed to do"
        }
      ],
      "correctIndex": 1,
      "explanation": "Authentication verifies who the user is (e.g., email/password or OAuth login).",
      "memoryTip": "AuthN (Authentication) = Identity ('Who are you?'); AuthZ (Authorization) = Access ('What can you do?')."
    },
    {
      "id": "njs-mcq-114",
      "number": 114,
      "topic": "Foundations",
      "question": "What is authorization?",
      "options": [
        {
          "label": "A",
          "text": "Creating a new account"
        },
        {
          "label": "B",
          "text": "Hashing a password"
        },
        {
          "label": "C",
          "text": "Deciding what a user is allowed to do"
        },
        {
          "label": "D",
          "text": "Verifying who the user is"
        }
      ],
      "correctIndex": 2,
      "explanation": "Authorization checks what permissions/roles the authenticated user has.",
      "memoryTip": "Authentication opens the building door; Authorization checks which rooms you're allowed inside."
    },
    {
      "id": "njs-mcq-115",
      "number": 115,
      "topic": "Foundations",
      "question": "The `sameSite` cookie option mainly helps protect against:",
      "options": [
        {
          "label": "A",
          "text": "SQL injection"
        },
        {
          "label": "B",
          "text": "Slow page loads"
        },
        {
          "label": "C",
          "text": "Image theft"
        },
        {
          "label": "D",
          "text": "CSRF attacks"
        }
      ],
      "correctIndex": 3,
      "explanation": "sameSite ('lax' or 'strict') restricts cross-site cookie sending to defend against CSRF attacks.",
      "memoryTip": "Pair them in memory: `httpOnly` -> XSS defense; `sameSite` -> CSRF defense; `secure` -> HTTPS only."
    },
    {
      "id": "njs-mcq-116",
      "number": 116,
      "topic": "Foundations",
      "question": "In Next.js 15 and later, how are cookies read in a Server Component?",
      "options": [
        {
          "label": "A",
          "text": "`useCookies()` from `react`"
        },
        {
          "label": "B",
          "text": "`localStorage.getItem()`"
        },
        {
          "label": "C",
          "text": "`const cookieStore = await cookies()` from `next/headers`"
        },
        {
          "label": "D",
          "text": "`document.cookie`"
        }
      ],
      "correctIndex": 2,
      "explanation": "cookies() from 'next/headers' is async in Next.js 15/16 and must be awaited.",
      "memoryTip": "Next.js 15/16 async APIs: `await cookies()`, `await headers()`, `await params`, `await searchParams`."
    },
    {
      "id": "njs-mcq-117",
      "number": 117,
      "topic": "Foundations",
      "question": "How should passwords be stored in the database?",
      "options": [
        {
          "label": "A",
          "text": "Hashed, for example with bcrypt"
        },
        {
          "label": "B",
          "text": "Encoded with Base64"
        },
        {
          "label": "C",
          "text": "As plain text"
        },
        {
          "label": "D",
          "text": "Inside a cookie"
        }
      ],
      "correctIndex": 0,
      "explanation": "Never store plain-text passwords; always hash them with a slow salted algorithm like bcrypt.",
      "memoryTip": "Base64 is reversible encoding, NOT security—always hash passwords with a salted slow hash (`bcrypt`/`argon2`)."
    },
    {
      "id": "njs-mcq-118",
      "number": 118,
      "topic": "Foundations",
      "question": "Which library is commonly used for global client state in a Next.js application?",
      "options": [
        {
          "label": "A",
          "text": "Zod"
        },
        {
          "label": "B",
          "text": "Mongoose"
        },
        {
          "label": "C",
          "text": "Axios"
        },
        {
          "label": "D",
          "text": "Zustand"
        }
      ],
      "correctIndex": 3,
      "explanation": "Zustand is a lightweight, hook-based global state library popular with Next.js.",
      "memoryTip": "Global client UI state -> Zustand; Server data cache -> RSC / TanStack Query; Validation -> Zod."
    },
    {
      "id": "njs-mcq-119",
      "number": 119,
      "topic": "Foundations",
      "question": "Which Zustand middleware saves the store's data in `localStorage`?",
      "options": [
        {
          "label": "A",
          "text": "`devtools`"
        },
        {
          "label": "B",
          "text": "`storage`"
        },
        {
          "label": "C",
          "text": "`persist`"
        },
        {
          "label": "D",
          "text": "`immer`"
        }
      ],
      "correctIndex": 2,
      "explanation": "Zustand's persist middleware automatically syncs store state to localStorage/sessionStorage.",
      "memoryTip": "`persist` from `zustand/middleware` survives page refreshes via `localStorage`."
    },
    {
      "id": "njs-mcq-120",
      "number": 120,
      "topic": "Foundations",
      "question": "Which function creates a Zustand store?",
      "options": [
        {
          "label": "A",
          "text": "`useStore` from `next`"
        },
        {
          "label": "B",
          "text": "`create` from `zustand`"
        },
        {
          "label": "C",
          "text": "`createStore` from `react`"
        },
        {
          "label": "D",
          "text": "`makeStore` from `zustand`"
        }
      ],
      "correctIndex": 1,
      "explanation": "create() from 'zustand' defines a custom state hook store.",
      "memoryTip": "Simple import: `import { create } from 'zustand'`."
    },
    {
      "id": "njs-mcq-121",
      "number": 121,
      "topic": "Foundations",
      "question": "Which function updates the state inside a Zustand store?",
      "options": [
        {
          "label": "A",
          "text": "`set`"
        },
        {
          "label": "B",
          "text": "`dispatch`"
        },
        {
          "label": "C",
          "text": "`update`"
        },
        {
          "label": "D",
          "text": "`setState` from React"
        }
      ],
      "correctIndex": 0,
      "explanation": "The set() function passed into create((set) => ...) updates store state immutably.",
      "memoryTip": "Zustand's `create((set, get) => ...)` gives `set` to update state and `get` to read current state."
    },
    {
      "id": "njs-mcq-122",
      "number": 122,
      "topic": "Foundations",
      "question": "Which function reads the current state inside a Zustand action?",
      "options": [
        {
          "label": "A",
          "text": "`select`"
        },
        {
          "label": "B",
          "text": "`read`"
        },
        {
          "label": "C",
          "text": "`fetch`"
        },
        {
          "label": "D",
          "text": "`get`"
        }
      ],
      "correctIndex": 3,
      "explanation": "The get() function reads the current store state inside actions.",
      "memoryTip": "`set()` writes state; `get()` reads the latest state inside a Zustand store action."
    },
    {
      "id": "njs-mcq-123",
      "number": 123,
      "topic": "Foundations",
      "question": "Does Zustand require a Provider component to wrap the app?",
      "options": [
        {
          "label": "A",
          "text": "No"
        },
        {
          "label": "B",
          "text": "Yes, always"
        },
        {
          "label": "C",
          "text": "Yes, but only in production"
        },
        {
          "label": "D",
          "text": "Yes, but only in layouts"
        }
      ],
      "correctIndex": 0,
      "explanation": "Unlike Redux or React Context, Zustand stores work directly via hooks with no Provider wrapper.",
      "memoryTip": "Biggest Zustand perk vs Redux/Context: NO `<Provider>` wrapper needed in `layout.tsx`!"
    },
    {
      "id": "njs-mcq-124",
      "number": 124,
      "topic": "Foundations",
      "question": "What is local state?",
      "options": [
        {
          "label": "A",
          "text": "State shared across the whole app"
        },
        {
          "label": "B",
          "text": "Data stored in the database"
        },
        {
          "label": "C",
          "text": "Data stored in cookies"
        },
        {
          "label": "D",
          "text": "State that belongs to a single component, usually created with `useState`"
        }
      ],
      "correctIndex": 3,
      "explanation": "Local state lives inside a single component (e.g., input text or modal toggle via useState).",
      "memoryTip": "Local = lives in 1 component (`useState`), destroyed when that component unmounts."
    },
    {
      "id": "njs-mcq-125",
      "number": 125,
      "topic": "Foundations",
      "question": "What is global state?",
      "options": [
        {
          "label": "A",
          "text": "Environment variables"
        },
        {
          "label": "B",
          "text": "State that is shared across many components"
        },
        {
          "label": "C",
          "text": "State stored only on the server"
        },
        {
          "label": "D",
          "text": "State used by one component only"
        }
      ],
      "correctIndex": 1,
      "explanation": "Global state is shared across multiple unrelated components (e.g., cart items or theme).",
      "memoryTip": "Global = shared across distant components (cart, theme, user UI preferences)."
    },
    {
      "id": "njs-mcq-126",
      "number": 126,
      "topic": "Foundations",
      "question": "How is a parallel route slot named in the App Router?",
      "options": [
        {
          "label": "A",
          "text": "`(analytics)`"
        },
        {
          "label": "B",
          "text": "`_analytics`"
        },
        {
          "label": "C",
          "text": "`@analytics`"
        },
        {
          "label": "D",
          "text": "`[analytics]`"
        }
      ],
      "correctIndex": 2,
      "explanation": "Parallel route slots are named with an @ prefix, such as @analytics or @modal.",
      "memoryTip": "Folder symbol cheat sheet: `@slot` = Parallel, `(group)` = Route Group, `[id]` = Dynamic, `(.)` = Intercepting."
    },
    {
      "id": "njs-mcq-127",
      "number": 127,
      "topic": "Foundations",
      "question": "During a full-page load, which file is rendered in a parallel route slot when Next.js cannot recover an active route match for that slot?",
      "options": [
        {
          "label": "A",
          "text": "`not-found.tsx`"
        },
        {
          "label": "B",
          "text": "`default.tsx`"
        },
        {
          "label": "C",
          "text": "`fallback.tsx`"
        },
        {
          "label": "D",
          "text": "`page.tsx`"
        }
      ],
      "correctIndex": 1,
      "explanation": "Soft navigation preserves a parallel slot's active page, while default.tsx is rendered on a hard reload when the slot has no matching subpath (and Next.js 16 requires explicit default.tsx files for all parallel slots).",
      "memoryTip": "Next.js 16 rule: EVERY `@slot` parallel route must include a `default.tsx` fallback or builds fail!"
    },
    {
      "id": "njs-mcq-128",
      "number": 128,
      "topic": "Foundations",
      "question": "What do parallel routes allow you to do?",
      "options": [
        {
          "label": "A",
          "text": "Run two servers at once"
        },
        {
          "label": "B",
          "text": "Create two root layouts"
        },
        {
          "label": "C",
          "text": "Render more than one page in the same layout at the same time"
        },
        {
          "label": "D",
          "text": "Fetch data in parallel"
        }
      ],
      "correctIndex": 2,
      "explanation": "Parallel routes render multiple independent pages simultaneously within the same layout.",
      "memoryTip": "Parallel routes = multiple independent pages (`@analytics`, `@team`) rendered side-by-side in one `layout.tsx`."
    },
    {
      "id": "njs-mcq-129",
      "number": 129,
      "topic": "Foundations",
      "question": "How does a layout receive the content of a parallel route slot such as `@team`?",
      "options": [
        {
          "label": "A",
          "text": "As a prop named `team`"
        },
        {
          "label": "B",
          "text": "Only through `children`"
        },
        {
          "label": "C",
          "text": "Through an environment variable"
        },
        {
          "label": "D",
          "text": "Through React Context"
        }
      ],
      "correctIndex": 0,
      "explanation": "A folder named @team is automatically injected into layout.tsx as a prop named team.",
      "memoryTip": "Drop the `@`: `@team` becomes the `team` prop in `layout.tsx` alongside `children`."
    },
    {
      "id": "njs-mcq-130",
      "number": 130,
      "topic": "Foundations",
      "question": "Do parallel route slots such as `@analytics` appear in the URL?",
      "options": [
        {
          "label": "A",
          "text": "Yes, as a query parameter"
        },
        {
          "label": "B",
          "text": "Yes, but only in production"
        },
        {
          "label": "C",
          "text": "Yes, always"
        },
        {
          "label": "D",
          "text": "No"
        }
      ],
      "correctIndex": 3,
      "explanation": "Slot folders (@analytics) do not appear in the URL path—they only structure layout slots.",
      "memoryTip": "Like `(groups)`, `@slots` NEVER appear in the browser URL path."
    },
    {
      "id": "njs-mcq-131",
      "number": 131,
      "topic": "Foundations",
      "question": "Which convention intercepts a route at the same level?",
      "options": [
        {
          "label": "A",
          "text": "`(...)`"
        },
        {
          "label": "B",
          "text": "`(..)`"
        },
        {
          "label": "C",
          "text": "`(.)`"
        },
        {
          "label": "D",
          "text": "`[.]`"
        }
      ],
      "correctIndex": 2,
      "explanation": "(.) intercepts a route at the same directory level (e.g., opening a modal on link click).",
      "memoryTip": "Intercepting dots match relative paths: `(.)` same level, `(..)` 1 level up, `(...)` from `app/` root."
    },
    {
      "id": "njs-mcq-132",
      "number": 132,
      "topic": "Foundations",
      "question": "Which component is used to display optimized images in Next.js?",
      "options": [
        {
          "label": "A",
          "text": "`<Img>` from `next/media`"
        },
        {
          "label": "B",
          "text": "`<Picture>` from `next/picture`"
        },
        {
          "label": "C",
          "text": "`<img>` from HTML"
        },
        {
          "label": "D",
          "text": "`<Image>` from `next/image`"
        }
      ],
      "correctIndex": 3,
      "explanation": "<Image> from 'next/image' optimizes, resizes, and lazy-loads images automatically.",
      "memoryTip": "Always `import Image from 'next/image'` for automatic WebP/AVIF conversion, resizing, and CLS prevention."
    },
    {
      "id": "njs-mcq-133",
      "number": 133,
      "topic": "Foundations",
      "question": "Which function is used to lazy-load a component, so that its code is downloaded only when it is needed?",
      "options": [
        {
          "label": "A",
          "text": "`loadComponent()` from `next/load`"
        },
        {
          "label": "B",
          "text": "`dynamic()` from `next/dynamic`"
        },
        {
          "label": "C",
          "text": "`defer()` from `next/script`"
        },
        {
          "label": "D",
          "text": "`lazyImport()` from `next/lazy`"
        }
      ],
      "correctIndex": 1,
      "explanation": "dynamic(() => import(...)) from 'next/dynamic' splits heavy components into separate chunks loaded on demand.",
      "memoryTip": "`dynamic(() => import('./Heavy'))` from `next/dynamic` splits heavy client code out of the initial bundle."
    },
    {
      "id": "njs-mcq-134",
      "number": 134,
      "topic": "Foundations",
      "question": "How does `next/image` help prevent layout shift?",
      "options": [
        {
          "label": "A",
          "text": "By requiring `width` and `height` (or `fill`) so space is reserved"
        },
        {
          "label": "B",
          "text": "By loading every image first"
        },
        {
          "label": "C",
          "text": "By removing images on mobile"
        },
        {
          "label": "D",
          "text": "By converting images to text"
        }
      ],
      "correctIndex": 0,
      "explanation": "Specifying width and height lets the browser reserve space before the image downloads, preventing CLS.",
      "memoryTip": "Known `width` + `height` (or `fill` inside a sized box) reserves layout space upfront -> zero CLS jump."
    },
    {
      "id": "njs-mcq-135",
      "number": 135,
      "topic": "Foundations",
      "question": "By default, images below the visible part of the page are loaded by `next/image`:",
      "options": [
        {
          "label": "A",
          "text": "Only after the user clicks them"
        },
        {
          "label": "B",
          "text": "Never"
        },
        {
          "label": "C",
          "text": "All at once when the page loads"
        },
        {
          "label": "D",
          "text": "Lazily, when they come near the viewport"
        }
      ],
      "correctIndex": 3,
      "explanation": "next/image lazy-loads off-screen images by default as they approach the viewport; use preload (Next.js 16) for critical above-the-fold LCP hero images.",
      "memoryTip": "Below-the-fold images lazy-load automatically; mark hero LCP images with `preload` in Next.js 16."
    },
    {
      "id": "njs-mcq-136",
      "number": 136,
      "topic": "Foundations",
      "question": "Which `next.config.ts` option allows images from an external domain?",
      "options": [
        {
          "label": "A",
          "text": "`images.cdn`"
        },
        {
          "label": "B",
          "text": "`images.remotePatterns`"
        },
        {
          "label": "C",
          "text": "`externalImages`"
        },
        {
          "label": "D",
          "text": "`images.allowAll`"
        }
      ],
      "correctIndex": 1,
      "explanation": "External image hostnames must be whitelisted under images.remotePatterns in next.config.ts.",
      "memoryTip": "Always configure `images.remotePatterns` in `next.config.ts` (replaces deprecated `images.domains`)."
    },
    {
      "id": "njs-mcq-137",
      "number": 137,
      "topic": "Foundations",
      "question": "How does `next/font/google` load Google Fonts?",
      "options": [
        {
          "label": "A",
          "text": "Downloads the fonts at build time and serves them from your own domain"
        },
        {
          "label": "B",
          "text": "Loads them only on mobile"
        },
        {
          "label": "C",
          "text": "Loads them from Google on every request"
        },
        {
          "label": "D",
          "text": "Converts them to images"
        }
      ],
      "correctIndex": 0,
      "explanation": "next/font/google downloads fonts during build and self-hosts them from your own server.",
      "memoryTip": "`next/font/google` downloads fonts ONCE at build time and self-hosts them—zero browser requests to Google."
    },
    {
      "id": "njs-mcq-138",
      "number": 138,
      "topic": "Foundations",
      "question": "What is a main benefit of `next/font`?",
      "options": [
        {
          "label": "A",
          "text": "It translates text"
        },
        {
          "label": "B",
          "text": "It adds animations to text"
        },
        {
          "label": "C",
          "text": "It removes all CSS"
        },
        {
          "label": "D",
          "text": "No layout shift from fonts and no extra request to Google from the browser"
        }
      ],
      "correctIndex": 3,
      "explanation": "Self-hosting fonts removes external Google requests and prevents layout shift (FOUT/CLS).",
      "memoryTip": "`next/font` = privacy (no runtime Google ping) + performance (zero layout shift via CSS `size-adjust`)."
    },
    {
      "id": "njs-mcq-139",
      "number": 139,
      "topic": "Foundations",
      "question": "Which function is used to create dynamic page titles and descriptions based on route parameters?",
      "options": [
        {
          "label": "A",
          "text": "`generateMetadata`"
        },
        {
          "label": "B",
          "text": "`setTitle`"
        },
        {
          "label": "C",
          "text": "`useMetadata`"
        },
        {
          "label": "D",
          "text": "`getStaticProps`"
        }
      ],
      "correctIndex": 0,
      "explanation": "generateMetadata() dynamically generates page titles and descriptions from route params or fetched data.",
      "memoryTip": "Static head tags = `export const metadata`; dynamic per-ID head tags = `export async function generateMetadata()`."
    },
    {
      "id": "njs-mcq-140",
      "number": 140,
      "topic": "Foundations",
      "question": "Which file tells search engines which pages they are allowed to crawl?",
      "options": [
        {
          "label": "A",
          "text": "`manifest.ts`"
        },
        {
          "label": "B",
          "text": "`sitemap.ts`"
        },
        {
          "label": "C",
          "text": "`robots.ts`"
        },
        {
          "label": "D",
          "text": "`metadata.ts`"
        }
      ],
      "correctIndex": 2,
      "explanation": "app/robots.ts generates /robots.txt specifying allow/disallow rules for search engine crawlers.",
      "memoryTip": "`robots.ts` = Rules for crawlers (allow/disallow); `sitemap.ts` = Map of all public URLs."
    },
    {
      "id": "njs-mcq-141",
      "number": 141,
      "topic": "Foundations",
      "question": "Which file gives search engines a list of the URLs on your website?",
      "options": [
        {
          "label": "A",
          "text": "`layout.tsx`"
        },
        {
          "label": "B",
          "text": "`sitemap.ts`"
        },
        {
          "label": "C",
          "text": "`robots.ts`"
        },
        {
          "label": "D",
          "text": "`route.ts`"
        }
      ],
      "correctIndex": 1,
      "explanation": "app/sitemap.ts generates /sitemap.xml listing indexable URLs for search engines.",
      "memoryTip": "SiteMAP = list of URLs (`/sitemap.xml`); ROBOTS = crawler permissions (`/robots.txt`)."
    },
    {
      "id": "njs-mcq-142",
      "number": 142,
      "topic": "Foundations",
      "question": "How is static metadata added to a page or layout?",
      "options": [
        {
          "label": "A",
          "text": "`document.title = \"...\"`"
        },
        {
          "label": "B",
          "text": "`useMetadata({ ... })`"
        },
        {
          "label": "C",
          "text": "`<Head>` from `next/head` in the App Router"
        },
        {
          "label": "D",
          "text": "`export const metadata = { ... }`"
        }
      ],
      "correctIndex": 3,
      "explanation": "Static metadata is declared by exporting a metadata object from layout.tsx or page.tsx.",
      "memoryTip": "App Router never uses `next/head`—export a `metadata` object (or `generateMetadata`) from Server Components only."
    },
    {
      "id": "njs-mcq-143",
      "number": 143,
      "topic": "Foundations",
      "question": "What do Open Graph tags control?",
      "options": [
        {
          "label": "A",
          "text": "Which users can log in"
        },
        {
          "label": "B",
          "text": "How a link preview looks when the page is shared on social media"
        },
        {
          "label": "C",
          "text": "Which pages are cached"
        },
        {
          "label": "D",
          "text": "How fast the page loads"
        }
      ],
      "correctIndex": 1,
      "explanation": "Open Graph (og:*) tags customize the title, description, and preview card image on social shares.",
      "memoryTip": "Open Graph (`og:title`, `og:image`) = rich preview card when pasting a link into WhatsApp, LinkedIn, or X."
    },
    {
      "id": "njs-mcq-144",
      "number": 144,
      "topic": "Foundations",
      "question": "How do you make every page title end with \"| My Shop\"?",
      "options": [
        {
          "label": "A",
          "text": "`title: \"My Shop\" + page`"
        },
        {
          "label": "B",
          "text": "`title: { suffix: \"My Shop\" }`"
        },
        {
          "label": "C",
          "text": "`title: { template: \"%s | My Shop\", default: \"My Shop\" }`"
        },
        {
          "label": "D",
          "text": "`titleSuffix: \"My Shop\"`"
        }
      ],
      "correctIndex": 2,
      "explanation": "title.template ('%s | My Shop') automatically appends the brand suffix to child page titles.",
      "memoryTip": "`%s` is replaced by each child page's title, while `default` acts as the fallback if a page sets no title."
    },
    {
      "id": "njs-mcq-145",
      "number": 145,
      "topic": "Foundations",
      "question": "In Next.js 16, the file used to intercept requests before they reach a route is named:",
      "options": [
        {
          "label": "A",
          "text": "`middleware.ts`"
        },
        {
          "label": "B",
          "text": "`interceptor.ts`"
        },
        {
          "label": "C",
          "text": "`guard.ts`"
        },
        {
          "label": "D",
          "text": "`proxy.ts`"
        }
      ],
      "correctIndex": 3,
      "explanation": "Next.js 16 renamed middleware.ts to proxy.ts (running on the Node.js runtime) to intercept requests before routing.",
      "memoryTip": "Next.js 16 headline change: `middleware.ts` -> `proxy.ts` (and `export function proxy()`)."
    },
    {
      "id": "njs-mcq-146",
      "number": 146,
      "topic": "Foundations",
      "question": "Which config option limits `proxy.ts` to run only on specific paths?",
      "options": [
        {
          "label": "A",
          "text": "`include`"
        },
        {
          "label": "B",
          "text": "`matcher`"
        },
        {
          "label": "C",
          "text": "`paths`"
        },
        {
          "label": "D",
          "text": "`routes`"
        }
      ],
      "correctIndex": 1,
      "explanation": "export const config = { matcher: [...] } restricts proxy.ts to matching URL paths only.",
      "memoryTip": "Always set `export const config = { matcher: [...] }` so `proxy.ts` skips static files and images."
    },
    {
      "id": "njs-mcq-147",
      "number": 147,
      "topic": "Foundations",
      "question": "What is the name of the function exported from `proxy.ts` in Next.js 16?",
      "options": [
        {
          "label": "A",
          "text": "`middleware`"
        },
        {
          "label": "B",
          "text": "`intercept`"
        },
        {
          "label": "C",
          "text": "`proxy`"
        },
        {
          "label": "D",
          "text": "`handler`"
        }
      ],
      "correctIndex": 2,
      "explanation": "proxy.ts exports a function named proxy(request: NextRequest).",
      "memoryTip": "Filename and function match: `proxy.ts` exports `export function proxy(request: NextRequest)`."
    },
    {
      "id": "njs-mcq-148",
      "number": 148,
      "topic": "Foundations",
      "question": "Where is the `proxy.ts` file placed?",
      "options": [
        {
          "label": "A",
          "text": "In the project root (or `src/`), at the same level as `app/`"
        },
        {
          "label": "B",
          "text": "Inside `app/api/`"
        },
        {
          "label": "C",
          "text": "Inside every route folder"
        },
        {
          "label": "D",
          "text": "Inside `public/`"
        }
      ],
      "correctIndex": 0,
      "explanation": "Place proxy.ts in the project root (or src/ if using src/app) alongside the app/ directory.",
      "memoryTip": "Place `proxy.ts` as a sibling to `app/` (project root, or `src/proxy.ts` if using `src/app/`)."
    },
    {
      "id": "njs-mcq-149",
      "number": 149,
      "topic": "Foundations",
      "question": "Which function lets the request continue to its route without changes?",
      "options": [
        {
          "label": "A",
          "text": "`NextResponse.pass()`"
        },
        {
          "label": "B",
          "text": "`NextResponse.skip()`"
        },
        {
          "label": "C",
          "text": "`NextResponse.next()`"
        },
        {
          "label": "D",
          "text": "`NextResponse.continue()`"
        }
      ],
      "correctIndex": 2,
      "explanation": "NextResponse.next() allows the request to proceed normally to its target route.",
      "memoryTip": "Three `proxy.ts` returns: `NextResponse.next()` (pass), `.redirect()` (change URL), `.rewrite()` (hide internal URL)."
    },
    {
      "id": "njs-mcq-150",
      "number": 150,
      "topic": "Foundations",
      "question": "How do you redirect a user to `/login` from `proxy.ts`?",
      "options": [
        {
          "label": "A",
          "text": "`NextResponse.redirect(new URL(\"/login\", request.url))`"
        },
        {
          "label": "B",
          "text": "`window.location = \"/login\"`"
        },
        {
          "label": "C",
          "text": "`router.push(\"/login\")`"
        },
        {
          "label": "D",
          "text": "`redirect(\"/login\")` from `react`"
        }
      ],
      "correctIndex": 0,
      "explanation": "NextResponse.redirect(new URL('/login', request.url)) redirects unauthenticated requests to /login.",
      "memoryTip": "`NextResponse.redirect()` requires an absolute URL, so always wrap relative paths with `new URL('/login', request.url)`."
    }
  ],
  "threeMarks": [
    {
      "id": "njs-3m-1",
      "number": 1,
      "marks": 3,
      "topic": "01. Introduction to Next.js",
      "question": "What is Next.js? Explain any four of its key features, giving a suitable example of each.",
      "answer": "**Next.js** is a full-stack React framework for building fast, SEO-friendly web applications using the **App Router** (`Next.js 16`).\n\n**Four Key Features:**\n1. **File-Based Routing:** Every `page.tsx` inside `app/` automatically becomes a URL route (e.g., `app/about/page.tsx` → `/about`).\n2. **Server & Client Components:** Components run on the server by default (smaller JS bundle, direct DB access), with `\"use client\"` for interactive UI.\n3. **Flexible Rendering & Caching:** Supports Static (SSG), Dynamic (SSR), and Incremental Static Regeneration (ISR) per route.\n4. **Built-in Backend & Optimizations:** Includes Route Handlers (`route.ts`), Server Actions (`\"use server\"`), and `<Image>` / `next/font`.",
      "studyGuide": {
        "concept": "React on its own only knows how to render UI components in memory—it doesn't ship a router, a server runtime, or image/font pipelines. Next.js wraps React in a complete full-stack architecture so one codebase handles URL routing, server-side HTML generation, backend mutations, and browser interactivity seamlessly.",
        "memoryTrick": "Remember the 4 pillars **F-S-R-B**: **F**ile routing (`app/`), **S**erver/Client Components, **R**endering modes (SSG/SSR/ISR), **B**ackend & Built-ins (`route.ts`, `'use server'`, `<Image>`).",
        "relatedQuestions": [
          "Q: When is plain React (Vite) preferred over Next.js? — When building an internal tool or offline SPA that needs zero SEO, no server runtime, or embeds inside another host app.",
          "Q: Does Next.js include a built-in database? — No; Next.js provides the server runtime (Route Handlers and Server Actions), while you connect an external database like MongoDB or Postgres.",
          "Q: What compiler powers `next dev` and `next build` by default in Next.js 16? — Turbopack, delivering much faster local startup and Fast Refresh."
        ]
      }
    },
    {
      "id": "njs-3m-2",
      "number": 2,
      "marks": 3,
      "topic": "01. Introduction to Next.js",
      "question": "What is the difference between a library and a framework? Explain why React is called a library and Next.js is called a framework, with examples.",
      "answer": "| Feature | Library (React) | Framework (Next.js) |\n|---|---|---|\n| **Control** | **You** call the library when needed | **Framework** calls your code & controls structure |\n| **Scope** | Handles **UI only** (components, state) | Full app stack (routing, SSR, APIs, optimization) |\n| **Setup** | You install router, SEO, build tools yourself | Built-in conventions (`app/page.tsx`, `layout.tsx`) |\n\n- **React (Library):** Only builds UI components (`useState`, JSX); you decide how to handle routing or data fetching.\n- **Next.js (Framework):** Built on top of React; enforces a folder structure (`app/`), handles routing, rendering, and backend APIs automatically.",
      "studyGuide": {
        "concept": "The core difference between a library and a framework is **Inversion of Control** (often called the Hollywood Principle: 'Don't call us, we'll call you'). With React, you assemble your own app structure and call React to render components; with Next.js, you place files in specific folders (`app/page.tsx`, `layout.tsx`) and Next.js decides when to call your components on the server or browser.",
        "memoryTrick": "**L**ibrary = **L**egs you move yourself (React); **F**ramework = **F**actory conveyor belt that calls your files in order (Next.js).",
        "relatedQuestions": [
          "Q: What is Inversion of Control in a web framework? — The framework owns the request lifecycle and invokes your exported functions (`page.tsx`, `GET`, `proxy`) at the right stage.",
          "Q: Can you use React libraries like Zustand or Zod inside Next.js? — Yes; because Next.js is built on React and Node.js/TypeScript, standard ecosystem libraries plug right in."
        ]
      }
    },
    {
      "id": "njs-3m-3",
      "number": 3,
      "marks": 3,
      "topic": "01. Introduction to Next.js",
      "question": "What problems does a traditional React single-page application (SPA) have? How does Next.js solve them?",
      "answer": "**Problems in a Traditional React SPA:**\n1. **Poor SEO:** Server sends an almost empty `<div id=\"root\"></div>`, so search crawlers see blank HTML initially.\n2. **Slow Initial Load:** Browser must download and run a large JS bundle before rendering content.\n3. **No Built-in Backend/Routing:** Requires extra libraries (`react-router`, separate Express server).\n\n**How Next.js Solves Them:**\n- **Pre-renders HTML on the server** (SSR/SSG) so users and search engines get full HTML immediately.\n- **Server Components & Code Splitting** send minimal JavaScript to the browser.\n- Provides built-in **App Router**, **Route Handlers**, and **Server Actions**.",
      "studyGuide": {
        "concept": "In a traditional React SPA, the server returns an almost empty HTML file (`<div id=\"root\"></div>`) plus a big JavaScript bundle. The user stares at a blank screen until the browser downloads JS, parses React, fetches API data, and finally paints the DOM—hurting both SEO crawlers and slow mobile connections. Next.js shifts initial rendering and data fetching onto the server so meaningful HTML arrives on the very first byte.",
        "memoryTrick": "SPA = **E**mpty HTML + **B**ig JS + **E**xtra libraries (`E-B-E`); Next.js fixes all three with **Pre-rendered HTML + Server Components + Built-in App Router/Backend**.",
        "relatedQuestions": [
          "Q: What is hydration in Next.js? — After pre-rendered HTML paints instantly in the browser, React attaches event listeners and state to Client Components to make them interactive.",
          "Q: Why does a React SPA create a 'network waterfall' on page load? — The browser must download HTML -> download JS -> boot React -> call `useEffect` -> fetch API data sequentially before showing content."
        ]
      }
    },
    {
      "id": "njs-3m-4",
      "number": 4,
      "marks": 3,
      "topic": "02. Project Setup & Structure",
      "question": "What is the `public/` folder? How are the files inside it accessed in the browser? Explain with an example.",
      "answer": "The **`public/`** folder stores **static assets** (images, icons, fonts, `robots.txt`, PDFs) that do not need compilation.\n\n- Files inside `public/` are served directly from the **root URL (`/`)** without writing `public` in the path.\n- **Example:** If you place `logo.png` at `public/images/logo.png`, access it as `/images/logo.png`:\n```tsx\nimport Image from \"next/image\";\n\nexport default function Header() {\n  return <Image src=\"/images/logo.png\" alt=\"Logo\" width={120} height={40} />;\n}\n```",
      "studyGuide": {
        "concept": "Next.js compiles and bundles everything inside `app/` or `src/`, renaming assets with hashes. In contrast, the `public/` folder is a raw passthrough directory mapped straight to the website's root URL (`/`), which is why static files like `favicon.ico`, PDFs, or brand images work predictably without imports.",
        "memoryTrick": "**Public = Root `/` (drop the word `public`)**: `public/images/logo.png` -> `/images/logo.png`, NEVER `/public/images/logo.png`.",
        "relatedQuestions": [
          "Q: Can a file in `public/` have the same URL path as a route in `app/`? — No; a conflict between `public/` and an `app/` page or route causes a build/routing conflict.",
          "Q: Should secret files or `.env` ever be placed inside `public/`? — Never; everything in `public/` is directly downloadable by anyone on the internet."
        ]
      }
    },
    {
      "id": "njs-3m-7",
      "number": 5,
      "marks": 3,
      "topic": "03. Routing and Navigation",
      "question": "What is the difference between catch-all `[...slug]` and optional catch-all `[[...slug]]` routes? Give example URLs that each one matches.",
      "answer": "| Route Type | Syntax | Matches Root Segment? | Example File & Matched URLs |\n|---|---|---|---|\n| **Catch-All** | `[...slug]` | **No** (needs ≥ 1 segment) | `app/docs/[...slug]/page.tsx` matches `/docs/a`, `/docs/a/b`, **not** `/docs` |\n| **Optional Catch-All** | `[[...slug]]` | **Yes** (0 or more segments) | `app/docs/[[...slug]]/page.tsx` matches `/docs`, `/docs/a`, `/docs/a/b` |\n\n- For `/docs`, `slug` is `undefined` in `[[...slug]]`; for `/docs/a/b`, `slug` is `[\"a\", \"b\"]`.",
      "studyGuide": {
        "concept": "Dynamic `[slug]` only grabs a single path segment (like `/docs/intro`), which breaks on arbitrarily deep paths like `/docs/api/auth/cookies`. Spread syntax `[...slug]` captures every remaining segment into a string array; adding a second set of brackets `[[...slug]]` tells Next.js that even zero trailing segments (`/docs` itself) should land on the same page.",
        "memoryTrick": "**1 bracket `[...slug]` = ≥1 segment** (skips base `/docs`); **2 brackets `[[...slug]]` = ≥0 segments** (includes base `/docs`, where `slug` is `undefined`).",
        "relatedQuestions": [
          "Q: What is `slug` equal to in `app/docs/[[...slug]]/page.tsx` when visiting `/docs` vs `/docs/a/b`? — `undefined` for `/docs`, and `['a', 'b']` for `/docs/a/b`.",
          "Q: How do you read `slug` in a Next.js 16 page component? — Await the `params` Promise: `const { slug } = await params;`."
        ]
      }
    },
    {
      "id": "njs-3m-8",
      "number": 6,
      "marks": 3,
      "topic": "03. Routing and Navigation",
      "question": "What are route groups `(group)`? Explain how they help organize routes without changing the URL, with a folder structure.",
      "answer": "**Route Groups** are folders wrapped in parentheses like `(auth)` or `(marketing)` inside `app/`.\n\n- They **organize related routes and layouts** cleanly without adding the folder name to the URL.\n- **Example Folder Structure:**\n```text\napp/\n├── (auth)/\n│   ├── layout.tsx        <-- Auth-only layout (centered card)\n│   ├── login/page.tsx    --> URL: /login (NOT /auth/login)\n│   └── signup/page.tsx   --> URL: /signup\n└── (shop)/\n    └── products/page.tsx --> URL: /products\n```",
      "studyGuide": {
        "concept": "In folder-based routing, every folder normally adds a segment to the URL—which becomes awkward when you want `/login` and `/signup` to share a centered auth layout without turning their URLs into `/auth/login`. Wrapping a folder name in parentheses `(auth)` marks it as organizational-only: Next.js lets you scope a `layout.tsx` to it while stripping `(auth)` from the public URL.",
        "memoryTrick": "**Parentheses `(group)` = URL ghost**: organizes files & layouts, vanishes from the URL.",
        "relatedQuestions": [
          "Q: What happens if two route groups `(a)/about/page.tsx` and `(b)/about/page.tsx` resolve to the same URL `/about`? — Next.js throws a build error because two pages claim the exact same URL.",
          "Q: How do you create multiple completely separate Root Layouts in one Next.js app? — Remove the top `app/layout.tsx` and put a root `layout.tsx` (with `<html>` and `<body>`) inside each route group like `(marketing)` and `(admin)`."
        ]
      }
    },
    {
      "id": "njs-3m-9",
      "number": 7,
      "marks": 3,
      "topic": "03. Routing and Navigation",
      "question": "What is the difference between the `<Link>` component and the HTML `<a>` tag? Why should `<Link>` be used for navigation inside a Next.js application?",
      "answer": "| Feature | `<Link>` (`next/link`) | HTML `<a>` Tag |\n|---|---|---|\n| **Navigation Type** | Client-side navigation (SPA-like) | Full browser page reload |\n| **State & Layout** | Keeps shared layout & React state intact | Resets all JS state & reloads CSS/JS |\n| **Speed** | Prefetches routes in background (fast) | Slower full HTTP round-trip |\n\n- **Why use `<Link>`:** Gives instant transitions without flashing/reloading, preserves layout state, and prefetches pages automatically. Use `<a>` only for external URLs.",
      "studyGuide": {
        "concept": "Clicking a plain HTML `<a>` tag forces the browser to discard the entire JavaScript runtime, re-download stylesheets/scripts, and rebuild the page from scratch. Next.js's `<Link>` intercepts the click, fetches only the small RSC payload for the target route (often already prefetched when the link scrolled into view), and swaps `{children}` in place while keeping layouts mounted.",
        "memoryTrick": "`<Link>` = **S-P-L** (**S**PA speed, **P**refetching, **L**ayout state preserved); `<a>` = full reload (external links only).",
        "relatedQuestions": [
          "Q: When does `<Link>` prefetch routes in production? — Automatically when the link enters the viewport (static routes are prefetched, and prefetching only runs in production builds, not `next dev`).",
          "Q: When should you still use a plain `<a>` tag in Next.js? — For external websites, file downloads (`download`), `mailto:`/`tel:` links, or when you deliberately want a hard browser refresh."
        ]
      }
    },
    {
      "id": "njs-3m-11",
      "number": 8,
      "marks": 3,
      "topic": "04. Layouts",
      "question": "What is layout persistence? What stays the same when a user moves between pages that share a layout?",
      "answer": "**Layout Persistence** means that when a user navigates between sibling or child pages that share a `layout.tsx`, Next.js **only re-renders the changing `{children}` page** and keeps the layout mounted.\n\n**What stays the same during navigation:**\n- **Shared UI:** Navbar, sidebar, footer.\n- **React State & DOM:** Input text, scroll position, toggle states, audio/video playback inside the layout are preserved without resetting.",
      "studyGuide": {
        "concept": "When you move from `/dashboard/overview` to `/dashboard/settings`, both URLs live beneath `app/dashboard/layout.tsx`. React reconciles the tree and sees the same `DashboardLayout` instance at the same position, so it leaves the sidebar DOM and React state untouched and only swaps the inner `{children}` slot.",
        "memoryTrick": "**Layout = Lasts** (state & DOM survive navigation); **Template (`template.tsx`) = Tears down & remounts** on every navigation.",
        "relatedQuestions": [
          "Q: When would you use `template.tsx` instead of `layout.tsx`? — When you WANT state reset or `useEffect` / CSS entry animations to re-run on every single route navigation.",
          "Q: Does a layout re-fetch its own server data when navigating between child pages? — On client-side `<Link>` navigation, preserved layouts are not re-rendered unless `router.refresh()` or a Server Action revalidation runs."
        ]
      }
    },
    {
      "id": "njs-3m-12",
      "number": 9,
      "marks": 3,
      "topic": "04. Layouts",
      "question": "How is a nested layout created? Explain with an example of a dashboard layout that has a sidebar.",
      "answer": "A **nested layout** is created by placing a `layout.tsx` file inside a subfolder (e.g., `app/dashboard/layout.tsx`). It automatically wraps all pages inside that folder while still sitting inside the root layout.\n\n**Example (`app/dashboard/layout.tsx`):**\n```tsx\nimport Link from \"next/link\";\n\nexport default function DashboardLayout({ children }: { children: React.ReactNode }) {\n  return (\n    <div className=\"flex min-h-screen\">\n      <aside className=\"w-56 border-r p-4\">\n        <Link href=\"/dashboard\">Overview</Link>\n        <Link href=\"/dashboard/settings\">Settings</Link>\n      </aside>\n      <main className=\"flex-1 p-6\">{children}</main>\n    </div>\n  );\n}\n```",
      "studyGuide": {
        "concept": "Layouts compose like Russian nesting dolls following the folder tree. Dropping `layout.tsx` inside `app/dashboard/` doesn't replace `app/layout.tsx`—instead, Next.js nests `DashboardLayout` inside `RootLayout`'s `{children}`, and nests every page under `app/dashboard/` inside `DashboardLayout`'s `{children}`.",
        "memoryTrick": "Root `app/layout.tsx` owns `<html>`/`<body>` **once**; nested `layout.tsx` files NEVER repeat `<html>` or `<body>`.",
        "relatedQuestions": [
          "Q: Can a nested `layout.tsx` access `params` of a dynamic folder like `app/shop/[category]/layout.tsx`? — Yes; it receives `params: Promise<{ category: string }>` (await it in Next.js 16), though it cannot access `searchParams`.",
          "Q: How do you apply a dashboard layout WITHOUT adding `/dashboard` to child URLs? — Wrap the folder in parentheses as a Route Group: `app/(dashboard)/layout.tsx`."
        ]
      }
    },
    {
      "id": "njs-3m-14",
      "number": 10,
      "marks": 3,
      "topic": "05. Server & Client Components",
      "question": "Explain Server Components and Client Components with an example of each. When should you use a Client Component instead of a Server Component?",
      "answer": "- **Server Components (Default in App Router):** Run only on the server; can directly query databases, read env secrets, and send zero component JS to the browser.\n  - *Example:* Fetching and displaying a product list from DB in `app/products/page.tsx`.\n- **Client Components (`\"use client\"`):** Run in the browser (plus SSR HTML); required for interactivity.\n  - *Example:* A counter or search filter using `useState` and `onClick`.\n\n**When to use a Client Component:**\nUse it only when you need **React hooks** (`useState`, `useEffect`), **event handlers** (`onClick`, `onChange`), or **browser APIs** (`localStorage`, `window`).",
      "studyGuide": {
        "concept": "Every component in `app/` starts on the server so heavy libraries, database drivers, and secret tokens never ship to users' phones. You only cross into the browser with `'use client'` at the exact interactive edges (buttons, inputs, modals)—keeping the client JavaScript bundle tiny while still getting rich interactivity.",
        "memoryTrick": "**Server = Fetch & Protect** (default, `async`, DB/secrets, 0 KB JS); **Client = Click & State** (`'use client'`, hooks, events, `window`).",
        "relatedQuestions": [
          "Q: Are Client Components also pre-rendered on the server during initial page load? — Yes! Next.js SSRs Client Components into initial HTML for fast First Paint, then hydrates them in the browser.",
          "Q: What happens if you put `'use client'` on your top-level `page.tsx`? — That page and every component it imports enter the client bundle, losing direct server DB access and bloating browser JS."
        ]
      }
    },
    {
      "id": "njs-3m-15",
      "number": 11,
      "marks": 3,
      "topic": "05. Server & Client Components",
      "question": "What is the `\"use client\"` directive? Explain with an example why hooks such as `useState` and event handlers such as `onClick` can be used only in Client Components.",
      "answer": "The **`\"use client\"`** directive is placed at the very top of a file (line 1) to mark a component and its imports as a **Client Component**.\n\n**Why `useState` & `onClick` only work in Client Components:**\n- Server Components execute once on the server to produce static UI—they have no live browser DOM or event loop.\n- Hooks like `useState` maintain interactive memory in the browser, and `onClick` attaches DOM event listeners, which only exist on the client.\n\n```tsx\n\"use client\";\nimport { useState } from \"react\";\n\nexport default function LikeButton() {\n  const [likes, setLikes] = useState(0);\n  return <button onClick={() => setLikes(likes + 1)}>Likes: {likes}</button>;\n}\n```",
      "studyGuide": {
        "concept": "Think of `'use client'` as a doorway between two worlds: the server (Node.js) and the browser (DOM). Because Server Components run once on the server and serialize their output to a lightweight UI description, they have no persistent memory cell per click (`useState`) and no browser DOM node to attach `onClick` listeners to—only hydrated Client Components in the browser do.",
        "memoryTrick": "`'use client'` goes on **Line 1** (above imports) whenever you see **H-E-B**: **H**ooks (`useState`/`useEffect`), **E**vents (`onClick`), or **B**rowser APIs (`window`/`localStorage`).",
        "relatedQuestions": [
          "Q: If `ClientParent.tsx` has `'use client'` and imports `Child.tsx` (without the directive), is `Child.tsx` a Server or Client Component? — A Client Component; `'use client'` pulls its entire import subtree into the client bundle.",
          "Q: Can you still render a Server Component inside a Client Component without converting it? — Yes, pass the Server Component from a Server parent via the `children` prop (the 'donut pattern')."
        ]
      }
    },
    {
      "id": "njs-3m-16",
      "number": 12,
      "marks": 3,
      "topic": "05. Server & Client Components",
      "question": "How can a Server Component pass data to a Client Component? What kind of data can be passed as props?",
      "answer": "A Server Component imports a Client Component and passes data to it as **normal JSX props** (or passes another Server Component via `children`).\n\n**What data can be passed:**\n- Only **serializable data** (values that can cross the server-to-client network boundary): strings, numbers, booleans, plain objects, arrays, and `Date`.\n- **Cannot pass:** Functions (except Server Actions), class instances, or non-serializable objects like DB connections.\n\n```tsx\n// Server Component\nexport default async function Page() {\n  const user = await getUser();\n  return <ProfileCard name={user.name} role={user.role} />;\n}\n```",
      "studyGuide": {
        "concept": "Server Components and Client Components run in two separate processes (your server and the user's browser) connected by the network. Because React must serialize every prop sent across that wire using the React Flight protocol, only plain data (strings, numbers, arrays, plain objects, `Date`, Promises, and `'use server'` Server Actions) can cross—live objects with methods or open sockets cannot be serialized.",
        "memoryTrick": "**Wire Rule:** If it can cross HTTP as data (primitives, plain objects, arrays, `Date`, Server Actions) -> YES; live DB clients, class instances, regular callbacks, or secrets -> NO.",
        "relatedQuestions": [
          "Q: Why shouldn't you pass a full Mongoose/Prisma document or secret key string as a prop to a Client Component? — Raw ORM documents may contain non-serializable methods/ObjectIds, and any string passed to a Client Component is visible in the browser payload!",
          "Q: Can a Server Component pass a Server Action function as a prop to a Client Component? — Yes; functions marked `'use server'` are compiled into safe RPC references that React can serialize across the boundary."
        ]
      }
    },
    {
      "id": "njs-3m-17",
      "number": 13,
      "marks": 3,
      "topic": "06. Data Fetching & UI States",
      "question": "Explain the special files `loading.tsx`, `error.tsx` and `not-found.tsx` with an example of each, and state when each one is shown to the user.",
      "answer": "1. **`loading.tsx`:** Automatically wraps `page.tsx` in `<Suspense>` and shows a **loading UI** (spinner/skeleton) while async server data loads.\n   ```tsx\n   export default function Loading() { return <p>Loading products...</p>; }\n   ```\n2. **`error.tsx`:** Must have `\"use client\"`. Shown automatically when a **runtime error** happens in that route segment; receives `error` and `reset()`.\n   ```tsx\n   \"use client\";\n   export default function Error({ reset }: { reset: () => void }) {\n     return <button onClick={reset}>Try Again</button>;\n   }\n   ```\n3. **`not-found.tsx`:** Shown when `notFound()` is called in code (e.g., invalid product ID) or a URL doesn't match any route.",
      "studyGuide": {
        "concept": "Instead of writing repetitive `if (loading) ... if (error) ...` boilerplate inside every page, the App Router maps UI states directly to sibling filenames inside each route folder. Next.js automatically nests them in a fixed hierarchy: `layout.tsx` wraps `error.tsx`, which wraps `loading.tsx` (`<Suspense>`), which wraps `not-found.tsx` and `page.tsx`.",
        "memoryTrick": "Remember the nesting order **L-E-S-P**: **L**ayout -> **E**rror (`'use client'`) -> **S**uspense (`loading.tsx`) -> **P**age (or `not-found.tsx`).",
        "relatedQuestions": [
          "Q: Why must `error.tsx` be a Client Component while `loading.tsx` and `not-found.tsx` can be Server Components? — React Error Boundaries rely on browser lifecycle recovery (`reset()`), whereas loading/404 UIs can be purely rendered on the server.",
          "Q: Does `app/dashboard/error.tsx` catch errors thrown inside `app/dashboard/layout.tsx`? — No; because `error.tsx` sits *inside* the sibling `layout.tsx`, layout errors must be caught by a parent segment's `error.tsx` or `app/global-error.tsx`."
        ]
      }
    },
    {
      "id": "njs-3m-18",
      "number": 14,
      "marks": 3,
      "topic": "06. Data Fetching & UI States",
      "question": "What is the difference between server-side and client-side data fetching? Explain with an example of each, and state which one is preferred for loading the initial data of a page.",
      "answer": "| Feature | Server-Side Fetching | Client-Side Fetching |\n|---|---|---|\n| **Where it runs** | `async` Server Component on server | `useEffect` / TanStack Query in browser |\n| **Security & SEO** | Hides API keys; sends full HTML | Public APIs only; waits for JS to load |\n\n- **Server-Side Example:**\n  ```tsx\n  export default async function Page() {\n    const posts: { id: number; title: string }[] = await fetch(\n      \"https://api.example.com/posts\"\n    ).then((r) => r.json());\n    return <ul>{posts.map((p) => <li key={p.id}>{p.title}</li>)}</ul>;\n  }\n  ```\n- **Client-Side Example:** Calling `fetch(\"/api/posts\")` inside `useEffect` in a `\"use client\"` component.\n- **Preferred for initial load:** **Server-side fetching**—faster first paint, strong SEO, and keeps DB/API secrets off the browser.",
      "studyGuide": {
        "concept": "Server-side fetching happens right next to your database/API before HTML leaves the server, eliminating browser round-trips and keeping credentials private. Client-side fetching runs inside the user's browser *after* JavaScript boots, making it better suited for live user-triggered updates (like search-as-you-type or polling) rather than initial page data.",
        "memoryTrick": "**Initial page load = Server (`async` component); Live browser updates/polling = Client (TanStack Query / `useEffect`).**",
        "relatedQuestions": [
          "Q: Should a Server Component `fetch()` its own internal `/api/...` Route Handler? — No; call your shared database/service function directly inside the Server Component to avoid an unnecessary HTTP round-trip.",
          "Q: When is client-side fetching actually better than server-side fetching? — For real-time polling, infinite scrolling, or data that depends on client-only browser state."
        ]
      }
    },
    {
      "id": "njs-3m-19",
      "number": 15,
      "marks": 3,
      "topic": "06. Data Fetching & UI States",
      "question": "What is `<Suspense>`? How is it used to show a loading UI for one slow section of a page? Explain with an example.",
      "answer": "**`<Suspense>`** is a React boundary that lets the fast parts of a page render immediately while showing a `fallback` UI for **one slow async component** until its data arrives.\n\n**Example:** Header renders instantly while `<RecentOrders />` streams in:\n```tsx\nimport { Suspense } from \"react\";\nimport RecentOrders from \"./RecentOrders\";\n\nexport default function DashboardPage() {\n  return (\n    <div>\n      <h1>Dashboard</h1>\n      <Suspense fallback={<p>Loading orders...</p>}>\n        <RecentOrders />\n      </Suspense>\n    </div>\n  );\n}\n```",
      "studyGuide": {
        "concept": "Without `<Suspense>`, a single slow database query (like loading 500 user reviews) blocks the entire HTML response from reaching the browser—even the instant page header and product title wait. Wrapping only the slow async component in `<Suspense fallback={...}>` activates **HTTP streaming**: Next.js sends the fast shell right away and streams the slow section's HTML into place the moment it resolves.",
        "memoryTrick": "`loading.tsx` = **Whole-page** Suspense automatically; `<Suspense fallback={...}>` = **Surgical per-widget** streaming.",
        "relatedQuestions": [
          "Q: What happens if you `await` slow data in the parent page BEFORE returning `<Suspense>`? — The whole page still blocks; you must move the slow `await` INSIDE the child component wrapped by `<Suspense>`.",
          "Q: What prop name does `<Suspense>` require for the loading skeleton? — `fallback` (e.g., `<Suspense fallback={<Skeleton />}>`)."
        ]
      }
    },
    {
      "id": "njs-3m-21",
      "number": 16,
      "marks": 3,
      "topic": "07. Rendering",
      "question": "What is the difference between static rendering and dynamic rendering? Give two examples of pages for each.",
      "answer": "- **Static Rendering:** HTML and RSC payload are generated **once at build time** (or refreshed via ISR) and served from cache/CDN to every user.\n  - *Examples:* Landing/Home page, About Us page, Documentation or Blog articles.\n- **Dynamic Rendering:** HTML is generated **fresh on the server for every request**, triggered by async request APIs (`await cookies()`, `await headers()`, `await searchParams`), `cache: \"no-store\"`, or `export const dynamic = \"force-dynamic\"`.\n  - *Examples:* User Profile/Dashboard, Shopping Cart / Checkout, Live Search results.",
      "studyGuide": {
        "concept": "The deciding question between static and dynamic rendering is: *Does the HTML depend on WHO is asking or WHAT is in this specific HTTP request?* If every visitor sees the same content, Next.js builds it once at deploy time and serves it instantly from cache; if it reads cookies, headers, query strings, or live uncached state, Next.js renders fresh HTML per request.",
        "memoryTrick": "**Static = Same for everyone (build time); Dynamic = Different per request (`cookies`, `headers`, `searchParams`, `no-store`).**",
        "relatedQuestions": [
          "Q: How can you force a page to be dynamic even if it doesn't call `cookies()` or `headers()`? — Export `export const dynamic = 'force-dynamic';` at the top of `page.tsx`.",
          "Q: In Next.js 16, why must you `await` `cookies()`, `headers()`, and `searchParams`? — Next.js 15/16 made all request-specific APIs asynchronous to enable streaming and Partial Prerendering / Cache Components."
        ]
      }
    },
    {
      "id": "njs-3m-22",
      "number": 17,
      "marks": 3,
      "topic": "07. Rendering",
      "question": "What is Incremental Static Regeneration (ISR)? Explain with an example of a blog page that updates every hour.",
      "answer": "**Incremental Static Regeneration (ISR)** serves fast static HTML from cache and **regenerates the page in the background** after `revalidate` seconds (stale-while-revalidate), giving static speed plus fresh content without a full rebuild.\n\n**Example (Blog page updating every 1 hour = `3600` seconds):**\n```tsx\nexport const revalidate = 3600; // Revalidate at most once per hour\n\nexport default async function BlogPage() {\n  const posts: { id: string; title: string }[] = await fetch(\n    \"https://api.example.com/posts\",\n    { next: { revalidate: 3600 } }\n  ).then((r) => r.json());\n  return <div>{posts.map((p) => <h2 key={p.id}>{p.title}</h2>)}</div>;\n}\n```",
      "studyGuide": {
        "concept": "Pure SSG gets stale until your next deployment, while pure SSR hits your database on every single click. ISR sits right in the sweet spot using **stale-while-revalidate**: after `3600` seconds pass, the first incoming visitor still receives the fast cached HTML immediately while Next.js quietly regenerates the page in the background for all subsequent visitors.",
        "memoryTrick": "**ISR = Static speed + Alarm clock (`revalidate` in seconds)**: 1st visitor after expiry triggers rebuild & sees cached page; 2nd visitor sees fresh page.",
        "relatedQuestions": [
          "Q: Does `export const revalidate = 3600` rebuild the page automatically every hour even with zero traffic? — No; revalidation is lazy and only triggers when a request arrives after the 3600-second window expires.",
          "Q: What new directive does Next.js 16 introduce alongside ISR for fine-grained component/function caching? — `'use cache'` paired with `cacheLife()` (when `cacheComponents: true` is enabled)."
        ]
      }
    },
    {
      "id": "njs-3m-23",
      "number": 18,
      "marks": 3,
      "topic": "07. Rendering",
      "question": "What is `generateStaticParams`? Explain how it is used to pre-render dynamic routes, with an example.",
      "answer": "**`generateStaticParams()`** tells Next.js which dynamic route values (`[id]` or `[slug]`) to **pre-render at build time** as static HTML pages instead of waiting for user requests.\n\n**Example (`app/blog/[slug]/page.tsx`):**\n```tsx\nexport async function generateStaticParams() {\n  const posts = await fetch(\"https://api.example.com/posts\").then((r) => r.json());\n  return posts.map((post: { slug: string }) => ({ slug: post.slug }));\n}\n\nexport default async function Post({ params }: { params: Promise<{ slug: string }> }) {\n  const { slug } = await params;\n  return <h1>Post: {slug}</h1>;\n}\n```",
      "studyGuide": {
        "concept": "During `npm run build`, Next.js cannot guess every possible `[slug]` value stored in your database or CMS. `generateStaticParams()` runs at build time, queries your data source for the known list of slugs, and hands Next.js an array like `[{ slug: 'post-1' }, { slug: 'post-2' }]` so those dynamic pages are pre-rendered into static HTML ahead of time.",
        "memoryTrick": "**`generateStaticParams` = App Router's `getStaticPaths`** — returns an array of param objects matching your `[folderName]`.",
        "relatedQuestions": [
          "Q: What happens if a user visits a `[slug]` that was NOT returned by `generateStaticParams()`? — By default (`dynamicParams = true`), Next.js renders it on demand on the server and caches it; setting `export const dynamicParams = false` returns a 404 instead.",
          "Q: Why must `params` be typed as `Promise<{ slug: string }>` and awaited in `Post`? — In Next.js 15/16, `params` is asynchronous in all Pages, Layouts, Route Handlers, and `generateMetadata`."
        ]
      }
    },
    {
      "id": "njs-3m-25",
      "number": 19,
      "marks": 3,
      "topic": "08. Caching & Revalidation",
      "question": "What is the difference between `revalidatePath()` and `revalidateTag()`? When should each one be used?",
      "answer": "Both functions from `next/cache` perform **on-demand revalidation** inside Server Actions or Route Handlers immediately after data changes:\n\n| Function | How It Invalidates | When to Use |\n|---|---|---|\n| **`revalidatePath(path)`** | Purges cache for a **specific URL route** (e.g., `revalidatePath(\"/products\")`) | Mutation affects one known page or layout |\n| **`revalidateTag(tag, profile)`** | Purges **all `fetch()` calls tagged with that label** across any route (e.g., `revalidateTag(\"products\", \"max\")`, or `updateTag(\"products\")` in Server Actions for immediate read-your-own-writes) | Shared data appears across multiple routes |",
      "studyGuide": {
        "concept": "Think of `revalidatePath` as clearing cache by **street address** (`/products`) and `revalidateTag` as clearing cache by **topic label** (`'products'`). If a product's price appears on `/`, `/products`, and `/products/42`, tagging all three fetches with `tags: ['products']` lets one tag call refresh every affected route without hardcoding every URL.",
        "memoryTrick": "**Path = 1 URL address; Tag = Broadcast across ALL pages.** In Next.js 16: `revalidateTag(tag, 'max')` (SWR) or `updateTag(tag)` (instant in Server Actions).",
        "relatedQuestions": [
          "Q: What changed in `revalidateTag()` in Next.js 16? — It now takes a second cacheLife profile argument like `'max'` for stale-while-revalidate, while `updateTag(tag)` was added for instant read-your-own-writes in Server Actions.",
          "Q: Can `revalidatePath()` be called directly inside a Client Component? — No; cache invalidation functions from `next/cache` only run on the server (Server Actions or Route Handlers)."
        ]
      }
    },
    {
      "id": "njs-3m-26",
      "number": 20,
      "marks": 3,
      "topic": "08. Caching & Revalidation",
      "question": "Explain the `fetch` cache options `cache: \"force-cache\"`, `cache: \"no-store\"` and `next: { revalidate }` with an example of each.",
      "answer": "In **Next.js 15/16**, `fetch()` is **uncached by default**—use these options to control the Data Cache explicitly:\n\n1. **`cache: \"force-cache\"`:** Opts **into** the Data Cache and reuses the response across requests (best for static data).\n   ```ts\n   fetch(\"https://api.example.com/categories\", { cache: \"force-cache\" });\n   ```\n2. **`cache: \"no-store\"`:** Explicitly bypasses the Data Cache and forces fresh data on **every request** (dynamic rendering).\n   ```ts\n   fetch(\"https://api.example.com/cart\", { cache: \"no-store\" });\n   ```\n3. **`next: { revalidate: 60 }`:** Caches the response and refreshes it in the background after `60` seconds (ISR).\n   ```ts\n   fetch(\"https://api.example.com/news\", { next: { revalidate: 60 } });\n   ```",
      "studyGuide": {
        "concept": "In Next.js 13/14, `fetch()` cached aggressively by default, which tripped up developers seeing stale data. Next.js 15 and 16 flipped the default to **uncached**, so you now explicitly opt into caching with `cache: 'force-cache'` (permanent until purged) or `next: { revalidate: N }` (timed ISR), and use `cache: 'no-store'` when you want to guarantee dynamic per-request fetching.",
        "memoryTrick": "**Next.js 16 Fetch Defaults:** Default = uncached; `force-cache` = opt IN; `no-store` = force dynamic; `next: { revalidate: N }` = timed ISR.",
        "relatedQuestions": [
          "Q: Can you combine `cache: 'no-store'` and `next: { revalidate: 60 }` on the same `fetch()` call? — No; they conflict—use either `no-store` (never cache) or `revalidate` (cache for N seconds).",
          "Q: How does `fetch()` behave inside a Server Component if you don't pass any cache option in Next.js 16? — It fetches uncached data (does not cache in the Data Cache by default)."
        ]
      }
    },
    {
      "id": "njs-3m-29",
      "number": 21,
      "marks": 3,
      "topic": "09. Forms & Validation",
      "question": "Why is server-side validation needed even when client-side validation is used?",
      "answer": "Client-side validation can be **easily bypassed**—anyone can disable JavaScript, edit HTML attributes in DevTools, or send raw requests directly using `curl`/Postman.\n\n**Why Server-Side Validation is Mandatory:**\n1. **Security:** Protects against malicious or forged requests and injection attacks.\n2. **Data Integrity:** Guarantees database rules (types, lengths, ranges) are never violated.\n3. **Consistency:** Enforces one single source of truth regardless of which client calls the API/Server Action.",
      "studyGuide": {
        "concept": "Everything running in the browser lives on the user's own computer—meaning a malicious user can inspect DevTools, remove HTML `required` attributes, disable JavaScript, or send crafted `POST` requests straight from `curl`/Postman. Client validation exists for **instant UX feedback**, while server validation is the only real **security and data-integrity boundary**.",
        "memoryTrick": "**Client validation = Polite UX; Server validation = Real security** (Never trust anything sent from the browser!).",
        "relatedQuestions": [
          "Q: How can you avoid writing duplicate validation logic on both client and server in Next.js? — Define one shared Zod schema in `src/lib/schemas/` and import it in both the Client form (`zodResolver`) and the Server Action / Route Handler (`safeParse`).",
          "Q: What HTTP status code should a Route Handler return when server-side validation fails? — `400 Bad Request` (or `422 Unprocessable Entity`) with structured field errors."
        ]
      }
    },
    {
      "id": "njs-3m-30",
      "number": 22,
      "marks": 3,
      "topic": "09. Forms & Validation",
      "question": "What is React Hook Form? Explain `register`, `handleSubmit` and `formState.errors` with an example of a login form.",
      "answer": "**React Hook Form** manages inputs and validation via refs, avoiding extra re-renders.\n\n- **`register(\"email\")`:** Connects an input to form state & rules.\n- **`handleSubmit(fn)`:** Validates first; runs `fn` if valid.\n- **`formState.errors`:** Stores per-field error messages.\n\n```tsx\n\"use client\";\nimport { useForm } from \"react-hook-form\";\n\nexport default function LoginForm() {\n  const { register, handleSubmit, formState: { errors } } =\n    useForm<{ email: string; password: string }>();\n  return (\n    <form onSubmit={handleSubmit(console.log)}>\n      <input {...register(\"email\", { required: \"Required\" })} />\n      {errors.email && <p>{errors.email.message}</p>}\n      <input type=\"password\" {...register(\"password\", { required: true })} />\n      <button>Login</button>\n    </form>\n  );\n}\n```",
      "studyGuide": {
        "concept": "With plain React `useState`, every single character typed into a 10-field form triggers a full component re-render. React Hook Form attaches uncontrolled DOM refs via `register()`, so inputs stay buttery-smooth while `handleSubmit()` collects and validates all values only when submitted (or on blur/error).",
        "memoryTrick": "3 RHF essentials **R-H-E**: **`register`** (wire input), **`handleSubmit`** (validate & run), **`formState.errors`** (display messages).",
        "relatedQuestions": [
          "Q: Why must a component using `useForm()` include `'use client'`? — Because React Hook Form uses React hooks (`useRef`, `useState`) and browser form events.",
          "Q: How do you plug Zod schema validation into React Hook Form? — Pass `resolver: zodResolver(myZodSchema)` from `@hookform/resolvers/zod` into `useForm()`."
        ]
      }
    },
    {
      "id": "njs-3m-32",
      "number": 23,
      "marks": 3,
      "topic": "10. Server Actions",
      "question": "What is the difference between expected errors and unexpected errors in Server Actions? Explain how each should be handled, with examples.",
      "answer": "| Error Type | What It Is | How to Handle It |\n|---|---|---|\n| **Expected Errors** | User/business failures (invalid email, wrong password) | **Return** a plain error object (`{ error: \"...\" }`) and show inline via `useActionState` |\n| **Unexpected Errors** | Bugs or crashes (DB down, runtime crash) | **Throw** an Error so the nearest `error.tsx` boundary catches it |\n\n```ts\n\"use server\";\ntype State = { error?: string; ok?: boolean };\n\nexport async function savePost(_p: State, fd: FormData): Promise<State> {\n  const title = String(fd.get(\"title\") ?? \"\").trim();\n  if (!title) return { error: \"Title required\" }; // Expected\n  await db.posts.create({ title }); // Unexpected failure throws to error.tsx\n  return { ok: true };\n}\n```",
      "studyGuide": {
        "concept": "Throwing an exception in a Server Action rips down the entire route segment and swaps in `error.tsx`—which is a terrible experience if the user merely forgot to enter a title! Therefore, Next.js distinguishes **expected validation/domain outcomes** (return plain data objects to render beside the input) from **unexpected crashes** (let them throw to `error.tsx`).",
        "memoryTrick": "**Expected = Return `{ error }` (inline UI); Unexpected = Throw -> `error.tsx` (crash recovery).**",
        "relatedQuestions": [
          "Q: What happens in production if you throw a raw database error inside a Server Action? — Next.js hides the sensitive message from the browser and sends a generic error with a `digest` hash for server log lookup.",
          "Q: Which React 19 hook reads the returned `{ error }` object from a Server Action? — `useActionState(savePost, initialState)` imported from `'react'`."
        ]
      }
    },
    {
      "id": "njs-3m-33",
      "number": 24,
      "marks": 3,
      "topic": "10. Server Actions",
      "question": "How can a Server Action be called outside a form, for example from a button click? Explain with an example.",
      "answer": "A Server Action can be imported into a `\"use client\"` component and called directly inside an event handler like `onClick` (often wrapped in `startTransition` or `async/await`).\n\n**Example (Delete Button):**\n```tsx\n// actions.ts\n\"use server\";\nimport { revalidatePath } from \"next/cache\";\nexport async function deletePost(id: string) {\n  await db.posts.delete(id);\n  revalidatePath(\"/posts\");\n}\n```\n```tsx\n// DeleteButton.tsx\n\"use client\";\nimport { deletePost } from \"./actions\";\n\nexport default function DeleteButton({ id }: { id: string }) {\n  return <button onClick={() => deletePost(id)}>Delete</button>;\n}\n```",
      "studyGuide": {
        "concept": "Although Server Actions pair naturally with `<form action={...}>`, under the hood they are simply server RPC endpoints compiled by Next.js. That means any Client Component can import a `'use server'` function and invoke it inside `onClick`, `onChange`, or `useEffect` (wrapping in `useTransition`'s `startTransition` lets you track a pending loading spinner cleanly).",
        "memoryTrick": "Forms use `<form action={fn}>`; buttons outside forms just call `onClick={() => deletePost(id)}` (or wrap with `startTransition` for loading state).",
        "relatedQuestions": [
          "Q: How can you disable the Delete button while `deletePost(id)` is running? — Use `const [isPending, startTransition] = useTransition()` and call `startTransition(() => deletePost(id))`.",
          "Q: Why must `deletePost(id)` still verify user authentication and ownership on the server? — Because every Server Action is a callable HTTP `POST` endpoint that an attacker could invoke with any `id`."
        ]
      }
    },
    {
      "id": "njs-3m-35",
      "number": 25,
      "marks": 3,
      "topic": "11. Backend & API Route Handlers",
      "question": "How does a Route Handler read route parameters, query parameters and the request body? Explain with examples.",
      "answer": "Inside a Route Handler (`app/api/items/[id]/route.ts`):\n\n```ts\nimport { NextRequest, NextResponse } from \"next/server\";\n\n// 1. Route Parameter (params is a Promise in Next.js 16) + 2. Query Parameter\nexport async function GET(\n  req: NextRequest,\n  { params }: { params: Promise<{ id: string }> }\n) {\n  const { id } = await params;                         // /api/items/42 -> \"42\"\n  const category = req.nextUrl.searchParams.get(\"category\"); // ?category=books\n  return NextResponse.json({ id, category });\n}\n\n// 3. Request Body (JSON)\nexport async function POST(req: NextRequest) {\n  const body = await req.json();\n  return NextResponse.json(body, { status: 201 });\n}\n```",
      "studyGuide": {
        "concept": "Every HTTP request carries inputs in three distinct places: the **URL path** (`[id]` via the 2nd context argument `await params`), the **query string** (`?category=books` via `req.nextUrl.searchParams.get()`), and the **body payload** (`POST`/`PATCH` JSON via `await req.json()`). App Router Route Handlers follow standard Web Request/Response APIs rather than Express's `req.params`/`req.query`/`req.body`.",
        "memoryTrick": "**3 Input Sources in `route.ts`:** Path = `await params` (2nd arg), Query = `req.nextUrl.searchParams.get()`, Body = `await req.json()`.",
        "relatedQuestions": [
          "Q: Why do you import `NextRequest` instead of standard `Request` when reading `req.nextUrl.searchParams`? — `nextUrl` is a Next.js convenience extension on `NextRequest`; with standard `Request`, you must write `new URL(req.url).searchParams.get(...)`.",
          "Q: What happens if you forget `await` on `params` in Next.js 16? — TypeScript flags a type error and accessing `params.id` synchronously fails because `params` is a `Promise`."
        ]
      }
    },
    {
      "id": "njs-3m-36",
      "number": 26,
      "marks": 3,
      "topic": "11. Backend & API Route Handlers",
      "question": "Explain the common HTTP status codes 200, 201, 400, 401, 404 and 500, and when a Route Handler should return each one.",
      "answer": "| Code | Meaning | When a Route Handler Should Return It |\n|---|---|---|\n| **`200`** | **OK** | Successful `GET`, `PATCH`, or `DELETE` returning data |\n| **`201`** | **Created** | Successful `POST` that created a new resource |\n| **`400`** | **Bad Request** | Missing/invalid request body or Zod validation failure |\n| **`401`** | **Unauthorized** | User is not logged in / missing or invalid token |\n| **`404`** | **Not Found** | Requested record/ID does not exist in database |\n| **`500`** | **Internal Server Error** | Unexpected server crash or database failure |",
      "studyGuide": {
        "concept": "HTTP status codes let API consumers (browsers, mobile apps, and monitoring tools) immediately understand the outcome of a request without guessing from response text. They follow clean hundreds-based families: `2xx` = success, `4xx` = client's fault (bad input, unauthenticated, missing ID), and `5xx` = server's fault (unexpected crash).",
        "memoryTrick": "**200 OK, 201 Created | 400 Bad Input, 401 Login Needed, 403 No Permission, 404 Missing | 500 Server Boom.**",
        "relatedQuestions": [
          "Q: What is the difference between `401 Unauthorized` and `403 Forbidden`? — `401` means the user is not logged in (unauthenticated); `403` means they ARE logged in, but lack the role/permission (unauthorized).",
          "Q: How do you send a `201` status code with JSON in a Next.js Route Handler? — `return NextResponse.json(createdItem, { status: 201 });`."
        ]
      }
    },
    {
      "id": "njs-3m-39",
      "number": 27,
      "marks": 3,
      "topic": "13. Authentication & Authorization",
      "question": "What is the difference between authentication and authorization? Explain with examples, and explain why authorization must always be checked on the server.",
      "answer": "| Concept | Meaning | Example |\n|---|---|---|\n| **Authentication (Who are you?)** | Verifying a user's identity | Logging in with email + password or JWT/session |\n| **Authorization (What can you do?)** | Checking if the logged-in user has permission for an action | Only an `admin` can delete users; a `student` cannot |\n\n**Why Authorization Must Always Be Checked on the Server:**\n- UI buttons (`{isAdmin && <DeleteBtn />}`) only hide controls in the browser—an attacker can still call the API/Server Action directly.\n- Checking `session.user.role === \"admin\"` on the server ensures unauthorized requests are always blocked.",
      "studyGuide": {
        "concept": "Authentication checks your ID card at the front gate ('You are Alice'), while Authorization checks the lock on each room ('Alice is a `student`, not an `admin`, so she cannot enter the admin panel'). Hiding a Delete button in React JSX only removes it visually—anyone can open DevTools or `curl` and call the backend endpoint directly unless the server verifies the user's role on every protected action.",
        "memoryTrick": "**AuthN = Identity (Who?); AuthZ = Permissions (Allowed?).** Hiding a button is UX, NOT security—always check roles on the server!",
        "relatedQuestions": [
          "Q: Where should authorization be enforced in a Next.js full-stack app? — Inside every Server Action, Route Handler, and protected Server Component / Data Access Layer function—not only in `proxy.ts` or client UI.",
          "Q: Which HTTP status codes correspond to failed authentication vs failed authorization? — `401 Unauthorized` (not authenticated) vs `403 Forbidden` (authenticated, but lacking permission)."
        ]
      }
    },
    {
      "id": "njs-3m-40",
      "number": 28,
      "marks": 3,
      "topic": "13. Authentication & Authorization",
      "question": "What are cookies, and why are they used to store sessions? Explain the secure cookie options `httpOnly`, `secure`, `sameSite` and `maxAge`, with an example of a session cookie.",
      "answer": "**Cookies** are small key-value pairs stored in the browser and **automatically sent with every HTTP request** to the server, making them ideal for sessions.\n\n**Secure Cookie Options:**\n- **`httpOnly: true`:** Blocks JS (`document.cookie`) from reading it (XSS defense).\n- **`secure: true`:** Sent only over encrypted **HTTPS**.\n- **`sameSite: \"lax\"` / `\"strict\"`:** Restricts cross-site sending (CSRF defense).\n- **`maxAge: 86400`:** Lifetime in seconds (1 day).\n\n```ts\nimport { cookies } from \"next/headers\";\nconst store = await cookies(); // Server Action / Route Handler (Next.js 16)\nstore.set(\"session\", token, {\n  httpOnly: true,\n  secure: process.env.NODE_ENV === \"production\",\n  sameSite: \"lax\",\n  maxAge: 60 * 60 * 24,\n});\n```",
      "studyGuide": {
        "concept": "Unlike `localStorage` (which any injected XSS script can steal and which isn't sent during initial SSR), an `httpOnly` cookie is handled purely by the browser's network layer and sent automatically to Next.js Server Components and `proxy.ts` on every request. Combining `httpOnly`, `secure`, `sameSite`, and `maxAge` closes the major cookie attack vectors (XSS, eavesdropping, CSRF, and infinite sessions).",
        "memoryTrick": "**H-S-S-M Shield:** **`h`ttpOnly** (blocks XSS JS), **`s`ecure** (HTTPS only), **`s`ameSite** (blocks CSRF), **`m`axAge** (expiry in seconds).",
        "relatedQuestions": [
          "Q: Can you call `cookieStore.set()` directly inside a Server Component (`page.tsx`)? — No; Server Components can only READ `await cookies()`. Writing cookies is only allowed in Server Actions, Route Handlers, or `proxy.ts`.",
          "Q: Why is `httpOnly` cookie storage safer than `localStorage` for auth tokens? — JavaScript cannot read an `httpOnly` cookie, preventing XSS scripts from exfiltrating the session token."
        ]
      }
    },
    {
      "id": "njs-3m-41",
      "number": 29,
      "marks": 3,
      "topic": "13. Authentication & Authorization",
      "question": "Explain the common authentication approaches used in web applications, such as session-based and token-based (JWT) authentication.",
      "answer": "1. **Session-Based Authentication:**\n   - User logs in → Server creates a session in DB/Redis and stores only a random **`sessionId` in an `httpOnly` cookie**.\n   - On each request, server looks up `sessionId` in DB.\n   - *Pros:* Easy to revoke/logout immediately from server.\n\n2. **Token-Based (JWT) Authentication:**\n   - User logs in → Server signs a JSON Web Token (`JWT`) containing user info (`id, role`) and sends it to client (cookie or `Authorization: Bearer` header).\n   - Server verifies the cryptographic signature without a DB lookup.\n   - *Pros:* Stateless and scales easily across microservices.",
      "studyGuide": {
        "concept": "The core tradeoff between sessions and JWTs is **stateful control vs stateless scale**. Session-based auth keeps the user's state in your database/Redis and gives the browser only a random lookup key—so deleting that DB row kicks the user out instantly. JWT auth packs signed user claims (`id`, `role`, `exp`) inside the token itself, avoiding DB lookups on every request, at the cost of harder instant revocation before expiry.",
        "memoryTrick": "**Session = Coat-check ticket** (server holds the coat -> instant revoke); **JWT = Signed passport** (self-contained -> fast stateless verify, valid until expiry).",
        "relatedQuestions": [
          "Q: Why should you never put sensitive secrets like passwords inside a JWT payload? — Standard JWT payloads are only Base64URL-encoded (anyone can decode them), NOT encrypted—the signature only prevents tampering.",
          "Q: What is a common hybrid pattern used by Auth.js / NextAuth? — Short-lived signed tokens stored in `httpOnly` cookies, or database-backed sessions when instant revocation is required."
        ]
      }
    },
    {
      "id": "njs-3m-42",
      "number": 30,
      "marks": 3,
      "topic": "14. State Management",
      "question": "What is the difference between local state and global state? Explain with examples, and explain why a library such as Zustand is used for global state.",
      "answer": "| Feature | Local State | Global State |\n|---|---|---|\n| **Where it lives** | Inside one component (`useState`) | Shared store accessible by many components |\n| **Examples** | Form input value, dropdown open/close, modal toggle | Logged-in user, shopping cart, dark/light theme |\n\n**Why Zustand is Used for Global State:**\n- Passing props deeply through many components (\"prop drilling\") is messy.\n- **Zustand** gives a tiny, zero-boilerplate store that any component can read/update directly without wrapping the app in complex Context providers.",
      "studyGuide": {
        "concept": "Keep state as close as possible to where it is used: a modal toggle or search input belongs strictly inside its own component (`useState`). When distant branches of the component tree—like a Navbar badge, a Product card, and a Checkout drawer—all need the exact same shopping cart, lifting state up through 6 layers of props ('prop drilling') turns brittle, so a global store like Zustand provides direct shared access.",
        "memoryTrick": "**1 component = Local (`useState`); Many distant components = Global (Zustand); Database records = Server State (RSC / TanStack Query).**",
        "relatedQuestions": [
          "Q: What is the difference between global client state and server state? — Global client state lives purely in the browser (theme, sidebar open, unsaved cart), whereas server state is cached remote DB data fetched via Server Components or TanStack Query.",
          "Q: Why is Zustand often preferred over React Context for frequently changing global state? — React Context re-renders every consumer when any value changes, whereas Zustand selectors re-render only components subscribed to the exact changed slice."
        ]
      }
    },
    {
      "id": "njs-3m-43",
      "number": 31,
      "marks": 3,
      "topic": "14. State Management",
      "question": "What is Zustand? Explain how a Zustand store is created and used in a component, with an example such as a theme or counter store.",
      "answer": "**Zustand** is a minimal, fast state-management library for React using hooks without Redux boilerplate.\n\n**1. Create Store (`store/useCounterStore.ts`):**\n```ts\nimport { create } from \"zustand\";\n\nexport const useCounterStore = create<{ count: number; inc: () => void }>((set) => ({\n  count: 0,\n  inc: () => set((state) => ({ count: state.count + 1 })),\n}));\n```\n\n**2. Use in Any Client Component:**\n```tsx\n\"use client\";\nimport { useCounterStore } from \"@/store/useCounterStore\";\n\nexport default function Counter() {\n  const { count, inc } = useCounterStore();\n  return <button onClick={inc}>Count: {count}</button>;\n}\n```",
      "studyGuide": {
        "concept": "Zustand creates a standalone reactive store outside the React tree and exposes it as a regular custom hook (`useCounterStore`). Because there is no `<Provider>` wrapper and no reducers/action-types ceremony, any Client Component can read state and trigger `set()` updates in a couple of lines—and passing a selector like `useCounterStore((s) => s.count)` prevents unrelated re-renders.",
        "memoryTrick": "Zustand 2-step recipe: **`create((set) => ({ value, action: () => set(...) }))`** -> call the hook in any `'use client'` component (NO Provider!).",
        "relatedQuestions": [
          "Q: How do you persist a Zustand store in `localStorage` across page reloads? — Wrap the store creator in Zustand's `persist(...)` middleware from `'zustand/middleware'`.",
          "Q: Why can't you call `useCounterStore()` inside a Server Component? — Zustand stores are React hook-based browser state, so they can only be used inside `'use client'` components."
        ]
      }
    },
    {
      "id": "njs-3m-44",
      "number": 32,
      "marks": 3,
      "topic": "16. Images, Fonts & Performance",
      "question": "Explain `next/image` and `next/font` with an example of each, and describe the performance benefits that each one provides.",
      "answer": "- **`next/image` (`<Image>`):** Automatically resizes, converts to modern formats (WebP/AVIF), lazy-loads off-screen images, and prevents layout shift (CLS) by reserving `width`/`height` space.\n  ```tsx\n  import Image from \"next/image\";\n  <Image src=\"/hero.jpg\" alt=\"Hero\" width={800} height={400} />\n  ```\n- **`next/font`:** Downloads Google/local fonts at build time, self-hosts them from your domain (zero external browser request), and applies CSS `size-adjust` fallback metrics to prevent layout shift (CLS).\n  ```tsx\n  import { Inter } from \"next/font/google\";\n  const inter = Inter({ subsets: [\"latin\"] });\n  // Apply className={inter.className} on <body>\n  ```",
      "studyGuide": {
        "concept": "Unoptimized images and external Google Font stylesheets are the #1 causes of slow Largest Contentful Paint (LCP) and annoying Cumulative Layout Shift (CLS) jumps on the web. `<Image>` automates responsive resizing, WebP/AVIF compression, and aspect-ratio reservation; `next/font` bundles fonts right into your build and matches fallback system font metrics via `size-adjust` so text never jumps when the font finishes loading.",
        "memoryTrick": "**`<Image>` = Compress + Lazy + Reserve Box (no image CLS); `next/font` = Self-host at build + `size-adjust` (no text CLS, no Google ping).**",
        "relatedQuestions": [
          "Q: What configuration is required in `next.config.ts` to use `<Image>` with external URLs like Cloudinary or S3? — Whitelist the hostname under `images.remotePatterns`.",
          "Q: How should you load a critical above-the-fold hero image with `next/image` in Next.js 16? — Pass the `preload` prop (replaces deprecated `priority`) so it loads eagerly instead of lazily."
        ]
      }
    },
    {
      "id": "njs-3m-45",
      "number": 33,
      "marks": 3,
      "topic": "16. Images, Fonts & Performance",
      "question": "What is code splitting? Explain how dynamic imports using `next/dynamic` reduce the bundle size, with an example.",
      "answer": "**Code Splitting** breaks a large JavaScript bundle into smaller chunks so the browser downloads only the code needed for the current view.\n\n**Dynamic Imports with `next/dynamic`:**\nHeavy components (charts, rich-text editors, maps) are loaded lazily **only when rendered**, shrinking the initial page bundle and speeding up First Load.\n\n```tsx\nimport dynamic from \"next/dynamic\";\n\nconst HeavyChart = dynamic(() => import(\"@/components/HeavyChart\"), {\n  loading: () => <p>Loading chart...</p>,\n});\n\nexport default function Analytics() {\n  return <HeavyChart />;\n}\n```",
      "studyGuide": {
        "concept": "Next.js already code-splits automatically per route, so `/about` doesn't download `/dashboard`'s JS. However, if a page includes a massive chart, map, or rich-text editor that isn't always visible right away, `next/dynamic` splits that component into its own separate JS chunk fetched only when rendered—dramatically shrinking initial load time.",
        "memoryTrick": "**Route splitting = automatic; Heavy component splitting = `dynamic(() => import('./Heavy'), { loading })`.**",
        "relatedQuestions": [
          "Q: Where can you pass `{ ssr: false }` inside `next/dynamic` in Next.js 15/16? — Only inside a `'use client'` Client Component; using `ssr: false` directly inside a Server Component causes a build error.",
          "Q: What is the simplest way to shrink client bundle size before even reaching for `next/dynamic`? — Keep components as Server Components by default so their dependencies stay 100% on the server."
        ]
      }
    },
    {
      "id": "njs-3m-46",
      "number": 34,
      "marks": 3,
      "topic": "17. SEO & Metadata",
      "question": "Explain the Metadata API in Next.js. Explain static metadata using the `metadata` object and dynamic metadata using `generateMetadata()`, with an example of each.",
      "answer": "The **Metadata API** defines `<title>`, `<meta description>`, and social tags in Server Components (`layout.tsx` or `page.tsx`) for SEO.\n\n1. **Static Metadata (`export const metadata`):** Used when page metadata is fixed.\n```tsx\nimport type { Metadata } from \"next\";\nexport const metadata: Metadata = {\n  title: \"About Us | MyStore\",\n  description: \"Learn about our store.\",\n};\n```\n\n2. **Dynamic Metadata (`generateMetadata()`):** Used when metadata depends on `params` or fetched data.\n```tsx\nimport type { Metadata } from \"next\";\nexport async function generateMetadata(\n  { params }: { params: Promise<{ id: string }> }\n): Promise<Metadata> {\n  const { id } = await params;\n  return { title: `Product #${id}` };\n}\n```",
      "studyGuide": {
        "concept": "In the App Router, you never manually edit `<head>` tags with `next/head`. Instead, Next.js reads either a static `metadata` export or an async `generateMetadata()` function on the server, merges parent layout metadata with child page metadata, and injects clean `<title>` and `<meta>` tags straight into the HTML stream for search crawlers.",
        "memoryTrick": "**Fixed page = `export const metadata`; Dynamic `[id]` page = `export async function generateMetadata({ params })` (and `await params` in Next.js 16!).**",
        "relatedQuestions": [
          "Q: Can you export `metadata` or `generateMetadata` from a `'use client'` Client Component? — No; the Metadata API is supported strictly in Server Components (`page.tsx` and `layout.tsx`).",
          "Q: Does calling `fetch()` in both `generateMetadata()` and `page.tsx` hit the API twice? — No; Next.js Request Memoization automatically deduplicates identical `GET fetch()` calls within the same render."
        ]
      }
    },
    {
      "id": "njs-3m-47",
      "number": 35,
      "marks": 3,
      "topic": "17. SEO & Metadata",
      "question": "What are `sitemap.ts` and `robots.ts` in Next.js? Explain the purpose of each in SEO, with an example of each.",
      "answer": "- **`app/sitemap.ts`:** Generates `/sitemap.xml`, listing all public URLs so search engines (Google) can discover and index pages quickly.\n  ```ts\n  import type { MetadataRoute } from \"next\";\n  export default function sitemap(): MetadataRoute.Sitemap {\n    return [{ url: \"https://example.com/\", lastModified: new Date() }];\n  }\n  ```\n- **`app/robots.ts`:** Generates `/robots.txt`, telling search crawlers which routes are allowed (`allow`) and which private routes to skip (`disallow`).\n  ```ts\n  import type { MetadataRoute } from \"next\";\n  export default function robots(): MetadataRoute.Robots {\n    return { rules: { userAgent: \"*\", allow: \"/\", disallow: \"/admin/\" } };\n  }\n  ```",
      "studyGuide": {
        "concept": "Search engine bots like Googlebot automatically check two standard URLs on every site: `/robots.txt` (to learn which areas are off-limits, such as `/admin` or `/api`) and `/sitemap.xml` (to get an up-to-date directory of every public page worth indexing). Placing typed `robots.ts` and `sitemap.ts` directly inside `app/` lets Next.js generate both files dynamically from your database or routes.",
        "memoryTrick": "**`robots.ts` = Security Guard** (allow/disallow crawler rules); **`sitemap.ts` = Tour Map** (list of all public URLs to index).",
        "relatedQuestions": [
          "Q: Does disallowing `/admin/` in `robots.ts` secure the admin panel from hackers? — Absolutely NOT; `robots.txt` is only a polite hint for search engines—real protection requires server-side authentication & authorization.",
          "Q: Can `sitemap.ts` be an `async` function that queries your database for all blog post slugs? — Yes; `export default async function sitemap()` can fetch live URLs dynamically."
        ]
      }
    },
    {
      "id": "njs-3m-48",
      "number": 36,
      "marks": 3,
      "topic": "17. SEO & Metadata",
      "question": "What are Open Graph tags? Why are they important when a page is shared on social media? Explain with an example.",
      "answer": "**Open Graph (`og:*`) tags** are `<meta>` tags (`og:title`, `og:description`, `og:image`, `og:url`) that control how a link preview card appears when shared on WhatsApp, LinkedIn, X, or Facebook.\n\n**Why Important:** Rich preview cards with an image and clear summary increase trust and click-through rates compared to bare URLs.\n\n**Example in `metadata`:**\n```ts\nimport type { Metadata } from \"next\";\n\nexport const metadata: Metadata = {\n  openGraph: {\n    title: \"Next.js Exam Guide\",\n    description: \"Complete Sem 3 revision notes & papers.\",\n    images: [\"/og-banner.png\"],\n  },\n};\n```",
      "studyGuide": {
        "concept": "When someone pastes your link into WhatsApp, Slack, or LinkedIn, that platform's scraper fetches your page's raw HTML and looks specifically for Open Graph (`og:*`) meta tags to build the thumbnail card. Because Next.js Server Components emit these tags in the initial server HTML via `metadata.openGraph`, social scrapers always render crisp cards even without executing JavaScript.",
        "memoryTrick": "**OG = 'Online Greeting card'** (`openGraph: { title, description, images }`) for WhatsApp, LinkedIn, and X previews.",
        "relatedQuestions": [
          "Q: Why should you also configure `metadataBase: new URL('https://example.com')` in root `layout.tsx`? — So relative image paths like `/og-banner.png` resolve to full absolute URLs required by social media scrapers.",
          "Q: What companion metadata object controls Twitter/X card layout specifically? — `twitter: { card: 'summary_large_image', title, description, images }` inside `metadata`."
        ]
      }
    },
    {
      "id": "njs-3m-49",
      "number": 37,
      "marks": 3,
      "topic": "18. Proxy & Request Interception",
      "question": "What is `proxy.ts` in Next.js 16? Explain the difference between a redirect and a rewrite, and how the `matcher` config is used, with an example.",
      "answer": "**`proxy.ts`** (introduced in Next.js 16, replacing `middleware.ts`) exports `proxy(request: NextRequest)` and runs on the Node.js runtime **before** a request reaches a route to handle auth redirects, rewrites, or headers.\n\n- **Redirect vs. Rewrite:**\n  - **Redirect (`NextResponse.redirect`):** Sends the browser to a new URL and **updates the address bar**.\n  - **Rewrite (`NextResponse.rewrite`):** Serves a different internal route while **keeping the original URL in the address bar**.\n- **`matcher` Config:** Restricts `proxy.ts` to specific paths (skipping static assets):\n  ```ts\n  export const config = { matcher: [\"/dashboard/:path*\", \"/admin/:path*\"] };\n  ```",
      "studyGuide": {
        "concept": "Think of `proxy.ts` as the front-desk receptionist standing right in front of your Next.js routes: every matching HTTP request passes through it *before* any page or API executes. Next.js 16 renamed `middleware.ts` to `proxy.ts` (and runs it on the Node.js runtime) to make its network-boundary role explicit—forwarding requests (`next`), sending users elsewhere (`redirect`), or silently routing internally (`rewrite`).",
        "memoryTrick": "**Next.js 16:** `middleware.ts` -> **`proxy.ts`** (`export function proxy`). **Redirect** = URL **changes**; **Rewrite** = URL **stays hidden**.",
        "relatedQuestions": [
          "Q: Where must `proxy.ts` be placed in a Next.js 16 project? — At the project root (or inside `src/` if using `src/app/`), right beside the `app/` folder.",
          "Q: What happens if you omit `export const config = { matcher: [...] }` in `proxy.ts`? — `proxy.ts` runs on EVERY single request, including static files, images, and `_next` assets—hurting performance unless filtered."
        ]
      }
    },
    {
      "id": "njs-3m-50",
      "number": 38,
      "marks": 3,
      "topic": "18. Proxy & Request Interception",
      "question": "Explain how `proxy.ts` can redirect users who are not logged in to the login page, with an example. Why should a proxy be kept lightweight?",
      "answer": "**`proxy.ts`** intercepts incoming requests before routing, letting you redirect unauthenticated users cleanly:\n\n```ts\nimport { NextResponse } from \"next/server\";\nimport type { NextRequest } from \"next/server\";\n\nexport function proxy(request: NextRequest) {\n  const token = request.cookies.get(\"session\")?.value;\n  if (!token) {\n    return NextResponse.redirect(new URL(\"/login\", request.url));\n  }\n  return NextResponse.next();\n}\n\nexport const config = { matcher: [\"/dashboard/:path*\"] };\n```\n\n**Why `proxy.ts` Should Be Kept Lightweight:**\n- It runs on **every matching request** before rendering begins; slow DB queries or heavy API calls add latency to every page load.\n- Use it for quick cookie checks and redirects, while enforcing full auth/role checks on the server.",
      "studyGuide": {
        "concept": "Checking for a session cookie in `proxy.ts` provides a fast optimistic bounce—unlogged visitors are redirected to `/login` before the dashboard even starts rendering. However, because `proxy.ts` sits directly on the critical path of every matching navigation, doing heavy database lookups there slows down every click; full token verification and role authorization should still happen in your Server Components, Server Actions, and Data Access Layer.",
        "memoryTrick": "`proxy.ts` = **Fast bouncer at the door** (quick cookie check + `NextResponse.redirect(new URL('/login', request.url))` -> NO heavy DB work!).",
        "relatedQuestions": [
          "Q: Why must you pass `new URL('/login', request.url)` instead of just `'/login'` to `NextResponse.redirect()`? — `NextResponse.redirect()` requires a full absolute URL, and `new URL('/login', request.url)` safely preserves the current host and protocol.",
          "Q: Is checking `request.cookies.get('session')` in `proxy.ts` sufficient by itself for security? — No; a user could forge a dummy cookie value—always verify the session/JWT and role on the server before returning private data or running mutations."
        ]
      }
    }
  ],
  "sixMarks": [
    {
      "id": "njs-6m-5",
      "number": 1,
      "marks": 6,
      "topic": "02. Project Setup & Structure",
      "question": "With a suitable diagram, explain the folder and file structure of a Next.js App Router project, and describe the purpose of each important folder and configuration file.",
      "answer": "### Next.js 16 App Router Folder Structure\n\n```text\nmy-nextjs-app/\n├── public/                   # Static files served at / (logo, favicon)\n├── src/\n│   ├── app/                  # App Router (pages, layouts, APIs)\n│   │   ├── layout.tsx        # Root Layout (<html>, <body>)\n│   │   ├── page.tsx          # Home page (/)\n│   │   ├── loading.tsx       # Automatic Suspense fallback\n│   │   ├── error.tsx         # Error Boundary (\"use client\")\n│   │   ├── not-found.tsx     # 404 UI\n│   │   ├── globals.css       # Global CSS / Tailwind\n│   │   ├── products/\n│   │   │   ├── page.tsx      # /products\n│   │   │   └── [id]/page.tsx # /products/123 (Dynamic)\n│   │   └── api/health/route.ts\n│   ├── components/           # Reusable UI components\n│   ├── lib/                  # DB, Zod schemas, services\n│   ├── actions/              # Server Actions (\"use server\")\n│   ├── store/                # Global client state (Zustand)\n│   └── proxy.ts              # Request interception (Next.js 16)\n├── .env.local                # Local secrets (gitignored)\n├── next.config.ts            # Next.js settings (images, redirects)\n├── tsconfig.json             # TypeScript config & @/* alias\n└── package.json              # Scripts (dev, build, start) & deps\n```\n\n### Purpose of Key Folders & Config Files\n1. **`src/app/`:** Maps folders and special files (`page.tsx`, `layout.tsx`, `route.ts`) to URL routes.\n2. **`public/`:** Serves static assets directly at `/` (`public/logo.png` → `/logo.png`).\n3. **`components/`, `lib/`, `actions/`, `store/`:** Separates UI, DB/Zod services, Server Actions, and client state.\n4. **`src/proxy.ts`:** Intercepts matching requests before routing for redirects/rewrites.\n5. **`next.config.ts`, `tsconfig.json`, `package.json`, `.env.local`:** Configure Next.js, TS paths, scripts, and server-only secrets.",
      "studyGuide": {
        "concept": "Next.js enforces a clean split between **convention-driven routing** inside `src/app/` (where filenames like `page.tsx`, `layout.tsx`, and `route.ts` have special meaning to the compiler) and **regular application code** (`components/`, `lib/`, `actions/`, `store/`) that you organize freely. Putting `proxy.ts` right beside `app/` and secrets inside `.env.local` keeps request gating, server logic, and static files cleanly isolated.",
        "memoryTrick": "Draw the tree top-down in **4 zones**: **`public/`** (static) -> **`src/app/`** (routes + 5 special files) -> **`src/{components,lib,actions,store,proxy.ts}`** (app code) -> **Root configs** (`.env.local`, `next.config.ts`, `tsconfig.json`, `package.json`).",
        "relatedQuestions": [
          "Q: Can you place helper components inside `src/app/products/` without turning them into public routes? — Yes! In the App Router, folders are only publicly reachable if they contain a `page.tsx` or `route.ts` (colocation).",
          "Q: Where must `proxy.ts` live if your project uses `src/app/` vs root `app/`? — Always as a sibling to `app/`: `src/proxy.ts` when using `src/app/`, or root `proxy.ts` when using `app/`.",
          "Q: Why does Next.js 16 support `next.config.ts` out of the box? — It gives full TypeScript autocomplete and type checking for `NextConfig` options like `images.remotePatterns`."
        ]
      }
    },
    {
      "id": "njs-6m-6",
      "number": 2,
      "marks": 6,
      "topic": "02. Project Setup & Structure",
      "question": "Compare the Pages Router and the App Router with a folder structure of each. Explain the special files used in each router, and when each router should be used.",
      "answer": "### App Router vs. Pages Router Folder Structures\n\n```text\nAPP ROUTER (Modern — Next.js 13–16)       PAGES ROUTER (Legacy)\napp/                                      pages/\n├── layout.tsx    (Root layout)           ├── _app.tsx       (Global wrapper)\n├── page.tsx      (/)                     ├── _document.tsx  (Custom <html>/<body>)\n├── loading.tsx   (Loading UI)            ├── 404.tsx        (404 page)\n├── error.tsx     (Error UI)              ├── index.tsx      (/)\n├── not-found.tsx (404 page)              ├── about.tsx      (/about)\n├── about/page.tsx (/about)               ├── blog/[id].tsx  (/blog/1)\n├── blog/[id]/page.tsx                    └── api/\n└── api/posts/route.ts                        └── posts.ts   (/api/posts)\n```\n\n### Special Files Comparison\n\n| Purpose | App Router (`app/`) | Pages Router (`pages/`) |\n|---|---|---|\n| **Route UI** | `page.tsx` inside a folder | Any `.tsx` file (`about.tsx`) |\n| **Shared Wrapper** | `layout.tsx` (supports nested layouts) | `_app.tsx` (single global wrapper only) |\n| **HTML Shell** | Inside root `layout.tsx` | `_document.tsx` |\n| **404 Page** | `not-found.tsx` | `404.tsx` |\n| **Loading & Error** | `loading.tsx`, `error.tsx` | Handled manually in components |\n| **Backend API** | `route.ts` (`GET`, `POST` exports) | `pages/api/*.ts` (`req, res` handler) |\n\n### Key Differences & When to Use Each\n- **App Router (Recommended for all new projects):** Uses **React Server Components** by default, supports nested layouts, streaming with `<Suspense>`, Server Actions, and fine-grained caching.\n- **Pages Router:** Older `getServerSideProps` / `getStaticProps` model where all page components are client-side React. Use only when maintaining an existing legacy project.",
      "studyGuide": {
        "concept": "The Pages Router treated every file as a browser-hydrated React component and forced data fetching into page-level functions (`getServerSideProps`, `getStaticProps`). The App Router rebuilt Next.js around **React Server Components**, folder-based colocation (`page.tsx` + `layout.tsx` + `loading.tsx` + `error.tsx`), streaming `<Suspense>`, and Server Actions—eliminating `_app.tsx` and `_document.tsx` completely.",
        "memoryTrick": "Map the 4 legacy replacements: **`_app` + `_document` -> `app/layout.tsx`**, **`404.tsx` -> `not-found.tsx`**, **`pages/api/*.ts` -> `route.ts`**, **`getServerSideProps` -> `async` Server Component**.",
        "relatedQuestions": [
          "Q: Can `app/` and `pages/` coexist in the same Next.js project during migration? — Yes, Next.js supports incremental migration, as long as both routers do not define the exact same URL path.",
          "Q: Which `useRouter` import belongs to the App Router vs the Pages Router? — App Router uses `next/navigation`, whereas Pages Router uses `next/router`."
        ]
      }
    },
    {
      "id": "njs-6m-10",
      "number": 3,
      "marks": 6,
      "topic": "03. Routing and Navigation",
      "question": "Explain file-based routing in the App Router with folder structures and examples. Your answer should cover: (i) static routes and nested routes, (ii) dynamic routes such as `[id]`, and how the page reads the route parameter, (iii) catch-all `[...slug]` and optional catch-all `[[...slug]]` routes, (iv) navigation using `<Link>` and `useRouter()`.",
      "answer": "### File-Based Routing in the Next.js 16 App Router\n\n```text\napp/\n├── page.tsx                     --> /\n├── about/page.tsx               --> /about\n├── blog/\n│   ├── page.tsx                 --> /blog\n│   └── [id]/page.tsx            --> /blog/42\n├── docs/[...slug]/page.tsx      --> /docs/a, /docs/a/b (NOT /docs)\n└── shop/[[...slug]]/page.tsx    --> /shop, /shop/men, /shop/men/shoes\n```\n\n### 1. Static & Nested Routes\nEvery folder containing `page.tsx` maps directly to a URL path (`app/dashboard/settings/page.tsx` → `/dashboard/settings`).\n\n### 2. Dynamic Routes (`[id]`)\nSquare brackets capture a single URL segment. In **Next.js 16**, `params` is a `Promise` that must be awaited:\n```tsx\nexport default async function BlogPost({ params }: { params: Promise<{ id: string }> }) {\n  const { id } = await params;\n  return <h1>Blog Post ID: {id}</h1>;\n}\n```\n\n### 3. Catch-All (`[...slug]`) & Optional Catch-All (`[[...slug]]`)\n- **`[...slug]`:** Matches 1+ segments (`string[]`). `/docs/api/auth` → `[\"api\", \"auth\"]`; does **not** match `/docs`.\n- **`[[...slug]]`:** Matches 0+ segments (`string[] | undefined`). Matches `/shop` (`undefined`) and `/shop/a/b`.\n\n### 4. Navigation with `<Link>` & `useRouter()`\n- **`<Link>` (Declarative):** Client-side transition with prefetching:\n  ```tsx\n  import Link from \"next/link\";\n  <Link href=\"/blog/42\">Read Post</Link>\n  ```\n- **`useRouter()` (Programmatic, Client Component only):**\n  ```tsx\n  \"use client\";\n  import { useRouter } from \"next/navigation\";\n  export function GoBtn() {\n    const router = useRouter();\n    return <button onClick={() => router.push(\"/dashboard\")}>Go</button>;\n  }\n  ```",
      "studyGuide": {
        "concept": "Instead of maintaining a central router config file that drifts out of sync with your components, the App Router turns the filesystem itself into the URL routing table. Static folders match literal paths, `[brackets]` turn URL segments into async `params`, and `<Link>`/`useRouter()` perform soft client-side transitions without full browser reloads.",
        "memoryTrick": "Bracket ladder: **`about`** (literal) -> **`[id]`** (1 dynamic) -> **`[...slug]`** (1+ array) -> **`[[...slug]]`** (0+ optional array). Always **`await params`** in Next.js 16!",
        "relatedQuestions": [
          "Q: What is the difference between `router.push('/dashboard')` and `router.replace('/dashboard')`? — `push()` adds a new entry to browser history (Back works), whereas `replace()` overwrites the current entry.",
          "Q: How do you read `[id]` inside a Client Component that cannot be `async`? — Use the `useParams()` hook from `next/navigation`, or unwrap the `params` Promise with React 19's `use(params)`."
        ]
      }
    },
    {
      "id": "njs-6m-13",
      "number": 4,
      "marks": 6,
      "topic": "04. Layouts",
      "question": "What are layouts in the Next.js App Router? Explain the root layout and nested layouts with suitable examples and a folder structure.",
      "answer": "### Layouts in the Next.js App Router\n\nA **Layout (`layout.tsx`)** defines UI shared across multiple pages (navbar, sidebar, footer). When navigating between pages under the same layout, **only `{children}` updates**—the layout stays mounted and keeps its state (**layout persistence**).\n\n### Folder Structure (Root + Nested Layouts)\n\n```text\napp/\n├── layout.tsx              <-- Root Layout (wraps entire app)\n├── page.tsx                --> /\n└── dashboard/\n    ├── layout.tsx          <-- Nested Dashboard Layout (sidebar)\n    ├── page.tsx            --> /dashboard\n    └── analytics/page.tsx  --> /dashboard/analytics\n```\n\n### 1. Root Layout (`app/layout.tsx` — Required)\nMust define `<html>` and `<body>` tags:\n```tsx\nexport default function RootLayout({ children }: { children: React.ReactNode }) {\n  return (\n    <html lang=\"en\">\n      <body>\n        <header className=\"p-4 border-b\">My App Navbar</header>\n        {children}\n      </body>\n    </html>\n  );\n}\n```\n\n### 2. Nested Layout (`app/dashboard/layout.tsx`)\nAutomatically nests **inside** `RootLayout` (no `<html>` tag here):\n```tsx\nimport Link from \"next/link\";\n\nexport default function DashboardLayout({ children }: { children: React.ReactNode }) {\n  return (\n    <div className=\"flex\">\n      <aside className=\"w-60 border-r p-4\">\n        <Link href=\"/dashboard\">Home</Link>\n        <Link href=\"/dashboard/analytics\">Analytics</Link>\n      </aside>\n      <section className=\"flex-1 p-6\">{children}</section>\n    </div>\n  );\n}\n```\n- Visiting `/dashboard/analytics` renders: `RootLayout` → `DashboardLayout` → `AnalyticsPage`.",
      "studyGuide": {
        "concept": "Think of layouts as a persistent picture frame around your pages. As the user clicks around `/dashboard`, `/dashboard/analytics`, and `/dashboard/settings`, Next.js walks the folder hierarchy to wrap the active page in every ancestor `layout.tsx`, keeping outer frames mounted so navigation feels instant and sidebar scroll/search inputs never reset.",
        "memoryTrick": "**Root `app/layout.tsx` = Mandatory `<html>` + `<body>`; Nested `layout.tsx` = Extra frame only (NO `<html>`/`<body>`), renders `{children}`.**",
        "relatedQuestions": [
          "Q: How does `template.tsx` differ from `layout.tsx`? — `template.tsx` creates a brand-new component instance on every navigation (resetting state and re-triggering effects/animations), whereas `layout.tsx` persists.",
          "Q: Why can't a `layout.tsx` directly receive `searchParams`? — Because layouts persist across navigations and do not re-render on query string changes; read `searchParams` inside `page.tsx` or via `useSearchParams()` in a Client Component."
        ]
      }
    },
    {
      "id": "njs-6m-20",
      "number": 5,
      "marks": 6,
      "topic": "06. Data Fetching & UI States",
      "question": "Explain data fetching in Server Components with examples. Cover fetching data with `async`/`await`, fetching independent data in parallel, showing a loading UI with `loading.tsx` and `<Suspense>`, and handling errors and missing data.",
      "answer": "### Data Fetching in Server Components\n\nServer Components are `async` functions by default, so you can `await fetch()` or query a database directly on the server without exposing secrets.\n\n### 1. Fetching with `async` / `await`\n```tsx\ntype Product = { id: string; name: string };\n\nexport default async function ProductsPage() {\n  const res = await fetch(\"https://api.example.com/products\");\n  if (!res.ok) throw new Error(\"Failed to load products\");\n  const products: Product[] = await res.json();\n  return <ul>{products.map((p) => <li key={p.id}>{p.name}</li>)}</ul>;\n}\n```\n\n### 2. Parallel Data Fetching (`Promise.all`)\nAvoid sequential request waterfalls by firing independent requests simultaneously:\n```tsx\nexport default async function ProfilePage() {\n  const [user, orders] = await Promise.all([\n    fetch(\"https://api.example.com/user\").then((r) => r.json()),\n    fetch(\"https://api.example.com/orders\").then((r) => r.json()),\n  ]);\n  return <div>{user.name} — {orders.length} orders</div>;\n}\n```\n\n### 3. Loading UI (`loading.tsx` & `<Suspense>`)\n- **`loading.tsx`:** Automatically wraps `page.tsx` in `<Suspense>` for a full-route fallback.\n- **`<Suspense>`:** Streams slow sections while fast sections render immediately:\n  ```tsx\n  <Suspense fallback={<p>Loading reviews...</p>}>\n    <ProductReviews id={id} />\n  </Suspense>\n  ```\n\n### 4. Handling Errors & Missing Data\n- **`error.tsx` (`\"use client\"`):** Catches thrown runtime errors and provides a `reset()` retry handler.\n- **`notFound()` + `not-found.tsx`:** Call `notFound()` when a record is missing to return a clean 404 UI:\n  ```tsx\n  import { notFound } from \"next/navigation\";\n  if (!product) notFound();\n  ```",
      "studyGuide": {
        "concept": "In the App Router, data fetching moves out of client `useEffect` hooks and straight into `async` Server Components. Combining `Promise.all` (for independent queries), `<Suspense>` / `loading.tsx` (for streaming slow widgets), `error.tsx` (for crashes), and `notFound()` (for missing records) gives you resilient, fast server-rendered pages with zero client waterfalls.",
        "memoryTrick": "Four-step Server Fetch checklist **A-P-S-E**: **`async`/`await`** -> **`Promise.all`** (no waterfall) -> **`<Suspense>`/`loading.tsx`** (stream) -> **`error.tsx` + `notFound()`** (handle failures).",
        "relatedQuestions": [
          "Q: What is a 'request waterfall' and how does `Promise.all()` eliminate it? — A waterfall occurs when independent `await` calls run one after another (total time = T1 + T2); `Promise.all()` runs them concurrently (total time = max(T1, T2)).",
          "Q: When should you use `notFound()` instead of throwing an error? — Use `notFound()` for an expected missing ID (HTTP 404), and throw an `Error` for unexpected failures like a crashed API or database outage."
        ]
      }
    },
    {
      "id": "njs-6m-24",
      "number": 6,
      "marks": 6,
      "topic": "07. Rendering",
      "question": "Explain the rendering methods in Next.js: Client-Side Rendering (CSR), Server-Side Rendering (SSR), Static Site Generation (SSG, including `generateStaticParams`) and Incremental Static Regeneration (ISR). For each method, explain how it works with an example and one suitable use case, and end with a comparison table.",
      "answer": "### Rendering Methods in Next.js 16\n\n1. **CSR (Client-Side Rendering):**\n   - Browser downloads minimal HTML + JS, then fetches data via `useEffect` or TanStack Query in a `\"use client\"` component.\n   - *Use case:* Interactive private admin widgets where SEO is unnecessary.\n\n2. **SSR (Dynamic / Server-Side Rendering):**\n   - Server builds fresh HTML on **every request**—triggered by `await cookies()`, `await headers()`, `await searchParams`, `cache: \"no-store\"`, or `dynamic = \"force-dynamic\"` (`fetch()` is uncached by default in Next.js 15/16).\n   - *Use case:* Personalized dashboards, checkout carts.\n\n3. **SSG (Static Site Generation):**\n   - HTML is pre-built **once at build time** (static data or `cache: \"force-cache\"`). For `[slug]` routes, **`generateStaticParams()`** specifies slugs to pre-render:\n   ```tsx\n   export async function generateStaticParams() {\n     return [{ slug: \"nextjs\" }, { slug: \"react\" }];\n   }\n   ```\n   - *Use case:* Marketing pages, documentation, portfolios.\n\n4. **ISR (Incremental Static Regeneration):**\n   - Serves cached static HTML fast, refreshing in the background after `revalidate` seconds:\n   ```tsx\n   export const revalidate = 60; // Rebuild at most once every 60s\n   ```\n   - *Use case:* Blogs, news sites, product catalogs.\n\n### Comparison Table\n\n| Method | HTML Built | Freshness | Speed / TTFB | Best Use Case |\n|---|---|---|---|---|\n| **CSR** | Browser | Live after JS | Slower initial | Private widgets |\n| **SSR** | Per Request | Always live | Medium | Cart, dashboard |\n| **SSG** | Build Time | Until rebuild | Fastest (CDN) | Docs, landing |\n| **ISR** | Build + Bg | Within `revalidate` | Fastest (CDN) | Blogs, catalogs |",
      "studyGuide": {
        "concept": "Every rendering mode answers two questions: **WHERE** is HTML built (server vs browser) and **WHEN** is it built (once at build time, periodically in the background, or fresh on every request)? Next.js lets you mix all four strategies inside the exact same app—SSG for `/about`, ISR for `/products/[slug]`, SSR for `/checkout`, and CSR for an interactive chart widget.",
        "memoryTrick": "**SSG = Build once (Docs); ISR = Build + Timer (Catalog); SSR = Build per request (Cart); CSR = Browser builds (Live widget).**",
        "relatedQuestions": [
          "Q: Why is SSG/ISR better for SEO than CSR? — Search engine crawlers immediately receive complete pre-rendered HTML without waiting for client-side JavaScript execution.",
          "Q: What happens in Next.js 16 if a static route starts calling `await cookies()`? — Next.js automatically switches that route from static rendering to dynamic (SSR) rendering."
        ]
      }
    },
    {
      "id": "njs-6m-27",
      "number": 7,
      "marks": 6,
      "topic": "08. Caching & Revalidation",
      "question": "Explain caching and revalidation in Next.js. Your answer should cover: (i) what caching is and why Next.js caches data and pages, (ii) time-based revalidation using `export const revalidate`, with an example, (iii) on-demand revalidation using `revalidatePath()` and `revalidateTag()`, with an example of each, (iv) the difference between time-based and on-demand revalidation.",
      "answer": "### Caching & Revalidation in Next.js 16\n\n1. **What Caching Is & Why Next.js Uses It:**\n   - Caching stores fetched data and pre-rendered HTML so repeat requests avoid redundant DB queries, reducing latency and server load. In **Next.js 15/16**, `fetch()` is **uncached by default**—opt in with `cache: \"force-cache\"`, `next: { revalidate }`, or `\"use cache\"`.\n\n2. **Time-Based Revalidation (`export const revalidate`):**\n   - Regenerates cached pages in the background after `N` seconds on the next request:\n   ```tsx\n   export const revalidate = 3600; // Revalidate every 1 hour\n\n   export default async function CatalogPage() {\n     const items = await fetch(\"https://api.example.com/items\", {\n       next: { revalidate: 3600 },\n     }).then((r) => r.json());\n     return <div>Total: {items.length}</div>;\n   }\n   ```\n\n3. **On-Demand Revalidation (Server Actions / Route Handlers):**\n   - **`revalidatePath(path)`:** Clears cache for one URL immediately after mutation:\n     ```ts\n     \"use server\";\n     import { revalidatePath } from \"next/cache\";\n     export async function addProduct(data: { name: string }) {\n       await db.products.create(data);\n       revalidatePath(\"/products\");\n     }\n     ```\n   - **`revalidateTag(tag, profile)` / `updateTag(tag)`:** Clears all tagged fetches app-wide:\n     ```ts\n     // fetch(url, { next: { tags: [\"products\"] } })\n     revalidateTag(\"products\", \"max\"); // SWR; or updateTag(\"products\") in Actions\n     ```\n\n4. **Time-Based vs. On-Demand:**\n\n| Feature | Time-Based (`revalidate: N`) | On-Demand (`Path` / `Tag`) |\n|---|---|---|\n| **Trigger** | Automatic after `N`s | Explicit after DB write/webhook |\n| **Stale Window** | Up to `N` seconds | **Immediate** |\n| **Best For** | News, leaderboards | CRUD edits, CMS publish |",
      "studyGuide": {
        "concept": "Caching gives you lightning-fast pages, while revalidation keeps those cached pages truthful when data changes. Use **time-based revalidation** when slight staleness is acceptable (like a leaderboard refreshing every 60 seconds), and **on-demand revalidation** (`revalidatePath`, `revalidateTag`, or `updateTag`) inside mutations/webhooks when users must see updates right after saving.",
        "memoryTrick": "**Timer = `revalidate = N` (lazy clock); Instant = `revalidatePath('/url')` (1 route) or `revalidateTag('key', 'max')` / `updateTag('key')` (all routes with that tag).**",
        "relatedQuestions": [
          "Q: What is the difference between `revalidateTag('products', 'max')` and `updateTag('products')` in Next.js 16? — `revalidateTag` uses stale-while-revalidate (works in Route Handlers & Server Actions), whereas `updateTag` expires cache immediately inside Server Actions so the user sees their own write instantly.",
          "Q: Why must `fetch()` explicitly pass `cache: 'force-cache'` or `next: { revalidate }` in Next.js 16? — Because Next.js 15/16 changed `fetch()` to be uncached by default to prevent accidental stale data."
        ]
      }
    },
    {
      "id": "njs-6m-28",
      "number": 8,
      "marks": 6,
      "topic": "08. Caching & Revalidation",
      "question": "Explain the caching layers in Next.js (Request Memoization, Data Cache, Full Route Cache and Client Router Cache) with a simple diagram and an example of each.",
      "answer": "### Four Caching Layers in Next.js 16\n\n```text\nUser Browser ──► [ 4. Client Router Cache ] (Prefetched & visited layouts/routes in RAM)\n                      │ (Cache Miss)\n                      ▼\nNext.js Server ─► [ 3. Full Route Cache ]   (Pre-rendered HTML & RSC payload)\n                      │ (Dynamic / Revalidated)\n                      ▼\nRender Pass ────► [ 1. Request Memoization ] (Deduplicates same GET fetch in 1 render)\n                      │\n                      ▼\nData Source ────► [ 2. Data Cache ]          (Persistent opted-in fetch responses)\n```\n\n1. **Request Memoization (Server — Single Request):**\n   - Automatically deduplicates identical `GET`/`HEAD` `fetch()` calls during **one server render pass** (e.g., `generateMetadata()` and `page.tsx` both calling `fetch(\"/api/user\")` trigger only 1 real network request).\n\n2. **Data Cache (Server — Persistent Across Requests):**\n   - Stores opted-in `fetch()` responses (`cache: \"force-cache\"` or `next: { revalidate }`) on the server across users and requests until purged via `revalidateTag()` or `revalidatePath()`.\n\n3. **Full Route Cache (Server — Build/Revalidation):**\n   - Saves the rendered HTML and RSC payload for **static routes** at build time so repeat requests skip React rendering entirely.\n\n4. **Client Router Cache (Browser — Session):**\n   - Keeps prefetched static routes and shared layouts in browser memory so `<Link>` and Back/Forward navigations feel instant (dynamic page segments default to `staleTime: 0` in Next.js 15/16).",
      "studyGuide": {
        "concept": "Next.js operates a 4-layer caching stack spanning browser to database. Three layers live on the **server**—Request Memoization (lives only milliseconds during a single render), Data Cache (persists fetched payloads across requests), and Full Route Cache (persists compiled HTML + RSC output for static pages)—while only one layer, the **Client Router Cache**, lives in browser RAM during navigation.",
        "memoryTrick": "Remember **M-D-F-C** by lifespan: **M**emoization (1 render) -> **D**ata Cache (across requests, server) -> **F**ull Route Cache (HTML+RSC, server) -> **C**lient Router Cache (browser session).",
        "relatedQuestions": [
          "Q: How does React's `cache()` function relate to Request Memoization? — Request Memoization only deduplicates `fetch()` automatically; wrapping a direct Mongoose/SQL query in React `cache()` gives it the same per-request deduplication.",
          "Q: Which command clears the Client Router Cache for the current page from a Client Component? — Calling `router.refresh()` from `useRouter()`."
        ]
      }
    },
    {
      "id": "njs-6m-31",
      "number": 9,
      "marks": 6,
      "topic": "09. Forms & Validation",
      "question": "What is Zod? Explain how to create a Zod schema for a registration form (name, email, password), how the data is validated, and how errors are shown to the user. Also explain how React Hook Form is used with Zod, with examples.",
      "answer": "### Schema Validation with Zod + React Hook Form\n\n**Zod** is a TypeScript-first schema validation library used to define rules once and run the **exact same validation** on both client and server.\n\n### 1. Define Zod Schema (`src/lib/schemas.ts`)\n```ts\nimport { z } from \"zod\";\n\nexport const registerSchema = z.object({\n  name: z.string().min(2, \"Name needs 2+ chars\"),\n  email: z.string().email(\"Invalid email\"),\n  password: z.string().min(6, \"Password needs 6+ chars\"),\n});\n\nexport type RegisterInput = z.infer<typeof registerSchema>;\n```\n\n### 2. Validate on Server (`safeParse`)\n```ts\nconst result = registerSchema.safeParse(rawData);\nif (!result.success) {\n  return { errors: result.error.flatten().fieldErrors };\n}\n// result.data is safely typed as RegisterInput\n```\n\n### 3. React Hook Form + `zodResolver`\n`zodResolver` connects Zod to `useForm`, filling `formState.errors` automatically:\n\n```tsx\n\"use client\";\nimport { useForm } from \"react-hook-form\";\nimport { zodResolver } from \"@hookform/resolvers/zod\";\nimport { registerSchema, type RegisterInput } from \"@/lib/schemas\";\n\nexport default function RegisterForm() {\n  const { register, handleSubmit, formState: { errors } } = useForm<RegisterInput>({\n    resolver: zodResolver(registerSchema),\n  });\n\n  return (\n    <form onSubmit={handleSubmit((d) => console.log(d))}>\n      <input {...register(\"name\")} placeholder=\"Name\" />\n      {errors.name && <p>{errors.name.message}</p>}\n      <input {...register(\"email\")} placeholder=\"Email\" />\n      {errors.email && <p>{errors.email.message}</p>}\n      <input type=\"password\" {...register(\"password\")} placeholder=\"Password\" />\n      {errors.password && <p>{errors.password.message}</p>}\n      <button type=\"submit\">Register</button>\n    </form>\n  );\n}\n```",
      "studyGuide": {
        "concept": "TypeScript types disappear at runtime—they cannot stop a user from typing an invalid email or sending bad JSON over HTTP. Zod solves both runtime validation and TypeScript typing from a single source of truth (`z.infer<typeof schema>`), while `zodResolver` plugs that exact schema into React Hook Form for instant client feedback and `safeParse()` re-validates on the server.",
        "memoryTrick": "Zod 3-step pipeline: **`z.object({...})`** (define) -> **`z.infer`** (TS type) -> **`zodResolver`** (client RHF) + **`safeParse()`** (server action).",
        "relatedQuestions": [
          "Q: Why should you use `safeParse()` instead of `parse()` in Server Actions and Route Handlers? — `safeParse()` returns `{ success, data, error }` cleanly without throwing exceptions, making it ideal for expected validation errors.",
          "Q: How do you convert string values from `FormData` (like `'42'`) into numbers in a Zod schema? — Use `z.coerce.number()` so Zod converts the string `'42'` into the number `42` before validating min/max rules."
        ]
      }
    },
    {
      "id": "njs-6m-34",
      "number": 10,
      "marks": 6,
      "topic": "10. Server Actions",
      "question": "What are Server Actions? Explain the following with examples: (i) the `\"use server\"` directive and where Server Actions can be defined, (ii) using a Server Action with a `<form>`, (iii) validating the form data inside a Server Action, (iv) showing errors and a pending state using `useActionState`, (v) revalidating data and redirecting the user after a successful change.",
      "answer": "### Server Actions in Next.js 16\n\n**Server Actions** are `\"use server\"` async functions that run **strictly on the server** and are called directly from `<form>` or Client Components without separate API routes.\n\n### (i) `\"use server\"` & Where Defined\n- **File-level:** Line 1 of `app/actions/postActions.ts` marks every exported async function as a Server Action.\n- **Inline:** Line 1 inside an `async function` within a Server Component.\n\n### (ii) Form Action, (iii) Validation & (v) Revalidate + Redirect\n```ts\n// app/actions/postActions.ts\n\"use server\";\nimport { z } from \"zod\";\nimport { revalidatePath } from \"next/cache\";\nimport { redirect } from \"next/navigation\";\n\nconst schema = z.object({ title: z.string().min(3, \"Title too short\") });\ntype State = { error?: string };\n\nexport async function createPost(_p: State, fd: FormData): Promise<State> {\n  const parsed = schema.safeParse({ title: fd.get(\"title\") });\n  if (!parsed.success) {\n    return { error: parsed.error.flatten().fieldErrors.title?.[0] };\n  }\n  await db.posts.create({ title: parsed.data.title });\n  revalidatePath(\"/posts\"); // (v) Purge cached route\n  redirect(\"/posts\");       // (v) Redirect (outside try/catch)\n}\n```\n\n### (iv) Errors & Pending State (`useActionState`)\n```tsx\n\"use client\";\nimport { useActionState } from \"react\";\nimport { createPost } from \"@/app/actions/postActions\";\n\nexport default function NewPostForm() {\n  const [state, formAction, isPending] = useActionState(createPost, {});\n  return (\n    <form action={formAction}>\n      <input name=\"title\" placeholder=\"Post title\" />\n      {state.error && <p className=\"text-red-600\">{state.error}</p>}\n      <button disabled={isPending}>{isPending ? \"Saving...\" : \"Create\"}</button>\n    </form>\n  );\n}\n```",
      "studyGuide": {
        "concept": "Server Actions close the gap between your React UI and database mutations. Instead of manually wiring `onSubmit`, `fetch('/api/posts', { method: 'POST' })`, JSON headers, and state variables, you wire `<form action={formAction}>` via React 19's `useActionState`—Next.js automatically serializes `FormData` over HTTP `POST`, validates with Zod on the server, mutates the DB, purges the cache, and redirects.",
        "memoryTrick": "Server Action lifecycle **V-M-R-R**: **V**alidate (+ auth check) -> **M**utate DB -> **R**evalidate (`revalidatePath`) -> **R**edirect (ALWAYS outside `try/catch`!).",
        "relatedQuestions": [
          "Q: Why must `redirect('/posts')` NEVER be called inside a `try/catch` block? — Next.js implements `redirect()` by throwing a special internal error; a `catch` block would swallow it and prevent navigation.",
          "Q: What are the 3 elements returned by `[state, formAction, isPending] = useActionState(action, init)`? — The latest returned `state`, the wrapped `formAction` to pass to `<form action={...}>`, and a boolean `isPending` loading flag."
        ]
      }
    },
    {
      "id": "njs-6m-37",
      "number": 11,
      "marks": 6,
      "topic": "11. Backend & API Route Handlers",
      "question": "What is a Route Handler, and how does it differ from a Server Action? Using a products API as an example: (i) design the file and folder structure for the products API and its dynamic product route, (ii) explain the CRUD operations `GET` (list all and get one), `POST` (create), `PATCH` (update) and `DELETE` (delete), with suitable status codes.",
      "answer": "### Route Handlers vs. Server Actions\n- **Route Handler (`route.ts`):** Standard REST HTTP endpoints (`/api/...`) returning `NextResponse.json()`, usable by web, mobile apps, and webhooks.\n- **Server Action (`\"use server\"`):** Server RPC functions invoked directly from Next.js forms/UI.\n\n### (i) Products API Folder Structure\n```text\napp/api/products/\n├── route.ts       --> GET (all), POST (create)\n└── [id]/route.ts  --> GET (one), PATCH (update), DELETE\n```\n\n### (ii) CRUD Operations & Status Codes\n\n**1. `app/api/products/route.ts` (`GET` list & `POST` create):**\n```ts\nimport { NextRequest, NextResponse } from \"next/server\";\n\nexport async function GET() {\n  return NextResponse.json(await db.products.findMany(), { status: 200 });\n}\n\nexport async function POST(req: NextRequest) {\n  const body = await req.json();\n  if (!body.name) return NextResponse.json({ error: \"Name required\" }, { status: 400 });\n  return NextResponse.json(await db.products.create(body), { status: 201 });\n}\n```\n\n**2. `app/api/products/[id]/route.ts` (`GET` one, `PATCH`, `DELETE`):**\n```ts\nimport { NextRequest, NextResponse } from \"next/server\";\ntype Ctx = { params: Promise<{ id: string }> };\n\nexport async function GET(_: NextRequest, { params }: Ctx) {\n  const item = await db.products.findById((await params).id);\n  return item ? NextResponse.json(item) : NextResponse.json({ error: \"Not found\" }, { status: 404 });\n}\n\nexport async function PATCH(req: NextRequest, { params }: Ctx) {\n  const item = await db.products.update((await params).id, await req.json());\n  return item ? NextResponse.json(item) : NextResponse.json({ error: \"Not found\" }, { status: 404 });\n}\n\nexport async function DELETE(_: NextRequest, { params }: Ctx) {\n  await db.products.delete((await params).id);\n  return NextResponse.json({ deleted: true }, { status: 200 });\n}\n```",
      "studyGuide": {
        "concept": "RESTful APIs split cleanly into two files: a **collection route** (`api/products/route.ts`) for operations without a specific ID (`GET` all, `POST` new) and an **item route** (`api/products/[id]/route.ts`) for single-record operations (`GET` one, `PATCH` partial update, `DELETE` remove). Exporting uppercase HTTP method names lets Next.js dispatch requests directly using Web-standard `NextRequest` and `NextResponse`.",
        "memoryTrick": "**Collection `route.ts` = GET all (200) + POST (201/400); Item `[id]/route.ts` = GET/PATCH/DELETE (200/404) with `await params`!**",
        "relatedQuestions": [
          "Q: What HTTP status code does Next.js automatically return if a client sends a `PUT` request to a `route.ts` that only exports `GET` and `POST`? — `405 Method Not Allowed`.",
          "Q: In Next.js 15/16, are `GET` Route Handlers cached by default? — No; `GET` Route Handlers are uncached by default (opt into static caching explicitly with `export const dynamic = 'force-static'`)."
        ]
      }
    },
    {
      "id": "njs-6m-38",
      "number": 12,
      "marks": 6,
      "topic": "11. Backend & API Route Handlers",
      "question": "Compare Server Actions and Route Handlers in detail. Cover how each is defined and called, who can use each, which HTTP methods each supports, and when each should be used. End with a comparison table.",
      "answer": "### Server Actions vs. Route Handlers in Detail\n\n1. **How Each is Defined & Called:**\n   - **Server Action:** An `async` function marked with `\"use server\"`. Called directly in `<form action={fn}>` or `onClick={() => fn()}` inside React components.\n   - **Route Handler:** Named HTTP method functions (`GET`, `POST`, `PATCH`, `DELETE`) exported from `app/api/.../route.ts`. Called via `fetch(\"/api/...\")` or external HTTP clients.\n\n2. **Who Can Use Each:**\n   - **Server Actions:** Intended for your own Next.js frontend UI (Next.js exposes them as POST endpoints, so each action must still validate authentication and authorization).\n   - **Route Handlers:** Standard public HTTP API interface for any client (Next.js browser UI, React Native mobile apps, Postman, Stripe/GitHub webhooks).\n\n3. **HTTP Methods Supported:**\n   - **Server Actions:** Always execute over `POST` internally.\n   - **Route Handlers:** Support all standard HTTP verbs (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`).\n\n4. **When to Use Which:**\n   - Use **Server Actions** for UI forms, button mutations, and easy `revalidatePath()` + `redirect()`.\n   - Use **Route Handlers** for public REST APIs, mobile app backends, webhooks, or non-JSON responses (PDF/CSV).\n\n### Comparison Table\n\n| Feature | Server Actions | Route Handlers (`route.ts`) |\n|---|---|---|\n| **Directive / File** | `\"use server\"` function | `app/api/.../route.ts` |\n| **HTTP Methods** | `POST` only (automatic) | `GET, POST, PUT, PATCH, DELETE` |\n| **Intended Clients** | Intended for app UI (requires auth checks) | Public/external clients, mobile apps, webhooks |\n| **Form & Cache Integration** | Built-in (`useActionState`, `revalidatePath`) | Manual `fetch()` + JSON parsing |\n| **Best For** | Form submissions & UI mutations | REST APIs, webhooks, mobile backends |",
      "studyGuide": {
        "concept": "Both Server Actions and Route Handlers run TypeScript on the server, so students often confuse when to reach for each. The simple rule is **who is calling it**: if only your own Next.js React forms/buttons trigger a data mutation, Server Actions give you zero boilerplate plus automatic `useActionState` and `revalidatePath`; if mobile apps, third-party webhooks, or standard HTTP `GET` consumers need an endpoint, build a Route Handler.",
        "memoryTrick": "**Server Actions = Internal Next.js UI mutations (`POST` only, `'use server'`); Route Handlers = Universal HTTP APIs (all verbs, `route.ts`).**",
        "relatedQuestions": [
          "Q: Should you use a Server Action to fetch initial data for a page? — No; Server Actions always run over `POST` and are designed for mutations—fetch data directly in `async` Server Components or `GET` Route Handlers.",
          "Q: Why must both Server Actions AND Route Handlers share a service/validation layer in `src/lib/`? — Keeping auth, Zod validation, and Mongoose/DB logic in `src/lib/services/` avoids duplication and keeps both entry points thin and consistent."
        ]
      }
    }
  ],
  "samplePapers": [
    {
      "id": "njs-sp-1",
      "title": "Next.js Theory Examination (Practice Paper)",
      "totalMarks": 60,
      "subtitle": "Next.js 16 (App Router) — Full 60-Mark Practice Paper with Solutions",
      "instructions": [
        "Attempt all questions.",
        "Make suitable assumptions wherever necessary.",
        "Figures to the right indicate full marks.",
        "Q.3, Q.4 and Q.5 have an internal choice (OR) in part (c).",
        "Explain your answers with examples, diagrams, folder structures or short code snippets wherever useful.",
        "All questions refer to Next.js 16 with the App Router unless stated otherwise."
      ],
      "sections": [
        {
          "title": "Q.1 Multiple Choice Questions (1 mark each) — [12]",
          "mcqs": [
            {
              "id": "njs-sp-q1-1",
              "number": 1,
              "question": "Which of the following is a framework rather than a library?",
              "options": [
                {
                  "label": "A",
                  "text": "React"
                },
                {
                  "label": "B",
                  "text": "Next.js"
                },
                {
                  "label": "C",
                  "text": "Lodash"
                },
                {
                  "label": "D",
                  "text": "Axios"
                }
              ],
              "correctIndex": 1,
              "explanation": "Next.js is a full-stack framework; React, Lodash, and Axios are libraries.",
              "memoryTip": "React, Lodash, and Axios are libraries you call; Next.js is the framework that structures and calls your code."
            },
            {
              "id": "njs-sp-q1-2",
              "number": 2,
              "question": "Which file is used to configure Next.js settings for a project?",
              "options": [
                {
                  "label": "A",
                  "text": "next.config.ts"
                },
                {
                  "label": "B",
                  "text": "package.json"
                },
                {
                  "label": "C",
                  "text": "tsconfig.json"
                },
                {
                  "label": "D",
                  "text": ".env.local"
                }
              ],
              "correctIndex": 0,
              "explanation": "next.config.ts stores Next.js configuration options.",
              "memoryTip": "Next.js settings -> `next.config.ts`; npm scripts -> `package.json`; secrets -> `.env.local`."
            },
            {
              "id": "njs-sp-q1-3",
              "number": 3,
              "question": "Which component is used for client-side navigation between pages in Next.js?",
              "options": [
                {
                  "label": "A",
                  "text": "<a>"
                },
                {
                  "label": "B",
                  "text": "<Link>"
                },
                {
                  "label": "C",
                  "text": "<Navigate>"
                },
                {
                  "label": "D",
                  "text": "<Route>"
                }
              ],
              "correctIndex": 1,
              "explanation": "<Link> from next/link provides client-side navigation without full page reloads.",
              "memoryTip": "Always use `<Link>` from `next/link` for internal transitions to keep SPA speed and layout state."
            },
            {
              "id": "njs-sp-q1-4",
              "number": 4,
              "question": "Which prop does a layout receive to render the page or nested layout inside it?",
              "options": [
                {
                  "label": "A",
                  "text": "children"
                },
                {
                  "label": "B",
                  "text": "page"
                },
                {
                  "label": "C",
                  "text": "content"
                },
                {
                  "label": "D",
                  "text": "slot"
                }
              ],
              "correctIndex": 0,
              "explanation": "Layouts receive the children prop to render child pages or nested layouts.",
              "memoryTip": "Layouts render `{children}` for the active page or child layout (and named props for `@slot` parallel routes)."
            },
            {
              "id": "njs-sp-q1-5",
              "number": 5,
              "question": "In the App Router, components are by default:",
              "options": [
                {
                  "label": "A",
                  "text": "Client Components"
                },
                {
                  "label": "B",
                  "text": "Server Components"
                },
                {
                  "label": "C",
                  "text": "Static HTML only"
                },
                {
                  "label": "D",
                  "text": "Web Components"
                }
              ],
              "correctIndex": 1,
              "explanation": "Every component in app/ is a Server Component unless marked with \"use client\".",
              "memoryTip": "Server-first by default in `app/`; add `'use client'` on line 1 only when browser interactivity is required."
            },
            {
              "id": "njs-sp-q1-6",
              "number": 6,
              "question": "Which special file shows a fallback UI while a route segment is loading?",
              "options": [
                {
                  "label": "A",
                  "text": "loading.tsx"
                },
                {
                  "label": "B",
                  "text": "pending.tsx"
                },
                {
                  "label": "C",
                  "text": "suspense.tsx"
                },
                {
                  "label": "D",
                  "text": "fallback.tsx"
                }
              ],
              "correctIndex": 0,
              "explanation": "loading.tsx automatically creates a Suspense loading boundary for the route.",
              "memoryTip": "`loading.tsx` wraps `page.tsx` in a React `<Suspense>` fallback automatically."
            },
            {
              "id": "njs-sp-q1-7",
              "number": 7,
              "question": "Which function clears the cached data of a specific path on demand?",
              "options": [
                {
                  "label": "A",
                  "text": "refreshPath()"
                },
                {
                  "label": "B",
                  "text": "revalidatePath()"
                },
                {
                  "label": "C",
                  "text": "clearCache()"
                },
                {
                  "label": "D",
                  "text": "router.reload()"
                }
              ],
              "correctIndex": 1,
              "explanation": "revalidatePath(\"/path\") purges cached data for a given path on demand.",
              "memoryTip": "Purge one route -> `revalidatePath('/path')`; purge across routes by label -> `revalidateTag('tag', 'max')`."
            },
            {
              "id": "njs-sp-q1-8",
              "number": 8,
              "question": "Which library is commonly used with Next.js to define a schema and validate form data?",
              "options": [
                {
                  "label": "A",
                  "text": "Zod"
                },
                {
                  "label": "B",
                  "text": "Axios"
                },
                {
                  "label": "C",
                  "text": "Express"
                },
                {
                  "label": "D",
                  "text": "Lodash"
                }
              ],
              "correctIndex": 0,
              "explanation": "Zod is used for TypeScript schema validation on both client and server.",
              "memoryTip": "Zod defines schemas once and validates forms safely with `safeParse()` on both client and server."
            },
            {
              "id": "njs-sp-q1-9",
              "number": 9,
              "question": "Which function is used to return a JSON response from a Route Handler?",
              "options": [
                {
                  "label": "A",
                  "text": "NextResponse.json()"
                },
                {
                  "label": "B",
                  "text": "res.send()"
                },
                {
                  "label": "C",
                  "text": "sendJSON()"
                },
                {
                  "label": "D",
                  "text": "render.json()"
                }
              ],
              "correctIndex": 0,
              "explanation": "App Router Route Handlers use NextResponse.json(data, { status }).",
              "memoryTip": "App Router `route.ts` uses `NextResponse.json(data, { status })`, never Express `res.send()`."
            },
            {
              "id": "njs-sp-q1-10",
              "number": 10,
              "question": "Which component is used to display optimized images in Next.js?",
              "options": [
                {
                  "label": "A",
                  "text": "<img> from HTML"
                },
                {
                  "label": "B",
                  "text": "<Image> from next/image"
                },
                {
                  "label": "C",
                  "text": "<Picture> from next/picture"
                },
                {
                  "label": "D",
                  "text": "<Img> from next/media"
                }
              ],
              "correctIndex": 1,
              "explanation": "<Image> from next/image automatically optimizes, resizes, and lazy-loads images.",
              "memoryTip": "`<Image>` from `next/image` resizes, serves WebP/AVIF, lazy-loads, and prevents CLS layout shift."
            },
            {
              "id": "njs-sp-q1-11",
              "number": 11,
              "question": "During a full-page load, which file is rendered in a parallel route slot when Next.js cannot recover an active route match?",
              "options": [
                {
                  "label": "A",
                  "text": "page.tsx"
                },
                {
                  "label": "B",
                  "text": "default.tsx"
                },
                {
                  "label": "C",
                  "text": "fallback.tsx"
                },
                {
                  "label": "D",
                  "text": "not-found.tsx"
                }
              ],
              "correctIndex": 1,
              "explanation": "Soft navigation retains the active slot page, whereas default.tsx serves as the fallback on full-page loads (and Next.js 16 requires explicit default.tsx files for all parallel slots).",
              "memoryTip": "Every `@slot` parallel route needs a `default.tsx` fallback for hard page reloads in Next.js 16."
            },
            {
              "id": "njs-sp-q1-12",
              "number": 12,
              "question": "Which config option limits proxy.ts to run only on specific paths?",
              "options": [
                {
                  "label": "A",
                  "text": "routes"
                },
                {
                  "label": "B",
                  "text": "paths"
                },
                {
                  "label": "C",
                  "text": "matcher"
                },
                {
                  "label": "D",
                  "text": "include"
                }
              ],
              "correctIndex": 2,
              "explanation": "export const config = { matcher: [...] } filters paths intercepted by proxy.ts.",
              "memoryTip": "`export const config = { matcher: ['/dashboard/:path*'] }` restricts `proxy.ts` to matching routes only."
            }
          ]
        },
        {
          "title": "Q.2 — [12]",
          "questions": [
            {
              "id": "njs-sp-2a",
              "label": "Q.2 (a)",
              "marks": 3,
              "question": "What is the difference between a library and a framework? Explain why React is called a library and Next.js is called a framework, with examples.",
              "answer": "| Feature | Library (React) | Framework (Next.js) |\n|---|---|---|\n| **Control** | **You** call the library when needed | **Framework** calls your code & controls structure |\n| **Scope** | Handles **UI only** (components, state) | Full app stack (routing, SSR, APIs, optimization) |\n| **Setup** | You install router, SEO, build tools yourself | Built-in conventions (`app/page.tsx`, `layout.tsx`) |\n\n- **React (Library):** Only builds UI components (`useState`, JSX); you decide how to handle routing or data fetching.\n- **Next.js (Framework):** Built on top of React; enforces a folder structure (`app/`), handles routing, rendering, and backend APIs automatically.",
              "studyGuide": {
                "concept": "The defining boundary between a library and a framework is **Inversion of Control**: you call a library's functions when and where you choose, whereas a framework owns the application skeleton and calls *your* files (`page.tsx`, `layout.tsx`, `route.ts`) at specific points in the request lifecycle.",
                "memoryTrick": "**Library = Toolbox you pick from (React); Framework = Blueprint that calls your code (Next.js).**",
                "relatedQuestions": [
                  "Q: Give two more examples of JS libraries vs frameworks. — Libraries: React, Lodash, Axios, Zod; Frameworks: Next.js, Angular, NestJS.",
                  "Q: Why does Next.js need conventions like `app/page.tsx`? — Conventions eliminate manual router/SSR wiring so the framework can optimize bundling, streaming, and caching automatically."
                ]
              }
            },
            {
              "id": "njs-sp-2b",
              "label": "Q.2 (b)",
              "marks": 3,
              "question": "What is the \"use client\" directive? Explain with an example why hooks such as useState and event handlers such as onClick can be used only in Client Components.",
              "answer": "The **`\"use client\"`** directive is placed at the very top of a file (line 1) to mark a component and its imports as a **Client Component**.\n\n**Why `useState` & `onClick` only work in Client Components:**\n- Server Components execute once on the server to produce static UI—they have no live browser DOM or event loop.\n- Hooks like `useState` maintain interactive memory in the browser, and `onClick` attaches DOM event listeners, which only exist on the client.\n\n```tsx\n\"use client\";\nimport { useState } from \"react\";\n\nexport default function LikeButton() {\n  const [likes, setLikes] = useState(0);\n  return <button onClick={() => setLikes(likes + 1)}>Likes: {likes}</button>;\n}\n```",
              "studyGuide": {
                "concept": "Because every component in `app/` defaults to a Server Component that executes once on Node.js with no browser DOM, React hooks (`useState`, `useEffect`) and event listeners (`onClick`) cannot run there. Adding `'use client'` on line 1 creates the Server-to-Client boundary so that component—and everything it imports—hydrates interactively in the browser.",
                "memoryTrick": "**Line 1 `'use client'`** whenever a component needs **H-E-B**: **H**ooks, **E**vents, or **B**rowser APIs (`window`/`localStorage`).",
                "relatedQuestions": [
                  "Q: Where should `'use client'` be placed in a component tree for best performance? — Push it as far down to the smallest interactive leaf component (e.g., `LikeButton`) as possible so parent pages stay Server Components.",
                  "Q: Can a Client Component import a Server Component directly? — No; instead, pass the Server Component as `{children}` from a parent Server Component."
                ]
              }
            },
            {
              "id": "njs-sp-2c",
              "label": "Q.2 (c)",
              "marks": 6,
              "question": "Explain dynamic routing in the App Router with folder structures and examples. Cover: (i) dynamic segments such as [id], and how a page reads params, (ii) the difference between catch-all [...slug] and optional catch-all [[...slug]] routes, (iii) the difference between <Link>, useRouter() and redirect() for navigation.",
              "answer": "### Dynamic Routing in the Next.js 16 App Router\n\n```text\napp/\n├── products/[id]/page.tsx       --> /products/101\n├── docs/[...slug]/page.tsx      --> /docs/guides/auth\n└── shop/[[...slug]]/page.tsx    --> /shop  OR  /shop/electronics/laptops\n```\n\n### (i) Dynamic Segments (`[id]`) & Reading `params`\nFolder names in `[brackets]` capture dynamic URL values. In **Next.js 16**, `params` is a `Promise` and must be awaited:\n```tsx\n// app/products/[id]/page.tsx\nexport default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {\n  const { id } = await params;\n  return <h1>Product ID: {id}</h1>;\n}\n```\n\n### (ii) Catch-All (`[...slug]`) vs. Optional Catch-All (`[[...slug]]`)\n- **`[...slug]`:** Requires **at least 1 segment**. Matches `/docs/a` and `/docs/a/b` (`slug = [\"a\", \"b\"]`), but **does NOT match `/docs`**.\n- **`[[...slug]]`:** Matches **0 or more segments**. Matches `/shop` (`slug = undefined`) AND `/shop/shoes/nike` (`slug = [\"shoes\", \"nike\"]`).\n\n### (iii) `<Link>` vs. `useRouter()` vs. `redirect()`\n\n| Method | Where Used | Purpose |\n|---|---|---|\n| **`<Link href=\"...\">`** | JSX (Server or Client) | User clicks a link; prefetches & navigates smoothly on client |\n| **`useRouter()`** | Client Components (`\"use client\"`) | Programmatic navigation (`router.push(\"/home\")`) after events |\n| **`redirect(\"/login\")`** | Server Components / Server Actions | Server-side redirect before rendering or after form mutation |",
              "studyGuide": {
                "concept": "Dynamic routing turns URL segments directly into typed function parameters so one template file (`app/products/[id]/page.tsx`) can serve millions of items without creating millions of files. Pair it with the right navigation tool for the execution environment: `<Link>` for user clicks in JSX, `useRouter()` for browser events in Client Components, and `redirect()` for server-side bounces.",
                "memoryTrick": "Nav triad by environment: **JSX click -> `<Link>` | Browser event -> `useRouter()` | Server/Action -> `redirect()`**. And always **`await params`** in Next.js 16!",
                "relatedQuestions": [
                  "Q: What is the difference between `redirect()` and `permanentRedirect()` from `next/navigation`? — `redirect()` issues a temporary `307` (or `303` in Server Actions), while `permanentRedirect()` issues a permanent `308`.",
                  "Q: What happens if a `page.tsx` uses `[...slug]` and a user visits the base path `/docs`? — Next.js returns 404 unless there is a separate `app/docs/page.tsx` or you switch to optional `[[...slug]]`."
                ]
              }
            }
          ]
        },
        {
          "title": "Q.3 — [12]",
          "questions": [
            {
              "id": "njs-sp-3a",
              "label": "Q.3 (a)",
              "marks": 3,
              "question": "What is the difference between server-side and client-side data fetching? Explain with an example of each, and state which one is preferred for loading the initial data of a page.",
              "answer": "| Feature | Server-Side Fetching | Client-Side Fetching |\n|---|---|---|\n| **Where it runs** | `async` Server Component on server | `useEffect` / TanStack Query in browser |\n| **Security & SEO** | Hides API keys; sends full HTML | Public APIs only; waits for JS to load |\n\n- **Server-Side Example:**\n  ```tsx\n  export default async function Page() {\n    const posts: { id: number; title: string }[] = await fetch(\n      \"https://api.example.com/posts\"\n    ).then((r) => r.json());\n    return <ul>{posts.map((p) => <li key={p.id}>{p.title}</li>)}</ul>;\n  }\n  ```\n- **Client-Side Example:** Calling `fetch(\"/api/posts\")` inside `useEffect` in a `\"use client\"` component.\n- **Preferred for initial load:** **Server-side fetching**—faster first paint, strong SEO, and keeps DB/API secrets off the browser.",
              "studyGuide": {
                "concept": "Fetching initial data inside an `async` Server Component runs directly on the server before HTML streams to the browser—cutting out client waterfalls, exposing zero secret keys, and giving search crawlers complete markup. Reserve client-side fetching (e.g., TanStack Query) for live browser-driven interactions like polling, infinite scroll, or client-only filters.",
                "memoryTrick": "**First load = Server (`async` component, secure + SEO); Live client updates = Browser (`useEffect`/TanStack Query).**",
                "relatedQuestions": [
                  "Q: How can you show a loading spinner while an `async` Server Component fetches data? — Add a sibling `loading.tsx` file or wrap the slow async component in `<Suspense fallback={...}>`.",
                  "Q: Why shouldn't a Server Component fetch its own `/api/posts` route over HTTP? — Calling the database/service helper directly avoids an extra network hop and works smoothly during `next build`."
                ]
              }
            },
            {
              "id": "njs-sp-3b",
              "label": "Q.3 (b)",
              "marks": 3,
              "question": "What is Zustand? Explain how a Zustand store is created and used in a component, with an example such as a theme or counter store.",
              "answer": "**Zustand** is a minimal, fast state-management library for React using hooks without Redux boilerplate.\n\n**1. Create Store (`store/useCounterStore.ts`):**\n```ts\nimport { create } from \"zustand\";\n\nexport const useCounterStore = create<{ count: number; inc: () => void }>((set) => ({\n  count: 0,\n  inc: () => set((state) => ({ count: state.count + 1 })),\n}));\n```\n\n**2. Use in Any Client Component:**\n```tsx\n\"use client\";\nimport { useCounterStore } from \"@/store/useCounterStore\";\n\nexport default function Counter() {\n  const { count, inc } = useCounterStore();\n  return <button onClick={inc}>Count: {count}</button>;\n}\n```",
              "studyGuide": {
                "concept": "Zustand solves cross-component global state (like a shopping cart or dark-mode theme) without prop drilling or Redux's actions/reducers/Provider boilerplate. Calling `create((set) => ...)` generates a normal React hook that any Client Component can read or mutate directly.",
                "memoryTrick": "Zustand = **`create((set) => ({ state, action }))`** + call hook inside `'use client'` (Zero `<Provider>` needed!).",
                "relatedQuestions": [
                  "Q: How do you avoid unnecessary re-renders when a component only needs `count` from a big Zustand store? — Pass a selector function: `const count = useCounterStore((state) => state.count);`.",
                  "Q: Which Zustand middleware saves state to `localStorage` automatically? — `persist` from `'zustand/middleware'`."
                ]
              }
            },
            {
              "id": "njs-sp-3c",
              "label": "Q.3 (c)",
              "marks": 6,
              "question": "What is the difference between static rendering and dynamic rendering in Next.js? Cover: (i) how Next.js decides whether a page is static or dynamic, (ii) using generateStaticParams to pre-render dynamic routes, (iii) keeping static pages up to date using ISR, (iv) examples of pages that should be static and pages that should be dynamic.",
              "answer": "### Static vs. Dynamic Rendering in Next.js 16\n\n### (i) How Next.js Decides Static vs. Dynamic\n- **Static (Default):** When a route uses no request-specific APIs and only static data or cached fetches (`cache: \"force-cache\"` / `next: { revalidate }`), Next.js pre-renders it **once at build time**.\n- **Dynamic:** Next.js automatically switches a route to dynamic (renders per request) when it calls async request APIs (**`await cookies()`**, **`await headers()`**, **`await searchParams`**), sets **`fetch(..., { cache: \"no-store\" })`**, or exports **`export const dynamic = \"force-dynamic\"`** (note: `fetch()` is uncached by default in Next.js 15/16).\n\n### (ii) Pre-Rendering Dynamic Routes with `generateStaticParams`\nLists all dynamic `[slug]` values to pre-build as static HTML at build time:\n```tsx\nexport async function generateStaticParams() {\n  const posts = await getAllPosts();\n  return posts.map((p) => ({ slug: p.slug }));\n}\n```\n\n### (iii) Keeping Static Pages Fresh with ISR\nExport `revalidate` (seconds) so cached static pages regenerate in the background after expiry:\n```tsx\nexport const revalidate = 3600; // Refresh at most once per hour\n```\n\n### (iv) Examples\n- **Static:** Landing page (`/`), About/Pricing pages, Blog posts, Documentation.\n- **Dynamic:** Shopping cart (`/cart`), User dashboard (`/dashboard`), Live search (`/search?q=...`).",
              "studyGuide": {
                "concept": "Static rendering trades per-request freshness for raw CDN speed by doing the React rendering work once during `npm run build`. Dynamic rendering runs React on every incoming HTTP request because the output depends on the specific user's cookies, headers, query parameters, or live uncached database state—and ISR bridges the gap by refreshing static pages periodically in the background.",
                "memoryTrick": "Dynamic triggers **C-H-S-N**: **`cookies()`**, **`headers()`**, **`searchParams`**, **`no-store`** (or `force-dynamic`). Anything else + cached data = Static!",
                "relatedQuestions": [
                  "Q: How do you check in your terminal which routes built as Static vs Dynamic? — Run `npm run build` and inspect the route table: `○` (Static) vs `ƒ` (Dynamic).",
                  "Q: What happens in Next.js 16 if you enable `cacheComponents: true`? — Routes render dynamically by default and you opt specific components/functions into static caching using the `'use cache'` directive."
                ]
              }
            },
            {
              "id": "njs-sp-3c-or",
              "label": "Q.3 (c) [OR]",
              "marks": 6,
              "isOrOption": true,
              "question": "What is caching? Explain the caching layers in Next.js with a simple diagram and an example of each: (i) Request Memoization, (ii) Data Cache, (iii) Full Route Cache, (iv) Client Router Cache.",
              "answer": "### Caching & Four Caching Layers in Next.js 16\n\n**Caching** stores fetched data and pre-rendered route output so repeated requests return fast without re-querying databases or re-rendering React from scratch.\n\n```text\nUser Browser ──► [ 4. Client Router Cache ] (Prefetched & visited layouts/routes in RAM)\n                      │ (Cache Miss)\n                      ▼\nNext.js Server ─► [ 3. Full Route Cache ]   (Pre-rendered HTML & RSC payload)\n                      │ (Dynamic / Revalidated)\n                      ▼\nRender Pass ────► [ 1. Request Memoization ] (Deduplicates same GET fetch in 1 render)\n                      │\n                      ▼\nData Source ────► [ 2. Data Cache ]          (Persistent opted-in fetch responses)\n```\n\n1. **Request Memoization (Server — Single Request):**\n   - Deduplicates identical `GET`/`HEAD` `fetch()` calls within **one render pass** (e.g., `layout.tsx` and `page.tsx` requesting the same URL execute only 1 fetch).\n\n2. **Data Cache (Server — Persistent Across Requests):**\n   - Persists opted-in `fetch()` responses (`cache: \"force-cache\"` or `next: { revalidate }`) on the server across requests until invalidated via `revalidateTag()` / `revalidatePath()`.\n\n3. **Full Route Cache (Server — Build/Revalidation):**\n   - Stores pre-rendered HTML and RSC payloads for **static routes** on the server so repeat visits load instantly.\n\n4. **Client Router Cache (Browser — Session):**\n   - Stores prefetched static routes and mounted layouts in browser memory so `<Link>` and Back/Forward transitions feel instant (dynamic pages default to `staleTime: 0` in Next.js 15/16).",
              "studyGuide": {
                "concept": "Caching in Next.js isn't a single switch—it's four coordinated layers working at different scopes. Request Memoization avoids duplicate calls inside a single render, the Data Cache remembers raw fetch data across users, the Full Route Cache remembers whole pre-rendered pages, and the Client Router Cache remembers visited/prefetched segments right inside the user's browser.",
                "memoryTrick": "**3 Server + 1 Browser = M-D-F-C**: **M**emoization (1 render), **D**ata Cache (fetch JSON), **F**ull Route (HTML+RSC), **C**lient Router (browser RAM).",
                "relatedQuestions": [
                  "Q: How do you clear the Data Cache and Full Route Cache immediately after updating a product? — Call `revalidatePath('/products')` or `revalidateTag('products', 'max')` / `updateTag('products')` inside a Server Action.",
                  "Q: Why is Request Memoization cleared as soon as the server finishes rendering a single request? — So user-specific data fetched during Request A never leaks into Request B."
                ]
              }
            }
          ]
        },
        {
          "title": "Q.4 — [12]",
          "questions": [
            {
              "id": "njs-sp-4a",
              "label": "Q.4 (a)",
              "marks": 3,
              "question": "What is the difference between authentication and authorization? Explain with examples, and explain why authorization must always be checked on the server.",
              "answer": "| Concept | Meaning | Example |\n|---|---|---|\n| **Authentication (Who are you?)** | Verifying a user's identity | Logging in with email + password or JWT/session |\n| **Authorization (What can you do?)** | Checking if the logged-in user has permission for an action | Only an `admin` can delete users; a `student` cannot |\n\n**Why Authorization Must Always Be Checked on the Server:**\n- UI buttons (`{isAdmin && <DeleteBtn />}`) only hide controls in the browser—an attacker can still call the API/Server Action directly.\n- Checking `session.user.role === \"admin\"` on the server ensures unauthorized requests are always blocked.",
              "studyGuide": {
                "concept": "Authentication verifies identity ('Who is calling?'), while Authorization verifies permission ('Is this identity allowed to delete this record?'). Client-side checks (`if (isAdmin)`) are strictly cosmetic UI helpers—an attacker can bypass React completely with `curl` or DevTools, so every Server Action and Route Handler MUST verify both session identity and role/ownership on the server.",
                "memoryTrick": "**AuthN = Who (`401`); AuthZ = Allowed (`403`).** Never trust hidden UI buttons—always re-check `session.user.role` on the server!",
                "relatedQuestions": [
                  "Q: What is IDOR (Insecure Direct Object Reference), and how does server-side authorization stop it? — IDOR happens when User A edits `/api/orders/99` belonging to User B; checking `order.userId === session.user.id` on the server blocks it.",
                  "Q: Is checking a session cookie inside `proxy.ts` enough for authorization? — No; `proxy.ts` is an optimistic redirect layer—real role and ownership checks must run right next to your data/mutations."
                ]
              }
            },
            {
              "id": "njs-sp-4b",
              "label": "Q.4 (b)",
              "marks": 3,
              "question": "What is code splitting? Explain how dynamic imports using next/dynamic reduce the bundle size, with an example.",
              "answer": "**Code Splitting** breaks a large JavaScript bundle into smaller chunks so the browser downloads only the code needed for the current view.\n\n**Dynamic Imports with `next/dynamic`:**\nHeavy components (charts, rich-text editors, maps) are loaded lazily **only when rendered**, shrinking the initial page bundle and speeding up First Load.\n\n```tsx\nimport dynamic from \"next/dynamic\";\n\nconst HeavyChart = dynamic(() => import(\"@/components/HeavyChart\"), {\n  loading: () => <p>Loading chart...</p>,\n});\n\nexport default function Analytics() {\n  return <HeavyChart />;\n}\n```",
              "studyGuide": {
                "concept": "Shipping one monolithic JS bundle forces every visitor to download code for features they may never open (like an admin chart or PDF viewer). Code splitting breaks JS into on-demand chunks: Next.js splits every route automatically, and `next/dynamic` lets you lazy-load heavy Client Components only at the exact moment they appear on screen.",
                "memoryTrick": "**Per-route splitting = Automatic; Per-component splitting = `dynamic(() => import('./Heavy'), { loading })`.**",
                "relatedQuestions": [
                  "Q: What restriction applies to `{ ssr: false }` in `next/dynamic` in Next.js 15/16? — `{ ssr: false }` is only allowed inside `'use client'` Client Components, never directly inside Server Components.",
                  "Q: How do Server Components complement code splitting? — Server Component dependencies stay 100% on the server and contribute 0 KB to the browser bundle in the first place."
                ]
              }
            },
            {
              "id": "njs-sp-4c",
              "label": "Q.4 (c)",
              "marks": 6,
              "question": "What are Server Actions? Explain with examples how Server Actions are used to create, update and delete data, how they return success and error results, and the difference between expected errors and unexpected errors.",
              "answer": "### Server Actions for CRUD & Error Handling\n\n**Server Actions** (`\"use server\"`) are server-only `async` functions called directly from forms or Client Components to validate, authorize, and mutate database records securely.\n\n### 1. Create, Update, and Delete Examples\n```ts\n// app/actions/todoActions.ts\n\"use server\";\nimport { revalidatePath } from \"next/cache\";\n\ntype ActionState = { success?: boolean; error?: string; message?: string };\n\nexport async function createTodo(_prev: ActionState, formData: FormData): Promise<ActionState> {\n  // Always verify session/auth on server before mutating\n  const title = String(formData.get(\"title\") ?? \"\").trim();\n  if (!title) return { success: false, error: \"Title is required\" }; // Expected error\n  await db.todos.create({ title });\n  revalidatePath(\"/todos\");\n  return { success: true, message: \"Todo created!\" };\n}\n\nexport async function updateTodo(id: string, title: string) {\n  await db.todos.update(id, { title });\n  revalidatePath(\"/todos\");\n  return { success: true };\n}\n\nexport async function deleteTodo(id: string) {\n  await db.todos.delete(id);\n  revalidatePath(\"/todos\");\n  return { success: true };\n}\n```\n\n### 2. Returning Success & Error Results (`useActionState`)\nClient Components wire `useActionState(createTodo, {})` to read returned `{ success, error, message }` plus `isPending` cleanly without crashing the page.\n\n### 3. Expected Errors vs. Unexpected Errors\n- **Expected Errors:** Validation or business failures (empty field, duplicate email). **Return** a plain result object (`{ error: \"...\" }`) so the form shows it inline.\n- **Unexpected Errors:** Crashes like a downed database or bug. Let them **throw** so the nearest `error.tsx` boundary renders a safe recovery UI.",
              "studyGuide": {
                "concept": "Every CRUD Server Action follows the same safe blueprint: verify auth/role, validate input, return plain `{ error }` objects for expected user mistakes, let unexpected crashes bubble to `error.tsx`, and call `revalidatePath()` (or `updateTag()`) so the UI refreshes immediately with fresh server data.",
                "memoryTrick": "**Expected failure -> `return { error }` (`useActionState`); Unexpected crash -> `throw` (`error.tsx`); After DB write -> `revalidatePath()`.**",
                "relatedQuestions": [
                  "Q: How can you pass the `id` argument into a `<form action={...}>` Server Action for update/delete? — Bind it using `deleteTodo.bind(null, todo.id)` or submit it via a hidden `<input type='hidden' name='id' value={todo.id} />`.",
                  "Q: Why must every CRUD Server Action check authentication even if the form is inside a protected page? — Because Server Actions compile into public `POST` endpoints that can be called directly outside your UI."
                ]
              }
            },
            {
              "id": "njs-sp-4c-or",
              "label": "Q.4 (c) [OR]",
              "marks": 6,
              "isOrOption": true,
              "question": "Explain the recommended backend folder structure of a Next.js application with a suitable diagram. Also explain, with examples, how a Route Handler reads route parameters, query parameters and the request body.",
              "answer": "### Recommended Backend Structure in Next.js\n\n```text\nsrc/\n├── app/api/\n│   └── products/\n│       ├── route.ts            # Thin HTTP layer (GET all, POST create)\n│       └── [id]/route.ts       # Thin HTTP layer (GET one, PATCH, DELETE)\n├── lib/\n│   ├── db.ts                   # Database connection\n│   ├── validations/product.ts  # Zod schemas\n│   └── services/productService.ts # Business logic & DB queries\n```\nKeeping `route.ts` thin (parsing request, calling `service`, returning `NextResponse.json`) keeps backend logic clean and reusable across both Route Handlers and Server Actions.\n\n### Reading Route Params, Query Params & Body in `route.ts`\n\n```ts\n// app/api/products/[id]/route.ts\nimport { NextRequest, NextResponse } from \"next/server\";\n\nexport async function PATCH(\n  req: NextRequest,\n  { params }: { params: Promise<{ id: string }> }\n) {\n  // 1. Route Parameter: /api/products/42\n  const { id } = await params;\n\n  // 2. Query Parameter: /api/products/42?notify=true\n  const notify = req.nextUrl.searchParams.get(\"notify\");\n\n  // 3. Request Body (JSON)\n  const body = await req.json();\n\n  return NextResponse.json({ id, notify, updated: body }, { status: 200 });\n}\n```",
              "studyGuide": {
                "concept": "Stuffing database queries, Mongoose models, Zod schemas, and HTTP parsing directly inside `route.ts` creates messy, un-reusable code. Treating `route.ts` as a **thin HTTP adapter**—reading `await params`, `req.nextUrl.searchParams`, and `await req.json()`, then delegating business logic to `src/lib/services/`—lets both Route Handlers and Server Actions reuse the exact same tested backend logic.",
                "memoryTrick": "**Thin `route.ts` -> Fat `lib/services/`**. Read 3 HTTP inputs: **Path (`await params`)**, **Query (`req.nextUrl.searchParams.get`)**, **Body (`await req.json()`)**.",
                "relatedQuestions": [
                  "Q: Why should `src/lib/db.ts` cache the Mongoose connection on `globalThis` in Next.js? — During `next dev` Hot Module Replacement (and serverless reuse), caching the connection prevents opening dozens of redundant MongoDB connections.",
                  "Q: What error happens if `req.json()` is called on an empty or malformed body without `try/catch`? — It throws a `SyntaxError`, which you should catch and return `NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })`."
                ]
              }
            }
          ]
        },
        {
          "title": "Q.5 — [12]",
          "questions": [
            {
              "id": "njs-sp-5a",
              "label": "Q.5 (a)",
              "marks": 3,
              "question": "What are sitemap.ts and robots.ts in Next.js? Explain the purpose of each in SEO, with an example of each.",
              "answer": "- **`app/sitemap.ts`:** Generates `/sitemap.xml`, listing all public URLs so search engines (Google) can discover and index pages quickly.\n  ```ts\n  import type { MetadataRoute } from \"next\";\n  export default function sitemap(): MetadataRoute.Sitemap {\n    return [{ url: \"https://example.com/\", lastModified: new Date() }];\n  }\n  ```\n- **`app/robots.ts`:** Generates `/robots.txt`, telling search crawlers which routes are allowed (`allow`) and which private routes to skip (`disallow`).\n  ```ts\n  import type { MetadataRoute } from \"next\";\n  export default function robots(): MetadataRoute.Robots {\n    return { rules: { userAgent: \"*\", allow: \"/\", disallow: \"/admin/\" } };\n  }\n  ```",
              "studyGuide": {
                "concept": "Search engine optimization needs crawlers to both **find** your public pages quickly and **stay out** of private routes. `app/sitemap.ts` auto-generates `/sitemap.xml` (a live directory of all indexable URLs), while `app/robots.ts` auto-generates `/robots.txt` (crawler allow/disallow rules)—both strongly typed via `MetadataRoute`.",
                "memoryTrick": "**`sitemap.ts` -> `/sitemap.xml` (Map of URLs to index); `robots.ts` -> `/robots.txt` (Rules for bots to follow).**",
                "relatedQuestions": [
                  "Q: Can `app/sitemap.ts` query your database to include dynamic `/products/[id]` URLs? — Yes; export `async function sitemap(): Promise<MetadataRoute.Sitemap>` to return dynamic entries.",
                  "Q: Why is `disallow: '/admin/'` in `robots.ts` NOT a security measure? — Malicious bots ignore `robots.txt` completely; always enforce real authentication/authorization on the server."
                ]
              }
            },
            {
              "id": "njs-sp-5b",
              "label": "Q.5 (b)",
              "marks": 3,
              "question": "What is proxy.ts in Next.js 16? Explain how it can redirect users who are not logged in to the login page, with an example. Why should a proxy be kept lightweight?",
              "answer": "**`proxy.ts`** (Next.js 16, replacing `middleware.ts`) sits at root/`src/` and intercepts requests on the Node.js runtime **before** routing for redirects, rewrites, or header checks.\n\n```ts\nimport { NextResponse } from \"next/server\";\nimport type { NextRequest } from \"next/server\";\n\nexport function proxy(req: NextRequest) {\n  if (!req.cookies.get(\"session\")?.value) {\n    return NextResponse.redirect(new URL(\"/login\", req.url));\n  }\n  return NextResponse.next();\n}\n\nexport const config = { matcher: [\"/dashboard/:path*\"] };\n```\n\n**Why Keep `proxy.ts` Lightweight:**\n- It runs on **every matching request** before rendering—heavy DB/API calls add latency to every page load.\n- Use it for quick cookie redirects; enforce full auth/role checks on the server.",
              "studyGuide": {
                "concept": "`proxy.ts` acts as Next.js 16's request gatekeeper before routing begins, letting you quickly bounce unlogged visitors away from `/dashboard/*` to `/login` using `NextResponse.redirect`. Keeping it lightweight (scoped via `matcher`, no slow DB calls) preserves snappy navigation while server-side Data Access checks enforce real security.",
                "memoryTrick": "Next.js 16: **`proxy.ts` exports `proxy(req)`** + **`matcher`** + **`NextResponse.redirect(new URL('/login', request.url))`** -> fast gatekeeper, never heavy DB work!",
                "relatedQuestions": [
                  "Q: What is the difference between `NextResponse.redirect()` and `NextResponse.rewrite()` in `proxy.ts`? — `redirect()` changes the URL in the browser address bar (HTTP 307), while `rewrite()` renders another internal path without changing the visible URL.",
                  "Q: Why is `proxy.ts` placed next to `app/` instead of inside `app/dashboard/`? — Next.js only recognizes a single `proxy.ts` file at the project root (or `src/proxy.ts`), controlled per-path via `config.matcher`."
                ]
              }
            },
            {
              "id": "njs-sp-5c",
              "label": "Q.5 (c)",
              "marks": 6,
              "question": "How can different sections of a website, such as the public pages, the user dashboard and the admin panel, use different layouts in Next.js? Explain with a suitable folder structure and examples.",
              "answer": "### Different Layouts for Different Sections Using Route Groups\n\nUsing **Route Groups `(group)`** lets each website section define its own isolated `layout.tsx` **without altering URLs**—so the public navbar/footer in `(public)/layout.tsx` never leak into `/dashboard` or `/admin`:\n\n```text\napp/\n├── layout.tsx                  # Minimal Root Layout (<html>, <body>, global CSS)\n├── (public)/\n│   ├── layout.tsx              # Public Navbar + Footer\n│   ├── page.tsx                --> /\n│   └── about/page.tsx          --> /about\n├── (dashboard)/\n│   ├── layout.tsx              # User Sidebar + Header\n│   └── dashboard/page.tsx      --> /dashboard\n└── (admin)/\n    ├── layout.tsx              # Admin Dark Topbar + Admin Sidebar\n    └── admin/users/page.tsx    --> /admin/users\n```\n\n### Example Code\n**1. Minimal Root Layout (`app/layout.tsx`):**\n```tsx\nexport default function RootLayout({ children }: { children: React.ReactNode }) {\n  return (\n    <html lang=\"en\">\n      <body>{children}</body>\n    </html>\n  );\n}\n```\n\n**2. Public Layout (`app/(public)/layout.tsx`):**\n```tsx\nexport default function PublicLayout({ children }: { children: React.ReactNode }) {\n  return (\n    <>\n      <nav>Public Store Navbar</nav>\n      <main>{children}</main>\n      <footer>Public Footer</footer>\n    </>\n  );\n}\n```\n\n**3. Admin Layout (`app/(admin)/layout.tsx`):**\n```tsx\nexport default function AdminLayout({ children }: { children: React.ReactNode }) {\n  return (\n    <div className=\"flex\">\n      <aside>Admin Sidebar (Users, Orders)</aside>\n      <main className=\"flex-1\">{children}</main>\n    </div>\n  );\n}\n```",
              "studyGuide": {
                "concept": "If you put the public Navbar and Footer inside root `app/layout.tsx`, they appear on *every* page—even `/admin` and `/login`, where you don't want them! The clean App Router pattern keeps root `app/layout.tsx` ultra-minimal (just `<html>`, `<body>`, fonts, global CSS) and isolates each visual shell inside its own Route Group (`(public)`, `(dashboard)`, `(admin)`) so layouts never bleed across sections.",
                "memoryTrick": "**Minimal Root `app/layout.tsx` (`<html>`/`<body>` only) + Route Groups `(public)`, `(dashboard)`, `(admin)` = Zero layout leakage, clean URLs.**",
                "relatedQuestions": [
                  "Q: What happens if you omit `app/layout.tsx` and put `<html>` and `<body>` inside each Route Group's `layout.tsx` instead? — That creates multiple Root Layouts; navigating between two different root layouts triggers a full browser reload rather than a soft SPA transition.",
                  "Q: Why is `dashboard/page.tsx` placed inside `(dashboard)/dashboard/` rather than directly at `(dashboard)/page.tsx`? — Because `(dashboard)` is stripped from the URL; `(dashboard)/page.tsx` would collide with `(public)/page.tsx` at `/`!"
                ]
              }
            },
            {
              "id": "njs-sp-5c-or",
              "label": "Q.5 (c) [OR]",
              "marks": 6,
              "isOrOption": true,
              "question": "Compare the Pages Router and the App Router with a folder structure of each. Explain the special files used in each router, and when each router should be used.",
              "answer": "### App Router vs. Pages Router Folder Structures\n\n```text\nAPP ROUTER (Modern — Next.js 13–16)       PAGES ROUTER (Legacy)\napp/                                      pages/\n├── layout.tsx    (Root layout)           ├── _app.tsx       (Global wrapper)\n├── page.tsx      (/)                     ├── _document.tsx  (Custom <html>/<body>)\n├── loading.tsx   (Loading UI)            ├── 404.tsx        (404 page)\n├── error.tsx     (Error UI)              ├── index.tsx      (/)\n├── not-found.tsx (404 page)              ├── about.tsx      (/about)\n├── about/page.tsx (/about)               ├── blog/[id].tsx  (/blog/1)\n├── blog/[id]/page.tsx                    └── api/\n└── api/posts/route.ts                        └── posts.ts   (/api/posts)\n```\n\n### Special Files Comparison\n\n| Purpose | App Router (`app/`) | Pages Router (`pages/`) |\n|---|---|---|\n| **Route UI** | `page.tsx` inside a folder | Any `.tsx` file (`about.tsx`) |\n| **Shared Wrapper** | `layout.tsx` (supports nested layouts) | `_app.tsx` (single global wrapper only) |\n| **HTML Shell** | Inside root `layout.tsx` | `_document.tsx` |\n| **404 Page** | `not-found.tsx` | `404.tsx` |\n| **Loading & Error** | `loading.tsx`, `error.tsx` | Handled manually in components |\n| **Backend API** | `route.ts` (`GET`, `POST` exports) | `pages/api/*.ts` (`req, res` handler) |\n\n### Key Differences & When to Use Each\n- **App Router (Recommended for all new projects):** Uses **React Server Components** by default, supports nested layouts, streaming with `<Suspense>`, Server Actions, and fine-grained caching.\n- **Pages Router:** Older `getServerSideProps` / `getStaticProps` model where all page components run on the client. Use only when maintaining an existing legacy project.",
              "studyGuide": {
                "concept": "The Pages Router mapped every `.tsx` file directly to a client-hydrated page and forced global setup into `_app.tsx` and `_document.tsx`. The App Router uses folder-based routing (`page.tsx`) built on React Server Components, allowing nested layouts, built-in `loading.tsx`/`error.tsx` boundaries, streaming `<Suspense>`, and Server Actions out of the box.",
                "memoryTrick": "**App Router upgrades:** `_app` + `_document` -> `layout.tsx` | `404.tsx` -> `not-found.tsx` | `pages/api` -> `route.ts` | `getServerSideProps` -> `async` Server Component.",
                "relatedQuestions": [
                  "Q: Why couldn't the Pages Router support nested persistent layouts cleanly out of the box? — Because `_app.tsx` was a single global wrapper for the entire app, requiring manual `getLayout` workarounds per page.",
                  "Q: Which navigation import must you use in the App Router vs the Pages Router? — `next/navigation` in App Router vs `next/router` in Pages Router."
                ]
              }
            }
          ]
        }
      ]
    }
  ],
  "syllabusMarkdown": "# Next.js — Syllabus Overview\n\nA quick overview of all 20 topics in the Next.js course: what each topic covers.\n\n**Framework version:** Next.js 16 (App Router), React 19, TypeScript\n\n---\n\n## Part 1 — Foundations\n\n### 01. Introduction to Next.js\n- What Next.js is; library vs framework\n- React vs Next.js; problems with a traditional React SPA\n- Key features: file-based routing, rendering strategies, Server/Client Components, API routes, built-in optimizations, SEO, loading/error UI, TypeScript support\n- When to use Next.js\n\n### 02. Project Setup & Structure\n- Pages Router vs App Router — comparison and when to use each\n- Creating a project with `create-next-app`\n- App Router structure: `page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`\n- Pages Router structure: `pages/api`, `_app.tsx`, `_document.tsx`, `404.tsx`\n- `src/`, `components/`, `lib/`, `hooks/`, `public/`\n- Configuration files: `next.config.ts`, `package.json`\n\n### 03. Routing and Navigation\n- File-based routing: static, nested and dynamic routes\n- Catch-all `[...slug]` and optional catch-all `[[...slug]]` routes\n- Route groups `(group)`\n- Navigation with `<Link>` and programmatic navigation (`useRouter`, `redirect`)\n\n### 04. Layouts\n- Root layout and shared UI\n- Nested layouts and layout hierarchy\n- Layout persistence (state kept between navigations)\n- Different layouts for different sections; best practices\n\n---\n\n## Part 2 — Rendering & Data\n\n### 05. Server & Client Components\n- Server Components (default) and Client Components\n- The `\"use client\"` and `\"use server\"` directives\n- Using Server and Client Components together\n- Passing data and `children` to Client Components\n- Server vs Client Components comparison; best practices\n\n### 06. Data Fetching & UI States\n- Server-side vs client-side data fetching\n- Loading states: `loading.tsx` and `<Suspense>`\n- Error handling: `error.tsx`, error boundaries, `reset()`\n- Not found: `not-found.tsx` and `notFound()`\n- Parallel fetching; keeping secrets on the server\n\n### 07. Rendering\n- Static rendering vs dynamic rendering\n- CSR, SSR, SSG and ISR — how each works in the App Router\n- `generateStaticParams` for dynamic routes\n- Choosing a rendering strategy\n- Rendering, SEO and performance\n\n### 08. Caching & Revalidation\n- Caching layers: Data Cache, Full Route Cache, Client Router Cache, Request Memoization\n- Fetch cache options\n- Time-based revalidation with `revalidate`\n- On-demand revalidation with `revalidatePath()` and `revalidateTag()`\n- Common caching mistakes; best practices\n\n---\n\n## Part 3 — Forms & Backend\n\n### 09. Forms & Validation\n- HTML forms and form handling\n- Client-side vs server-side validation; HTML validation attributes\n- Form errors and submission states\n- Schema validation with Zod\n- React Hook Form, and React Hook Form with Zod\n- Form accessibility\n\n### 10. Server Actions\n- What Server Actions are; the `\"use server\"` directive\n- Using a Server Action with a form; server-side mutations\n- Validation, authentication and authorization inside actions\n- Returning errors and results; `useActionState`\n- Revalidating and redirecting after a mutation\n- Server Actions vs Route Handlers\n\n### 11. Backend & API Route Handlers\n- Backend APIs in Next.js\n- Route Handlers (`route.ts`) in the App Router; API routes in the Pages Router\n- Server Actions vs Route Handlers — when to use which\n- Recommended backend structure\n\n### 12. Database: MongoDB & Mongoose\n- Installing Mongoose and configuring MongoDB\n- A reusable, cached database connection\n- Mongoose schemas and models\n- Using Mongoose in Route Handlers and Server Actions\n\n---\n\n## Part 4 — Auth & State\n\n### 13. Authentication & Authorization\n- Authentication approaches; cookies and secure cookie options\n- Auth.js (NextAuth)\n- Storing user data in MongoDB\n- Protecting pages and server-side operations\n- Authorization (roles) and where it must be enforced\n- Common security practices\n\n### 14. State Management\n- Local state vs server state vs global client state\n- TanStack Query — basic introduction\n- Zustand; Zustand vs Redux Toolkit\n- Common mistakes\n\n---\n\n## Part 5 — Advanced & Production\n\n### 15. Advanced Routing *(MCQs only in theory exam)*\n- Parallel routes (`@slot`, `default.tsx`)\n- Intercepting routes and modal routing\n- Real-world use cases; common mistakes\n\n### 16. Images, Fonts & Performance\n- Why performance matters\n- `next/image` and `next/font`\n- Code splitting, bundle size and dynamic imports\n- Avoiding unnecessary Client Components; performance checklist\n\n### 17. SEO & Metadata\n- Public vs private pages\n- Metadata API: `metadata` object and `generateMetadata()`\n- Open Graph and Twitter metadata; canonical URLs\n- `sitemap.ts` and `robots.ts`\n- Semantic HTML and structured data (JSON-LD)\n- Common SEO mistakes; SEO checklist\n\n### 18. Proxy & Request Interception\n- What `proxy.ts` is (formerly `middleware.ts`) and why to use it\n- Proxy vs Route Handler; redirect vs rewrite\n- Authentication-related redirects\n- The `matcher` config; keeping proxy lightweight\n\n### 19. Logging & Monitoring *(not in theory exam)*\n- Logging; error handling vs error monitoring\n- Production error monitoring and instrumentation\n- Request tracking and correlation IDs\n- Performance monitoring and Core Web Vitals\n- Health checks and availability monitoring\n\n### 20. Full-Stack Application Architecture *(not in theory exam)*\n- Project structure, naming conventions and code organization\n- Service layer, data-access layer and repository pattern\n- Validation and error handling across layers\n- Feature-based organization; shared code\n- Environment variables and server-only configuration\n- Common architectural mistakes\n\n---"
};
