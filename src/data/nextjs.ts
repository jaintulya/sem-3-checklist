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
      "explanation": "Next.js is a full-stack React framework built on top of the React UI library."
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
      "explanation": "A traditional React SPA sends an almost empty HTML shell, so crawlers wait for JS execution before seeing content."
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
      "explanation": "Next.js provides routing, rendering, and APIs, but does not bundle a database—you connect Postgres/MongoDB separately."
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
      "explanation": "npx create-next-app@latest scaffolds a fresh Next.js project with App Router and TypeScript."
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
      "explanation": "npm run dev runs the local Next.js development server with Fast Refresh."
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
      "explanation": "Next.js dev server runs on http://localhost:3000 by default."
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
      "explanation": "npm run build compiles and optimizes the app for production."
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
      "explanation": "The public/ folder holds static assets served directly without bundling."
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
      "explanation": "Files inside public/ map directly to the root path /, so public/logo.png is served at /logo.png."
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
      "explanation": "next.config.ts configures Next.js build, image domains, redirects, and compiler options."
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
      "explanation": ".env.local stores local environment variables and secrets (ignored by Git by default)."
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
      "explanation": "Variables without NEXT_PUBLIC_ (like DATABASE_URL) stay private on the server and are never exposed to the browser."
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
      "explanation": "Square brackets [id] inside products/ create a dynamic segment matching /products/101."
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
      "explanation": "A folder only becomes a publicly reachable URL route when it contains a page.tsx (or page.js) file."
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
      "explanation": "In the App Router, folder paths under app/ map directly to URLs: app/about/page.tsx → /about."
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
      "explanation": "[...slug] catches one or more URL segments into an array."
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
      "explanation": "Double brackets [[...slug]] make the catch-all segment optional (matches zero or more segments)."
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
      "explanation": "Optional catch-all [[...slug]] matches the base /docs path as well, whereas [...slug] requires at least 1 segment."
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
      "explanation": "For /shop/a/b/c, [...slug] captures all three segments as the array ['a', 'b', 'c']."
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
      "explanation": "app/docs/[...slug]/page.tsx catches multi-segment paths under /docs/ like /docs/react/hooks."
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
      "explanation": "Folder names wrapped in parentheses like (marketing) define route groups."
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
      "explanation": "Route groups organize files and share layouts without adding the folder name to the URL."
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
      "explanation": "The (shop) group name is omitted from the URL, so app/(shop)/cart/page.tsx serves at /cart."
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
      "explanation": "<Link> performs fast client-side navigation and prefetches routes without reloading the page."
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
      "explanation": "Next.js's Link component is imported from 'next/link'."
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
      "explanation": "router.replace() navigates to a new URL while replacing the current browser history entry."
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
      "explanation": "usePathname() (from next/navigation) returns the active URL pathname in Client Components."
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
      "explanation": "app/layout.tsx is the required Root Layout that wraps the whole app with <html> and <body>."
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
      "explanation": "Every layout receives the children prop representing the active page or nested child layout."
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
      "explanation": "Layouts persist across sibling/child navigations, preserving DOM and React state without re-mounting."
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
      "explanation": "template.tsx wraps child routes like layout.tsx, but creates a fresh instance and re-mounts on every navigation."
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
      "explanation": "Placing layout.tsx inside app/dashboard/ scopes that nested layout to /dashboard routes only."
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
      "explanation": "All components inside app/ are Server Components by default unless marked with 'use client'."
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
      "explanation": "Adding 'use client' at the top of a file marks it as a Client Component."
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
      "explanation": "React state/effect hooks (useState, useEffect) only run in the browser inside Client Components."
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
      "explanation": "Server Components can be async functions that await database or API calls directly on the server."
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
      "explanation": "Server Components run on the server and don't ship their JS code to the browser, reducing bundle size."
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
      "explanation": "Server Components never run in the browser, so DB queries and private API keys stay safe."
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
      "explanation": "Any component imported into a 'use client' file becomes part of the client JS bundle automatically."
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
      "explanation": "Props passed across the server-to-client boundary must be serializable (plain objects, strings, numbers, arrays)."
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
      "explanation": "A Client Component can wrap a Server Component passed from a parent Server Component via the children prop."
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
      "explanation": "Keep data fetching on the server and push 'use client' down to just the small interactive leaf button."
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
      "explanation": "loading.tsx shows an automatic fallback UI while the route's Server Component is loading."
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
      "explanation": "Calling notFound() aborts rendering and renders the nearest not-found.tsx 404 UI."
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
      "explanation": "Using notFound() renders a clean 404 UI with proper 404 HTTP status when a record doesn't exist."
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
      "explanation": "React Error Boundaries require client-side state/handlers, so error.tsx must have 'use client'."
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
      "explanation": "Next.js passes { error, reset } props to error.tsx so you can show the error and retry."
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
      "explanation": "Calling reset() attempts to re-render the failed route segment to recover from transient errors."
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
      "explanation": "error.tsx catches errors in its own segment (dashboard) and all nested child segments below it."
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
      "explanation": "global-error.tsx at app/ root catches errors thrown inside the Root Layout itself."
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
      "explanation": "Next.js automatically wraps page.tsx inside a React <Suspense fallback={<Loading />}> boundary."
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
      "explanation": "The fallback prop specifies the temporary skeleton or spinner shown while Suspense awaits children."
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
      "explanation": "Wrapping only the slow component in <Suspense> streams the rest of the page immediately while showing fallback for reviews."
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
      "explanation": "Server Components can simply be declared async and call await fetch() directly inside the component body."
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
      "explanation": "Promise.all([req1, req2, req3]) fires all independent fetches concurrently instead of one after another."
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
      "explanation": "generateStaticParams() returns an array of param objects so Next.js pre-renders dynamic routes at build time."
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
      "explanation": "CSR (Client-Side Rendering) renders UI in the browser using JavaScript after initial load."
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
      "explanation": "ISR (Incremental Static Regeneration) serves cached static HTML and updates it in the background after a timeout."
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
      "explanation": "SSR renders fresh HTML on the server for each incoming request."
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
      "explanation": "SSG pre-builds the HTML once during 'npm run build'."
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
      "explanation": "Static content that rarely changes loads fastest from CDN via SSG."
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
      "explanation": "Per-user private dashboards need fresh data per request, making SSR ideal."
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
      "explanation": "ISR gives CDN speed while refreshing changing prices every few minutes in the background."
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
      "explanation": "ISR follows stale-while-revalidate: the visitor gets the cached page fast while a fresh version builds in background."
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
      "explanation": "Reading request-specific cookies(), headers(), or searchParams switches a route to dynamic rendering."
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
      "explanation": "export const dynamic = 'force-dynamic' forces Next.js to render the route fresh on every request."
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
      "explanation": "export const revalidate = 60 sets a 60-second ISR revalidation interval for the route."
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
      "explanation": "revalidatePath('/path') purges cached data for a specific route on demand."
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
      "explanation": "Request Memoization deduplicates identical GET fetch() calls made within the same server render pass."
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
      "explanation": "revalidateTag('tag', 'max') invalidates fetch responses tagged with that label across any route (Next.js 16 takes a second cache profile argument, or use updateTag() in Server Actions)."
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
      "explanation": "router.refresh() tells the client to re-fetch Server Component data for the current route without losing client state."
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
      "explanation": "Tags are attached to fetch via the options object: next: { tags: ['products'] }."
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
      "explanation": "cache: 'no-store' bypasses the Data Cache so every request fetches fresh data."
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
      "explanation": "3600 seconds equals 1 hour, so next: { revalidate: 3600 } refreshes that fetch hourly."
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
      "explanation": "next: { revalidate: 60 } caches the fetch response and marks it for background revalidation after 60 seconds."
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
      "explanation": "The Data Cache persists fetch() responses on the server across multiple requests and users."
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
      "explanation": "Full Route Cache stores the pre-rendered HTML and React Server Component payload on the server."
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
      "explanation": "Client Router Cache stores visited/prefetched route segments in browser memory during the session."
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
      "explanation": "Data Cache holds fetched API/DB payloads; Full Route Cache holds the rendered route HTML/RSC output."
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
      "explanation": "safeParse() returns { success: true, data } or { success: false, error } without throwing exceptions."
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
      "explanation": "Zod is a TypeScript-first schema validation library widely paired with Next.js forms and Server Actions."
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
      "explanation": "parse() throws a ZodError immediately if validation fails (unlike safeParse)."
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
      "explanation": "Check result.success (boolean) to know if safeParse() passed validation."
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
      "explanation": "The HTML required attribute prevents submitting an empty input in the browser."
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
      "explanation": "FormData exposes fields via formData.get('fieldName')."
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
      "explanation": "Adding 'use server' marks an async function as a Server Action callable from client UI."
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
      "explanation": "React's useActionState connects a form's Server Action to its returned state (errors/success) and pending flag."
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
      "explanation": "Pass the Server Action function directly to the form's action prop: <form action={createTodo}>."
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
      "explanation": "When wired directly to <form action={fn}>, Next.js passes the submitted FormData object to the action."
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
      "explanation": "useActionState is a React 19 hook imported directly from 'react'."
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
      "explanation": "useFormStatus (from 'react-dom') reads the pending state of its parent <form> inside a child submit button."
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
      "explanation": "Server Actions always execute via HTTP POST requests under the hood."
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
      "explanation": "File-level 'use server' makes every exported async function in that file a Server Action."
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
      "explanation": "fn.bind(null, extraArg) pre-binds extra arguments like an item id to a Server Action."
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
      "explanation": "Every Server Action acts like a public HTTP POST endpoint, so inputs and auth must always be verified inside it."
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
      "explanation": "App Router HTTP endpoints live in route.ts files inside app/api/ (or any route folder without page.tsx)."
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
      "explanation": "NextResponse.json(data, { status }) returns a properly formatted JSON HTTP response."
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
      "explanation": "HTTP 201 Created indicates a POST request successfully created a new resource."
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
      "explanation": "Pass { status: 201 } as the second argument to NextResponse.json()."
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
      "explanation": "Exporting an async function named GET handles HTTP GET requests to that route."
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
      "explanation": "await request.json() parses the incoming JSON request body."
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
      "explanation": "NextRequest provides request.nextUrl.searchParams.get('q') to read URL query strings."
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
      "explanation": "In Next.js 16, route params are passed as a Promise in the second context argument: const { id } = await params."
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
      "explanation": "Folders under app/ map to URL paths: app/api/products/route.ts → /api/products."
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
      "explanation": "A folder cannot contain both page.tsx and route.ts because both would claim the exact same URL."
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
      "explanation": "Route Handlers expose standard HTTP/REST endpoints that mobile apps, external services, and web clients can all call."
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
      "explanation": "HTTP 400 Bad Request signals invalid input or malformed client data."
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
      "explanation": "HTTP 401 Unauthorized means the client is not authenticated (missing/invalid login session)."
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
      "explanation": "PATCH applies partial updates to an existing resource (whereas PUT replaces the whole resource)."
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
      "explanation": "httpOnly blocks client-side JavaScript (document.cookie) from reading the cookie, protecting against XSS."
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
      "explanation": "secure ensures the browser sends the cookie only over encrypted HTTPS connections."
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
      "explanation": "Checking whether a user's role permits deleting a resource is Authorization (access control)."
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
      "explanation": "Authentication verifies who the user is (e.g., email/password or OAuth login)."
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
      "explanation": "Authorization checks what permissions/roles the authenticated user has."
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
      "explanation": "sameSite ('lax' or 'strict') restricts cross-site cookie sending to defend against CSRF attacks."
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
      "explanation": "cookies() from 'next/headers' is async in Next.js 15/16 and must be awaited."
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
      "explanation": "Never store plain-text passwords; always hash them with a slow salted algorithm like bcrypt."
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
      "explanation": "Zustand is a lightweight, hook-based global state library popular with Next.js."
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
      "explanation": "Zustand's persist middleware automatically syncs store state to localStorage/sessionStorage."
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
      "explanation": "create() from 'zustand' defines a custom state hook store."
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
      "explanation": "The set() function passed into create((set) => ...) updates store state immutably."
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
      "explanation": "The get() function reads the current store state inside actions."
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
      "explanation": "Unlike Redux or React Context, Zustand stores work directly via hooks with no Provider wrapper."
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
      "explanation": "Local state lives inside a single component (e.g., input text or modal toggle via useState)."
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
      "explanation": "Global state is shared across multiple unrelated components (e.g., cart items or theme)."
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
      "explanation": "Parallel route slots are named with an @ prefix, such as @analytics or @modal."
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
      "explanation": "Soft navigation preserves a parallel slot's active page, whereas default.tsx serves as the fallback during a full-page reload when the active slot state cannot be recovered."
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
      "explanation": "Parallel routes render multiple independent pages simultaneously within the same layout."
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
      "explanation": "A folder named @team is automatically injected into layout.tsx as a prop named team."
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
      "explanation": "Slot folders (@analytics) do not appear in the URL path—they only structure layout slots."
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
      "explanation": "(.) intercepts a route at the same directory level (e.g., opening a modal on link click)."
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
      "explanation": "<Image> from 'next/image' optimizes, resizes, and lazy-loads images automatically."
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
      "explanation": "dynamic(() => import(...)) from 'next/dynamic' splits heavy components into separate chunks loaded on demand."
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
      "explanation": "Specifying width and height lets the browser reserve space before the image downloads, preventing CLS."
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
      "explanation": "next/image lazy-loads images by default so off-screen images only download near the viewport."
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
      "explanation": "External image hostnames must be whitelisted under images.remotePatterns in next.config.ts."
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
      "explanation": "next/font/google downloads fonts during build and self-hosts them from your own server."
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
      "explanation": "Self-hosting fonts removes external Google requests and prevents layout shift (FOUT/CLS)."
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
      "explanation": "generateMetadata() dynamically generates page titles and descriptions from route params or fetched data."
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
      "explanation": "app/robots.ts generates /robots.txt specifying allow/disallow rules for search engine crawlers."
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
      "explanation": "app/sitemap.ts generates /sitemap.xml listing indexable URLs for search engines."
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
      "explanation": "Static metadata is declared by exporting a metadata object from layout.tsx or page.tsx."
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
      "explanation": "Open Graph (og:*) tags customize the title, description, and preview card image on social shares."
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
      "explanation": "title.template ('%s | My Shop') automatically appends the brand suffix to child page titles."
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
      "explanation": "Next.js 16 uses proxy.ts (replacing middleware.ts) to intercept incoming requests before routing."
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
      "explanation": "export const config = { matcher: [...] } restricts proxy.ts to matching URL paths only."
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
      "explanation": "proxy.ts exports a function named proxy(request: NextRequest)."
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
      "explanation": "Place proxy.ts in the project root (or src/ if using src/app) alongside the app/ directory."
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
      "explanation": "NextResponse.next() allows the request to proceed normally to its target route."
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
      "explanation": "NextResponse.redirect(new URL('/login', request.url)) redirects unauthenticated requests to /login."
    }
  ],
  "threeMarks": [
    {
      "id": "njs-3m-1",
      "number": 1,
      "marks": 3,
      "topic": "01. Introduction to Next.js",
      "question": "What is Next.js? Explain any four of its key features, giving a suitable example of each.",
      "answer": "**Next.js** is a full-stack React framework for building fast, SEO-friendly web applications using the **App Router** (`Next.js 16`).\n\n**Four Key Features:**\n1. **File-Based Routing:** Every `page.tsx` inside `app/` automatically becomes a URL route (e.g., `app/about/page.tsx` → `/about`).\n2. **Server & Client Components:** Components run on the server by default (smaller JS bundle, direct DB access), with `\"use client\"` for interactive UI.\n3. **Flexible Rendering & Caching:** Supports Static (SSG), Dynamic (SSR), and Incremental Static Regeneration (ISR) per route.\n4. **Built-in Backend & Optimizations:** Includes Route Handlers (`route.ts`), Server Actions (`\"use server\"`), and `<Image>` / `next/font`."
    },
    {
      "id": "njs-3m-2",
      "number": 2,
      "marks": 3,
      "topic": "01. Introduction to Next.js",
      "question": "What is the difference between a library and a framework? Explain why React is called a library and Next.js is called a framework, with examples.",
      "answer": "| Feature | Library (React) | Framework (Next.js) |\n|---|---|---|\n| **Control** | **You** call the library when needed | **Framework** calls your code & controls structure |\n| **Scope** | Handles **UI only** (components, state) | Full app stack (routing, SSR, APIs, optimization) |\n| **Setup** | You install router, SEO, build tools yourself | Built-in conventions (`app/page.tsx`, `layout.tsx`) |\n\n- **React (Library):** Only builds UI components (`useState`, JSX); you decide how to handle routing or data fetching.\n- **Next.js (Framework):** Built on top of React; enforces a folder structure (`app/`), handles routing, rendering, and backend APIs automatically."
    },
    {
      "id": "njs-3m-3",
      "number": 3,
      "marks": 3,
      "topic": "01. Introduction to Next.js",
      "question": "What problems does a traditional React single-page application (SPA) have? How does Next.js solve them?",
      "answer": "**Problems in a Traditional React SPA:**\n1. **Poor SEO:** Server sends an almost empty `<div id=\"root\"></div>`, so search crawlers see blank HTML initially.\n2. **Slow Initial Load:** Browser must download and run a large JS bundle before rendering content.\n3. **No Built-in Backend/Routing:** Requires extra libraries (`react-router`, separate Express server).\n\n**How Next.js Solves Them:**\n- **Pre-renders HTML on the server** (SSR/SSG) so users and search engines get full HTML immediately.\n- **Server Components & Code Splitting** send minimal JavaScript to the browser.\n- Provides built-in **App Router**, **Route Handlers**, and **Server Actions**."
    },
    {
      "id": "njs-3m-4",
      "number": 4,
      "marks": 3,
      "topic": "02. Project Setup & Structure",
      "question": "What is the `public/` folder? How are the files inside it accessed in the browser? Explain with an example.",
      "answer": "The **`public/`** folder stores **static assets** (images, icons, fonts, `robots.txt`, PDFs) that do not need compilation.\n\n- Files inside `public/` are served directly from the **root URL (`/`)** without writing `public` in the path.\n- **Example:** If you place `logo.png` at `public/images/logo.png`, access it as `/images/logo.png`:\n```tsx\nimport Image from \"next/image\";\n\nexport default function Header() {\n  return <Image src=\"/images/logo.png\" alt=\"Logo\" width={120} height={40} />;\n}\n```"
    },
    {
      "id": "njs-3m-7",
      "number": 5,
      "marks": 3,
      "topic": "03. Routing and Navigation",
      "question": "What is the difference between catch-all `[...slug]` and optional catch-all `[[...slug]]` routes? Give example URLs that each one matches.",
      "answer": "| Route Type | Syntax | Matches Root Segment? | Example File & Matched URLs |\n|---|---|---|---|\n| **Catch-All** | `[...slug]` | **No** (needs ≥ 1 segment) | `app/docs/[...slug]/page.tsx` matches `/docs/a`, `/docs/a/b`, **not** `/docs` |\n| **Optional Catch-All** | `[[...slug]]` | **Yes** (0 or more segments) | `app/docs/[[...slug]]/page.tsx` matches `/docs`, `/docs/a`, `/docs/a/b` |\n\n- For `/docs`, `slug` is `undefined` in `[[...slug]]`; for `/docs/a/b`, `slug` is `[\"a\", \"b\"]`."
    },
    {
      "id": "njs-3m-8",
      "number": 6,
      "marks": 3,
      "topic": "03. Routing and Navigation",
      "question": "What are route groups `(group)`? Explain how they help organize routes without changing the URL, with a folder structure.",
      "answer": "**Route Groups** are folders wrapped in parentheses like `(auth)` or `(marketing)` inside `app/`.\n\n- They **organize related routes and layouts** cleanly without adding the folder name to the URL.\n- **Example Folder Structure:**\n```text\napp/\n├── (auth)/\n│   ├── layout.tsx        <-- Auth-only layout (centered card)\n│   ├── login/page.tsx    --> URL: /login (NOT /auth/login)\n│   └── signup/page.tsx   --> URL: /signup\n└── (shop)/\n    └── products/page.tsx --> URL: /products\n```"
    },
    {
      "id": "njs-3m-9",
      "number": 7,
      "marks": 3,
      "topic": "03. Routing and Navigation",
      "question": "What is the difference between the `<Link>` component and the HTML `<a>` tag? Why should `<Link>` be used for navigation inside a Next.js application?",
      "answer": "| Feature | `<Link>` (`next/link`) | HTML `<a>` Tag |\n|---|---|---|\n| **Navigation Type** | Client-side navigation (SPA-like) | Full browser page reload |\n| **State & Layout** | Keeps shared layout & React state intact | Resets all JS state & reloads CSS/JS |\n| **Speed** | Prefetches routes in background (fast) | Slower full HTTP round-trip |\n\n- **Why use `<Link>`:** Gives instant transitions without flashing/reloading, preserves layout state, and prefetches pages automatically. Use `<a>` only for external URLs."
    },
    {
      "id": "njs-3m-11",
      "number": 8,
      "marks": 3,
      "topic": "04. Layouts",
      "question": "What is layout persistence? What stays the same when a user moves between pages that share a layout?",
      "answer": "**Layout Persistence** means that when a user navigates between sibling or child pages that share a `layout.tsx`, Next.js **only re-renders the changing `{children}` page** and keeps the layout mounted.\n\n**What stays the same during navigation:**\n- **Shared UI:** Navbar, sidebar, footer.\n- **React State & DOM:** Input text, scroll position, toggle states, audio/video playback inside the layout are preserved without resetting."
    },
    {
      "id": "njs-3m-12",
      "number": 9,
      "marks": 3,
      "topic": "04. Layouts",
      "question": "How is a nested layout created? Explain with an example of a dashboard layout that has a sidebar.",
      "answer": "A **nested layout** is created by placing a `layout.tsx` file inside a subfolder (e.g., `app/dashboard/layout.tsx`). It automatically wraps all pages inside that folder while still sitting inside the root layout.\n\n**Example (`app/dashboard/layout.tsx`):**\n```tsx\nimport Link from \"next/link\";\n\nexport default function DashboardLayout({ children }: { children: React.ReactNode }) {\n  return (\n    <div className=\"flex min-h-screen\">\n      <aside className=\"w-56 border-r p-4\">\n        <Link href=\"/dashboard\">Overview</Link>\n        <Link href=\"/dashboard/settings\">Settings</Link>\n      </aside>\n      <main className=\"flex-1 p-6\">{children}</main>\n    </div>\n  );\n}\n```"
    },
    {
      "id": "njs-3m-14",
      "number": 10,
      "marks": 3,
      "topic": "05. Server & Client Components",
      "question": "Explain Server Components and Client Components with an example of each. When should you use a Client Component instead of a Server Component?",
      "answer": "- **Server Components (Default in App Router):** Run only on the server; can directly query databases, read env secrets, and send zero component JS to the browser.\n  - *Example:* Fetching and displaying a product list from DB in `app/products/page.tsx`.\n- **Client Components (`\"use client\"`):** Run in the browser (plus SSR HTML); required for interactivity.\n  - *Example:* A counter or search filter using `useState` and `onClick`.\n\n**When to use a Client Component:**\nUse it only when you need **React hooks** (`useState`, `useEffect`), **event handlers** (`onClick`, `onChange`), or **browser APIs** (`localStorage`, `window`)."
    },
    {
      "id": "njs-3m-15",
      "number": 11,
      "marks": 3,
      "topic": "05. Server & Client Components",
      "question": "What is the `\"use client\"` directive? Explain with an example why hooks such as `useState` and event handlers such as `onClick` can be used only in Client Components.",
      "answer": "The **`\"use client\"`** directive is placed at the very top of a file (line 1) to mark a component and its imports as a **Client Component**.\n\n**Why `useState` & `onClick` only work in Client Components:**\n- Server Components execute once on the server to produce static UI—they have no live browser DOM or event loop.\n- Hooks like `useState` maintain interactive memory in the browser, and `onClick` attaches DOM event listeners, which only exist on the client.\n\n```tsx\n\"use client\";\nimport { useState } from \"react\";\n\nexport default function LikeButton() {\n  const [likes, setLikes] = useState(0);\n  return <button onClick={() => setLikes(likes + 1)}>Likes: {likes}</button>;\n}\n```"
    },
    {
      "id": "njs-3m-16",
      "number": 12,
      "marks": 3,
      "topic": "05. Server & Client Components",
      "question": "How can a Server Component pass data to a Client Component? What kind of data can be passed as props?",
      "answer": "A Server Component imports a Client Component and passes data to it as **normal JSX props** (or passes another Server Component via `children`).\n\n**What data can be passed:**\n- Only **serializable data** (values that can cross the server-to-client network boundary): strings, numbers, booleans, plain objects, arrays, and `Date`.\n- **Cannot pass:** Functions (except Server Actions), class instances, or non-serializable objects like DB connections.\n\n```tsx\n// Server Component\nexport default async function Page() {\n  const user = await getUser();\n  return <ProfileCard name={user.name} role={user.role} />;\n}\n```"
    },
    {
      "id": "njs-3m-17",
      "number": 13,
      "marks": 3,
      "topic": "06. Data Fetching & UI States",
      "question": "Explain the special files `loading.tsx`, `error.tsx` and `not-found.tsx` with an example of each, and state when each one is shown to the user.",
      "answer": "1. **`loading.tsx`:** Automatically wraps `page.tsx` in `<Suspense>` and shows a **loading UI** (spinner/skeleton) while async server data loads.\n   ```tsx\n   export default function Loading() { return <p>Loading products...</p>; }\n   ```\n2. **`error.tsx`:** Must have `\"use client\"`. Shown automatically when a **runtime error** happens in that route segment; receives `error` and `reset()`.\n   ```tsx\n   \"use client\";\n   export default function Error({ reset }: { reset: () => void }) {\n     return <button onClick={reset}>Try Again</button>;\n   }\n   ```\n3. **`not-found.tsx`:** Shown when `notFound()` is called in code (e.g., invalid product ID) or a URL doesn't match any route."
    },
    {
      "id": "njs-3m-18",
      "number": 14,
      "marks": 3,
      "topic": "06. Data Fetching & UI States",
      "question": "What is the difference between server-side and client-side data fetching? Explain with an example of each, and state which one is preferred for loading the initial data of a page.",
      "answer": "| Feature | Server-Side Fetching | Client-Side Fetching |\n|---|---|---|\n| **Where it runs** | Inside `async` Server Component on server | Inside `useEffect` / TanStack Query in browser |\n| **Security & Speed** | Keeps API keys hidden; no client waterfall | Exposes public APIs; shows loading state after JS loads |\n\n- **Server-Side Example:**\n  ```tsx\n  export default async function Page() {\n    const res = await fetch(\"https://api.example.com/posts\");\n    const posts = await res.json();\n    return <ul>{posts.map((p: any) => <li key={p.id}>{p.title}</li>)}</ul>;\n  }\n  ```\n- **Client-Side Example:** Calling `fetch(\"/api/posts\")` inside `useEffect` in a `\"use client\"` component.\n- **Which is preferred for initial load:** **Server-side fetching**—it is faster, better for SEO, and keeps secrets safe on the server."
    },
    {
      "id": "njs-3m-19",
      "number": 15,
      "marks": 3,
      "topic": "06. Data Fetching & UI States",
      "question": "What is `<Suspense>`? How is it used to show a loading UI for one slow section of a page? Explain with an example.",
      "answer": "**`<Suspense>`** is a React boundary that lets the fast parts of a page render immediately while showing a `fallback` UI for **one slow async component** until its data arrives.\n\n**Example:** Header renders instantly while `<RecentOrders />` streams in:\n```tsx\nimport { Suspense } from \"react\";\nimport RecentOrders from \"./RecentOrders\";\n\nexport default function DashboardPage() {\n  return (\n    <div>\n      <h1>Dashboard</h1>\n      <Suspense fallback={<p>Loading orders...</p>}>\n        <RecentOrders />\n      </Suspense>\n    </div>\n  );\n}\n```"
    },
    {
      "id": "njs-3m-21",
      "number": 16,
      "marks": 3,
      "topic": "07. Rendering",
      "question": "What is the difference between static rendering and dynamic rendering? Give two examples of pages for each.",
      "answer": "- **Static Rendering:** HTML is generated **once at build time** (or revalidated via ISR) and served from cache/CDN to every user.\n  - *Examples:* Home/Landing page, About Us page, Documentation/Blog articles.\n- **Dynamic Rendering:** HTML is generated **fresh on the server for every request** (triggered by `cookies()`, `headers()`, `searchParams`, or `cache: \"no-store\"`).\n  - *Examples:* User Profile/Dashboard, Shopping Cart / Checkout page, Live Stock/Search results."
    },
    {
      "id": "njs-3m-22",
      "number": 17,
      "marks": 3,
      "topic": "07. Rendering",
      "question": "What is Incremental Static Regeneration (ISR)? Explain with an example of a blog page that updates every hour.",
      "answer": "**Incremental Static Regeneration (ISR)** lets a static page **automatically update in the background** after a fixed number of seconds (`revalidate`), giving both static speed and fresh data without rebuilding the whole site.\n\n**Example (Blog page updating every 1 hour = `3600` seconds):**\n```tsx\nexport const revalidate = 3600; // Revalidate at most once per hour\n\nexport default async function BlogPage() {\n  const posts = await fetch(\"https://api.example.com/posts\").then((r) => r.json());\n  return <div>{posts.map((p: any) => <h2 key={p.id}>{p.title}</h2>)}</div>;\n}\n```"
    },
    {
      "id": "njs-3m-23",
      "number": 18,
      "marks": 3,
      "topic": "07. Rendering",
      "question": "What is `generateStaticParams`? Explain how it is used to pre-render dynamic routes, with an example.",
      "answer": "**`generateStaticParams()`** tells Next.js which dynamic route values (`[id]` or `[slug]`) to **pre-render at build time** as static HTML pages instead of waiting for user requests.\n\n**Example (`app/blog/[slug]/page.tsx`):**\n```tsx\nexport async function generateStaticParams() {\n  const posts = await fetch(\"https://api.example.com/posts\").then((r) => r.json());\n  return posts.map((post: { slug: string }) => ({ slug: post.slug }));\n}\n\nexport default async function Post({ params }: { params: Promise<{ slug: string }> }) {\n  const { slug } = await params;\n  return <h1>Post: {slug}</h1>;\n}\n```"
    },
    {
      "id": "njs-3m-25",
      "number": 19,
      "marks": 3,
      "topic": "08. Caching & Revalidation",
      "question": "What is the difference between `revalidatePath()` and `revalidateTag()`? When should each one be used?",
      "answer": "| Function | How It Invalidates | When to Use |\n|---|---|---|\n| **`revalidatePath(path)`** | Clears cache for a **specific URL route** (e.g., `revalidatePath(\"/products\")`) | When a mutation affects one specific page |\n| **`revalidateTag(tag, profile)`** | Clears cache for **all `fetch()` calls tagged with that label** across any page (e.g., `revalidateTag(\"products\", \"max\")`, or `updateTag(\"products\")` in Server Actions for immediate read-your-own-writes) | When shared data (like product prices or user profile) appears on multiple pages |"
    },
    {
      "id": "njs-3m-26",
      "number": 20,
      "marks": 3,
      "topic": "08. Caching & Revalidation",
      "question": "Explain the `fetch` cache options `cache: \"force-cache\"`, `cache: \"no-store\"` and `next: { revalidate }` with an example of each.",
      "answer": "1. **`cache: \"force-cache\"`:** Stores response in Data Cache and reuses it across requests (good for static/rarely changing data).\n   ```ts\n   fetch(\"https://api.example.com/categories\", { cache: \"force-cache\" });\n   ```\n2. **`cache: \"no-store\"`:** Never caches; fetches fresh data on **every request** (dynamic rendering, e.g., cart or live prices).\n   ```ts\n   fetch(\"https://api.example.com/cart\", { cache: \"no-store\" });\n   ```\n3. **`next: { revalidate: 60 }`:** Caches response and refreshes it in the background after `60` seconds (ISR).\n   ```ts\n   fetch(\"https://api.example.com/news\", { next: { revalidate: 60 } });\n   ```"
    },
    {
      "id": "njs-3m-29",
      "number": 21,
      "marks": 3,
      "topic": "09. Forms & Validation",
      "question": "Why is server-side validation needed even when client-side validation is used?",
      "answer": "Client-side validation can be **easily bypassed**—anyone can disable JavaScript, edit HTML attributes in DevTools, or send raw requests directly using `curl`/Postman.\n\n**Why Server-Side Validation is Mandatory:**\n1. **Security:** Protects against malicious or forged requests and injection attacks.\n2. **Data Integrity:** Guarantees database rules (types, lengths, ranges) are never violated.\n3. **Consistency:** Enforces one single source of truth regardless of which client calls the API/Server Action."
    },
    {
      "id": "njs-3m-30",
      "number": 22,
      "marks": 3,
      "topic": "09. Forms & Validation",
      "question": "What is React Hook Form? Explain `register`, `handleSubmit` and `formState.errors` with an example of a login form.",
      "answer": "**React Hook Form** is a lightweight library for managing form inputs, validation, and errors with minimal re-renders.\n\n- **`register(\"email\")`:** Connects an `<input>` to the form state and validation rules.\n- **`handleSubmit(onSubmit)`:** Validates inputs first and calls `onSubmit` only if valid.\n- **`formState.errors`:** Holds validation error messages for each field.\n\n**Login Form Example:**\n```tsx\n\"use client\";\nimport { useForm } from \"react-hook-form\";\n\nexport default function LoginForm() {\n  const { register, handleSubmit, formState: { errors } } = useForm();\n  const onSubmit = (data: any) => console.log(data);\n\n  return (\n    <form onSubmit={handleSubmit(onSubmit)}>\n      <input {...register(\"email\", { required: \"Email required\" })} />\n      {errors.email && <p>{String(errors.email.message)}</p>}\n      <input type=\"password\" {...register(\"password\", { required: \"Password required\" })} />\n      <button type=\"submit\">Login</button>\n    </form>\n  );\n}\n```"
    },
    {
      "id": "njs-3m-32",
      "number": 23,
      "marks": 3,
      "topic": "10. Server Actions",
      "question": "What is the difference between expected errors and unexpected errors in Server Actions? Explain how each should be handled, with examples.",
      "answer": "| Error Type | What It Is | How to Handle It |\n|---|---|---|\n| **Expected Errors** | Normal user/business failures (invalid email, wrong password, item out of stock) | **Return** a structured error object (e.g., `{ error: \"Invalid email\" }`) and show it inline via `useActionState` |\n| **Unexpected Errors** | Bugs or crashes (DB connection lost, null crash) | **Throw** an Error so the nearest `error.tsx` Error Boundary catches it cleanly |\n\n```ts\n\"use server\";\nexport async function savePost(prev: any, formData: FormData) {\n  const title = formData.get(\"title\") as string;\n  if (!title) return { error: \"Title is required\" }; // Expected error\n  await db.posts.create({ title }); // Unexpected DB failure throws to error.tsx\n  return { success: true };\n}\n```"
    },
    {
      "id": "njs-3m-33",
      "number": 24,
      "marks": 3,
      "topic": "10. Server Actions",
      "question": "How can a Server Action be called outside a form, for example from a button click? Explain with an example.",
      "answer": "A Server Action can be imported into a `\"use client\"` component and called directly inside an event handler like `onClick` (often wrapped in `startTransition` or `async/await`).\n\n**Example (Delete Button):**\n```tsx\n// actions.ts\n\"use server\";\nimport { revalidatePath } from \"next/cache\";\nexport async function deletePost(id: string) {\n  await db.posts.delete(id);\n  revalidatePath(\"/posts\");\n}\n```\n```tsx\n// DeleteButton.tsx\n\"use client\";\nimport { deletePost } from \"./actions\";\n\nexport default function DeleteButton({ id }: { id: string }) {\n  return <button onClick={() => deletePost(id)}>Delete</button>;\n}\n```"
    },
    {
      "id": "njs-3m-35",
      "number": 25,
      "marks": 3,
      "topic": "11. Backend & API Route Handlers",
      "question": "How does a Route Handler read route parameters, query parameters and the request body? Explain with examples.",
      "answer": "Inside a Route Handler (`app/api/items/[id]/route.ts`):\n\n1. **Route Parameters (`params` — `Promise` in Next.js 16):**\n   ```ts\n   export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {\n     const { id } = await params;\n     return NextResponse.json({ id });\n   }\n   ```\n2. **Query Parameters (`nextUrl.searchParams`):**\n   ```ts\n   // For /api/items?category=books\n   const category = req.nextUrl.searchParams.get(\"category\");\n   ```\n3. **Request Body (`await req.json()`):**\n   ```ts\n   export async function POST(req: NextRequest) {\n     const body = await req.json();\n     return NextResponse.json(body, { status: 201 });\n   }\n   ```"
    },
    {
      "id": "njs-3m-36",
      "number": 26,
      "marks": 3,
      "topic": "11. Backend & API Route Handlers",
      "question": "Explain the common HTTP status codes 200, 201, 400, 401, 404 and 500, and when a Route Handler should return each one.",
      "answer": "| Code | Meaning | When a Route Handler Should Return It |\n|---|---|---|\n| **`200`** | **OK** | Successful `GET`, `PATCH`, or `DELETE` returning data |\n| **`201`** | **Created** | Successful `POST` that created a new resource |\n| **`400`** | **Bad Request** | Missing/invalid request body or Zod validation failure |\n| **`401`** | **Unauthorized** | User is not logged in / missing or invalid token |\n| **`404`** | **Not Found** | Requested record/ID does not exist in database |\n| **`500`** | **Internal Server Error** | Unexpected server crash or database failure |"
    },
    {
      "id": "njs-3m-39",
      "number": 27,
      "marks": 3,
      "topic": "13. Authentication & Authorization",
      "question": "What is the difference between authentication and authorization? Explain with examples, and explain why authorization must always be checked on the server.",
      "answer": "| Concept | Meaning | Example |\n|---|---|---|\n| **Authentication (Who are you?)** | Verifying a user's identity | Logging in with email + password or JWT/session |\n| **Authorization (What can you do?)** | Checking if the logged-in user has permission for an action | Only an `admin` can delete users; a `student` cannot |\n\n**Why Authorization Must Always Be Checked on the Server:**\n- UI buttons (`{isAdmin && <DeleteBtn />}`) only hide controls in the browser—an attacker can still call the API/Server Action directly.\n- Checking `session.user.role === \"admin\"` on the server ensures unauthorized requests are always blocked."
    },
    {
      "id": "njs-3m-40",
      "number": 28,
      "marks": 3,
      "topic": "13. Authentication & Authorization",
      "question": "What are cookies, and why are they used to store sessions? Explain the secure cookie options `httpOnly`, `secure`, `sameSite` and `maxAge`, with an example of a session cookie.",
      "answer": "**Cookies** are small key-value pieces of data stored by the browser and **automatically sent with every HTTP request** to the server, making them ideal for carrying session IDs or tokens across page reloads.\n\n**Secure Cookie Options:**\n- **`httpOnly: true`:** Blocks JavaScript (`document.cookie`) from reading the cookie (protects against XSS).\n- **`secure: true`:** Sends cookie only over encrypted **HTTPS** connections.\n- **`sameSite: \"lax\"` (or `\"strict\"`):** Controls cross-site sending to protect against CSRF attacks.\n- **`maxAge: 60 * 60 * 24`:** Sets lifetime in seconds (e.g., 1 day).\n\n```ts\ncookieStore.set(\"session\", token, {\n  httpOnly: true,\n  secure: process.env.NODE_ENV === \"production\",\n  sameSite: \"lax\",\n  maxAge: 60 * 60 * 24,\n});\n```"
    },
    {
      "id": "njs-3m-41",
      "number": 29,
      "marks": 3,
      "topic": "13. Authentication & Authorization",
      "question": "Explain the common authentication approaches used in web applications, such as session-based and token-based (JWT) authentication.",
      "answer": "1. **Session-Based Authentication:**\n   - User logs in → Server creates a session in DB/Redis and stores only a random **`sessionId` in an `httpOnly` cookie**.\n   - On each request, server looks up `sessionId` in DB.\n   - *Pros:* Easy to revoke/logout immediately from server.\n\n2. **Token-Based (JWT) Authentication:**\n   - User logs in → Server signs a JSON Web Token (`JWT`) containing user info (`id, role`) and sends it to client (cookie or `Authorization: Bearer` header).\n   - Server verifies the cryptographic signature without a DB lookup.\n   - *Pros:* Stateless and scales easily across microservices."
    },
    {
      "id": "njs-3m-42",
      "number": 30,
      "marks": 3,
      "topic": "14. State Management",
      "question": "What is the difference between local state and global state? Explain with examples, and explain why a library such as Zustand is used for global state.",
      "answer": "| Feature | Local State | Global State |\n|---|---|---|\n| **Where it lives** | Inside one component (`useState`) | Shared store accessible by many components |\n| **Examples** | Form input value, dropdown open/close, modal toggle | Logged-in user, shopping cart, dark/light theme |\n\n**Why Zustand is Used for Global State:**\n- Passing props deeply through many components (\"prop drilling\") is messy.\n- **Zustand** gives a tiny, zero-boilerplate store that any component can read/update directly without wrapping the app in complex Context providers."
    },
    {
      "id": "njs-3m-43",
      "number": 31,
      "marks": 3,
      "topic": "14. State Management",
      "question": "What is Zustand? Explain how a Zustand store is created and used in a component, with an example such as a theme or counter store.",
      "answer": "**Zustand** is a minimal, fast state-management library for React using hooks without Redux boilerplate.\n\n**1. Create Store (`store/useCounterStore.ts`):**\n```ts\nimport { create } from \"zustand\";\n\nexport const useCounterStore = create<{ count: number; inc: () => void }>((set) => ({\n  count: 0,\n  inc: () => set((state) => ({ count: state.count + 1 })),\n}));\n```\n\n**2. Use in Any Client Component:**\n```tsx\n\"use client\";\nimport { useCounterStore } from \"@/store/useCounterStore\";\n\nexport default function Counter() {\n  const { count, inc } = useCounterStore();\n  return <button onClick={inc}>Count: {count}</button>;\n}\n```"
    },
    {
      "id": "njs-3m-44",
      "number": 32,
      "marks": 3,
      "topic": "16. Images, Fonts & Performance",
      "question": "Explain `next/image` and `next/font` with an example of each, and describe the performance benefits that each one provides.",
      "answer": "- **`next/image` (`<Image>`):** Automatically resizes, compresses (WebP/AVIF), lazy-loads, and prevents layout shift (CLS) by reserving width/height.\n  ```tsx\n  import Image from \"next/image\";\n  <Image src=\"/hero.jpg\" alt=\"Hero\" width={800} height={400} />\n  ```\n- **`next/font`:** Downloads Google/local fonts at build time, self-hosts them (zero extra external network request), and applies `font-display: swap` to avoid layout flash.\n  ```tsx\n  import { Inter } from \"next/font/google\";\n  const inter = Inter({ subsets: [\"latin\"] });\n  // Apply className={inter.className} on <body>\n  ```"
    },
    {
      "id": "njs-3m-45",
      "number": 33,
      "marks": 3,
      "topic": "16. Images, Fonts & Performance",
      "question": "What is code splitting? Explain how dynamic imports using `next/dynamic` reduce the bundle size, with an example.",
      "answer": "**Code Splitting** breaks a large JavaScript bundle into smaller chunks so the browser downloads only the code needed for the current view.\n\n**Dynamic Imports with `next/dynamic`:**\nHeavy components (charts, rich-text editors, maps) are loaded lazily **only when rendered**, shrinking the initial page bundle and speeding up First Load.\n\n```tsx\nimport dynamic from \"next/dynamic\";\n\nconst HeavyChart = dynamic(() => import(\"@/components/HeavyChart\"), {\n  loading: () => <p>Loading chart...</p>,\n});\n\nexport default function Analytics() {\n  return <HeavyChart />;\n}\n```"
    },
    {
      "id": "njs-3m-46",
      "number": 34,
      "marks": 3,
      "topic": "17. SEO & Metadata",
      "question": "Explain the Metadata API in Next.js. Explain static metadata using the `metadata` object and dynamic metadata using `generateMetadata()`, with an example of each.",
      "answer": "The **Metadata API** defines `<title>`, `<meta description>`, and social tags cleanly in `layout.tsx` or `page.tsx` for SEO.\n\n1. **Static Metadata (`export const metadata`):** Used when metadata is fixed.\n```tsx\nimport type { Metadata } from \"next\";\nexport const metadata: Metadata = {\n  title: \"About Us | MyStore\",\n  description: \"Learn about our store.\",\n};\n```\n\n2. **Dynamic Metadata (`generateMetadata()`):** Used when title/description depends on route `params` or fetched data.\n```tsx\nexport async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {\n  const { id } = await params;\n  return { title: `Product #${id}` };\n}\n```"
    },
    {
      "id": "njs-3m-47",
      "number": 35,
      "marks": 3,
      "topic": "17. SEO & Metadata",
      "question": "What are `sitemap.ts` and `robots.ts` in Next.js? Explain the purpose of each in SEO, with an example of each.",
      "answer": "- **`app/sitemap.ts`:** Generates `/sitemap.xml`, listing all public URLs so search engines (Google) can discover and index pages quickly.\n  ```ts\n  import type { MetadataRoute } from \"next\";\n  export default function sitemap(): MetadataRoute.Sitemap {\n    return [{ url: \"https://example.com/\", lastModified: new Date() }];\n  }\n  ```\n- **`app/robots.ts`:** Generates `/robots.txt`, telling search crawlers which routes are allowed (`allow`) and which private routes to skip (`disallow`).\n  ```ts\n  import type { MetadataRoute } from \"next\";\n  export default function robots(): MetadataRoute.Robots {\n    return { rules: { userAgent: \"*\", allow: \"/\", disallow: \"/admin/\" } };\n  }\n  ```"
    },
    {
      "id": "njs-3m-48",
      "number": 36,
      "marks": 3,
      "topic": "17. SEO & Metadata",
      "question": "What are Open Graph tags? Why are they important when a page is shared on social media? Explain with an example.",
      "answer": "**Open Graph (`og:*`) tags** are `<meta>` tags (`og:title`, `og:description`, `og:image`, `og:url`) that control how a link preview looks when shared on WhatsApp, LinkedIn, Twitter/X, or Facebook.\n\n**Why Important:** Rich preview cards with an image and clear title get much higher click-through rates and look trustworthy.\n\n**Example in `metadata`:**\n```ts\nexport const metadata = {\n  openGraph: {\n    title: \"Next.js Exam Guide\",\n    description: \"Complete Sem 3 revision notes & papers.\",\n    images: [\"/og-banner.png\"],\n  },\n};\n```"
    },
    {
      "id": "njs-3m-49",
      "number": 37,
      "marks": 3,
      "topic": "18. Proxy & Request Interception",
      "question": "What is `proxy.ts` in Next.js 16? Explain the difference between a redirect and a rewrite, and how the `matcher` config is used, with an example.",
      "answer": "**`proxy.ts`** (introduced in Next.js 16, replacing `middleware.ts`) runs **before** a request reaches a route, letting you check auth, redirect, rewrite, or modify headers.\n\n- **Redirect vs. Rewrite:**\n  - **Redirect (`NextResponse.redirect`):** Sends user to a new URL and **changes the browser address bar**.\n  - **Rewrite (`NextResponse.rewrite`):** Serves a different internal route while **keeping the original URL in the address bar**.\n- **`matcher` Config:** Limits `proxy.ts` to run only on matching paths (skipping static files):\n  ```ts\n  export const config = { matcher: [\"/dashboard/:path*\", \"/admin/:path*\"] };\n  ```"
    },
    {
      "id": "njs-3m-50",
      "number": 38,
      "marks": 3,
      "topic": "18. Proxy & Request Interception",
      "question": "Explain how `proxy.ts` can redirect users who are not logged in to the login page, with an example. Why should a proxy be kept lightweight?",
      "answer": "**Auth Redirect Example in `proxy.ts`:**\n```ts\nimport { NextResponse } from \"next/server\";\nimport type { NextRequest } from \"next/server\";\n\nexport function proxy(request: NextRequest) {\n  const token = request.cookies.get(\"session\")?.value;\n  if (!token) {\n    return NextResponse.redirect(new URL(\"/login\", request.url));\n  }\n  return NextResponse.next();\n}\n\nexport const config = { matcher: [\"/dashboard/:path*\"] };\n```\n\n**Why `proxy.ts` Should Be Kept Lightweight:**\n- It runs on **every matching request** before rendering starts.\n- Heavy database queries or slow API calls inside `proxy.ts` add latency to every single page navigation."
    }
  ],
  "sixMarks": [
    {
      "id": "njs-6m-5",
      "number": 1,
      "marks": 6,
      "topic": "02. Project Setup & Structure",
      "question": "With a suitable diagram, explain the folder and file structure of a Next.js App Router project, and describe the purpose of each important folder and configuration file.",
      "answer": "### Next.js 16 App Router Project Folder Structure\n\n```text\nmy-nextjs-app/\n├── public/                     # Static files served at / (images, favicon, robots)\n├── src/\n│   ├── app/                    # App Router (all pages, layouts & API routes)\n│   │   ├── layout.tsx          # Root Layout (<html>, <body>, navbar, footer)\n│   │   ├── page.tsx            # Home page (/)\n│   │   ├── loading.tsx         # Automatic loading UI (<Suspense>)\n│   │   ├── error.tsx           # Route error boundary (\"use client\")\n│   │   ├── not-found.tsx       # 404 UI for missing pages\n│   │   ├── globals.css         # Global Tailwind / CSS styles\n│   │   ├── products/\n│   │   │   ├── page.tsx        # /products\n│   │   │   └── [id]/page.tsx   # /products/123 (Dynamic route)\n│   │   └── api/\n│   │       └── health/route.ts # API endpoint (/api/health)\n│   ├── components/             # Reusable UI components (Navbar, ProductCard)\n│   ├── lib/                    # DB connection, auth helpers, utilities\n│   ├── actions/                # Server Actions (\"use server\")\n│   ├── store/                  # Client global state (Zustand)\n│   └── proxy.ts                # Request interception (auth redirects/rewrites)\n├── .env.local                  # Secret environment variables (never committed)\n├── next.config.ts              # Next.js configuration (images, redirects, etc.)\n├── tsconfig.json               # TypeScript configuration & @/* path alias\n└── package.json                # Dependencies & scripts (dev, build, start)\n```\n\n### Purpose of Key Folders & Config Files\n1. **`src/app/`:** Defines URL routes via folder names and special files (`page.tsx`, `layout.tsx`, `route.ts`).\n2. **`public/`:** Serves static assets directly from `/` (e.g., `public/logo.png` → `/logo.png`).\n3. **`src/components/` & `src/lib/`:** Keeps reusable UI components separate from helper functions, validation schemas, and database queries.\n4. **`src/proxy.ts`:** Runs before matching routes to guard protected pages or rewrite URLs.\n5. **`next.config.ts` & `package.json`:** Configures Next.js options (e.g., `images.remotePatterns`) and manages scripts/packages.\n6. **`.env.local`:** Stores DB URIs and API secrets safely on the server."
    },
    {
      "id": "njs-6m-6",
      "number": 2,
      "marks": 6,
      "topic": "02. Project Setup & Structure",
      "question": "Compare the Pages Router and the App Router with a folder structure of each. Explain the special files used in each router, and when each router should be used.",
      "answer": "### App Router vs. Pages Router Folder Structures\n\n```text\nAPP ROUTER (Modern — Next.js 13–16)       PAGES ROUTER (Legacy)\napp/                                      pages/\n├── layout.tsx   (Root layout)            ├── _app.tsx       (Global wrapper)\n├── page.tsx     (/)                      ├── _document.tsx  (Custom <html>/<body>)\n├── loading.tsx  (Loading UI)             ├── 404.tsx        (404 page)\n├── error.tsx    (Error UI)               ├── index.tsx      (/)\n├── not-found.tsx                         ├── about.tsx      (/about)\n├── about/page.tsx (/about)               ├── blog/[id].tsx  (/blog/1)\n├── blog/[id]/page.tsx                    └── api/\n└── api/posts/route.ts                        └── posts.ts   (/api/posts)\n```\n\n### Special Files Comparison\n\n| Purpose | App Router (`app/`) | Pages Router (`pages/`) |\n|---|---|---|\n| **Route UI** | `page.tsx` inside a folder | Any `.tsx` file (`about.tsx`) |\n| **Shared Wrapper** | `layout.tsx` (supports nested layouts) | `_app.tsx` (single global wrapper only) |\n| **HTML Shell** | Inside root `layout.tsx` | `_document.tsx` |\n| **404 Page** | `not-found.tsx` | `404.tsx` |\n| **Loading & Error** | `loading.tsx`, `error.tsx` | Handled manually in components |\n| **Backend API** | `route.ts` (`GET`, `POST` exports) | `pages/api/*.ts` (`req, res` handler) |\n\n### Key Differences & When to Use Each\n- **App Router (Recommended for all new projects):** Uses **React Server Components** by default, supports nested layouts, streaming with `<Suspense>`, Server Actions, and fine-grained caching.\n- **Pages Router:** Older `getServerSideProps` / `getStaticProps` model. Use only when maintaining an existing legacy Next.js project."
    },
    {
      "id": "njs-6m-10",
      "number": 3,
      "marks": 6,
      "topic": "03. Routing and Navigation",
      "question": "Explain file-based routing in the App Router with folder structures and examples. Your answer should cover: (i) static routes and nested routes, (ii) dynamic routes such as `[id]`, and how the page reads the route parameter, (iii) catch-all `[...slug]` and optional catch-all `[[...slug]]` routes, (iv) navigation using `<Link>` and `useRouter()`.",
      "answer": "### File-Based Routing in the Next.js 16 App Router\n\n```text\napp/\n├── page.tsx                     --> /\n├── about/page.tsx               --> /about\n├── blog/\n│   ├── page.tsx                 --> /blog\n│   └── [id]/page.tsx            --> /blog/42\n├── docs/[...slug]/page.tsx      --> /docs/a, /docs/a/b (NOT /docs)\n└── shop/[[...slug]]/page.tsx    --> /shop, /shop/men, /shop/men/shoes\n```\n\n### 1. Static & Nested Routes\n- Every folder containing a `page.tsx` creates a URL segment:\n  - `app/page.tsx` → `/`\n  - `app/dashboard/settings/page.tsx` → `/dashboard/settings`\n\n### 2. Dynamic Routes (`[id]`)\n- Square brackets match any single segment (`/blog/101`).\n- In **Next.js 16**, `params` is a `Promise` that must be `await`ed:\n```tsx\nexport default async function BlogPost({ params }: { params: Promise<{ id: string }> }) {\n  const { id } = await params;\n  return <h1>Blog Post ID: {id}</h1>;\n}\n```\n\n### 3. Catch-All (`[...slug]`) & Optional Catch-All (`[[...slug]]`)\n- **`[...slug]`:** Matches 1 or more segments (`slug` is `string[]`). `/docs/api/auth` → `slug = [\"api\", \"auth\"]`. Does **not** match `/docs`.\n- **`[[...slug]]`:** Matches 0 or more segments (`slug` is `string[] | undefined`). Matches `/shop` as well as `/shop/a/b`.\n\n### 4. Navigation with `<Link>` & `useRouter()`\n- **`<Link>` (Declarative):** Client-side navigation with automatic prefetching:\n  ```tsx\n  import Link from \"next/link\";\n  <Link href=\"/blog/42\">Read Post</Link>\n  ```\n- **`useRouter()` (Programmatic, Client Component only):** Navigate after an action (login, form submit):\n  ```tsx\n  \"use client\";\n  import { useRouter } from \"next/navigation\";\n  const router = useRouter();\n  router.push(\"/dashboard\");\n  ```"
    },
    {
      "id": "njs-6m-13",
      "number": 4,
      "marks": 6,
      "topic": "04. Layouts",
      "question": "What are layouts in the Next.js App Router? Explain the root layout and nested layouts with suitable examples and a folder structure.",
      "answer": "### Layouts in the Next.js App Router\n\nA **Layout (`layout.tsx`)** defines UI shared across multiple pages (navbar, sidebar, footer). When navigating between pages under the same layout, **only `{children}` updates**—the layout stays mounted and keeps its state (**layout persistence**).\n\n### Folder Structure (Root + Nested Layouts)\n\n```text\napp/\n├── layout.tsx              <-- Root Layout (wraps entire app)\n├── page.tsx                --> /\n└── dashboard/\n    ├── layout.tsx          <-- Nested Dashboard Layout (sidebar)\n    ├── page.tsx            --> /dashboard\n    └── analytics/page.tsx  --> /dashboard/analytics\n```\n\n### 1. Root Layout (`app/layout.tsx` — Required)\nMust define `<html>` and `<body>` tags:\n```tsx\nexport default function RootLayout({ children }: { children: React.ReactNode }) {\n  return (\n    <html lang=\"en\">\n      <body>\n        <header className=\"p-4 border-b\">My App Navbar</header>\n        {children}\n      </body>\n    </html>\n  );\n}\n```\n\n### 2. Nested Layout (`app/dashboard/layout.tsx`)\nAutomatically nests **inside** `RootLayout` (no `<html>` tag here):\n```tsx\nimport Link from \"next/link\";\n\nexport default function DashboardLayout({ children }: { children: React.ReactNode }) {\n  return (\n    <div className=\"flex\">\n      <aside className=\"w-60 border-r p-4\">\n        <Link href=\"/dashboard\">Home</Link>\n        <Link href=\"/dashboard/analytics\">Analytics</Link>\n      </aside>\n      <section className=\"flex-1 p-6\">{children}</section>\n    </div>\n  );\n}\n```\n- Visiting `/dashboard/analytics` renders: `RootLayout` → `DashboardLayout` → `AnalyticsPage`."
    },
    {
      "id": "njs-6m-20",
      "number": 5,
      "marks": 6,
      "topic": "06. Data Fetching & UI States",
      "question": "Explain data fetching in Server Components with examples. Cover fetching data with `async`/`await`, fetching independent data in parallel, showing a loading UI with `loading.tsx` and `<Suspense>`, and handling errors and missing data.",
      "answer": "### Data Fetching in Server Components\n\nServer Components are `async` functions by default, so you can `await fetch()` or query a database directly on the server without exposing API secrets.\n\n### 1. Fetching with `async` / `await`\n```tsx\nexport default async function ProductsPage() {\n  const res = await fetch(\"https://api.example.com/products\");\n  const products = await res.json();\n  return <ul>{products.map((p: any) => <li key={p.id}>{p.name}</li>)}</ul>;\n}\n```\n\n### 2. Parallel Data Fetching (`Promise.all`)\nInstead of waiting sequentially (waterfall), fetch independent requests at the same time:\n```tsx\nexport default async function ProfilePage() {\n  const [user, orders] = await Promise.all([\n    fetch(\"https://api.example.com/user\").then((r) => r.json()),\n    fetch(\"https://api.example.com/orders\").then((r) => r.json()),\n  ]);\n  return <div>{user.name} — {orders.length} orders</div>;\n}\n```\n\n### 3. Loading UI (`loading.tsx` & `<Suspense>`)\n- **`loading.tsx`:** Shows a full-route fallback automatically while `page.tsx` awaits data.\n- **`<Suspense>`:** Streams individual slow sections while showing fast sections immediately:\n  ```tsx\n  <Suspense fallback={<p>Loading reviews...</p>}>\n    <ProductReviews id={id} />\n  </Suspense>\n  ```\n\n### 4. Handling Errors & Missing Data\n- **`error.tsx` (`\"use client\"`):** Catches thrown runtime errors and offers a `reset()` retry button.\n- **`notFound()` + `not-found.tsx`:** Call `notFound()` if a DB record/ID returns `null` (shows 404 UI cleanly):\n  ```tsx\n  import { notFound } from \"next/navigation\";\n  if (!product) notFound();\n  ```"
    },
    {
      "id": "njs-6m-24",
      "number": 6,
      "marks": 6,
      "topic": "07. Rendering",
      "question": "Explain the rendering methods in Next.js: Client-Side Rendering (CSR), Server-Side Rendering (SSR), Static Site Generation (SSG, including `generateStaticParams`) and Incremental Static Regeneration (ISR). For each method, explain how it works with an example and one suitable use case, and end with a comparison table.",
      "answer": "### Rendering Methods in Next.js\n\n1. **CSR (Client-Side Rendering):**\n   - Browser downloads minimal HTML + JS, then fetches data via `useEffect` in a `\"use client\"` component.\n   - *Example:* Interactive admin analytics chart or private live filter.\n   - *Use case:* Authenticated dashboards where SEO is not needed.\n\n2. **SSR (Dynamic / Server-Side Rendering):**\n   - Server generates fresh HTML on **every request** (triggered by `cache: \"no-store\"`, `cookies()`, or `searchParams`).\n   - *Example:* `fetch(url, { cache: \"no-store\" })` on an order checkout page.\n   - *Use case:* Personalized pages, live prices, shopping carts.\n\n3. **SSG (Static Site Generation):**\n   - HTML is pre-built **once at build time**. For dynamic routes `[slug]`, **`generateStaticParams()`** supplies all slugs to pre-render:\n   ```tsx\n   export async function generateStaticParams() {\n     return [{ slug: \"nextjs\" }, { slug: \"react\" }];\n   }\n   ```\n   - *Use case:* Marketing pages, documentation, portfolios.\n\n4. **ISR (Incremental Static Regeneration):**\n   - Serves cached static HTML fast, then refreshes it in the background after `revalidate` seconds:\n   ```tsx\n   export const revalidate = 60; // Rebuild at most once every 60 seconds\n   ```\n   - *Use case:* Blogs, news portals, e-commerce product catalogs.\n\n### Comparison Table\n\n| Method | When HTML Built | Data Freshness | Speed / TTFB | Best Use Case |\n|---|---|---|---|---|\n| **CSR** | In Browser | Always live (after load) | Slower initial UI | Private dashboards |\n| **SSR** | Per Request (Server) | Always live | Medium | Cart, user profile |\n| **SSG** | Build Time | Static until rebuild | Fastest (CDN) | Docs, landing page |\n| **ISR** | Build + Background | Fresh within `revalidate` | Fastest (CDN) | Blogs, product pages |"
    },
    {
      "id": "njs-6m-27",
      "number": 7,
      "marks": 6,
      "topic": "08. Caching & Revalidation",
      "question": "Explain caching and revalidation in Next.js. Your answer should cover: (i) what caching is and why Next.js caches data and pages, (ii) time-based revalidation using `export const revalidate`, with an example, (iii) on-demand revalidation using `revalidatePath()` and `revalidateTag()`, with an example of each, (iv) the difference between time-based and on-demand revalidation.",
      "answer": "### Caching & Revalidation in Next.js\n\n1. **What Caching Is & Why Next.js Uses It:**\n   - Caching stores fetched data and rendered HTML so repeated requests don't hit the database or re-render pages from scratch—making pages much faster and reducing server load.\n\n2. **Time-Based Revalidation (`export const revalidate`):**\n   - Automatically marks cached data/route stale after `N` seconds and regenerates in the background on the next visit:\n   ```tsx\n   export const revalidate = 3600; // Revalidate every 1 hour\n\n   export default async function CatalogPage() {\n     const items = await fetch(\"https://api.example.com/items\").then((r) => r.json());\n     return <div>Total items: {items.length}</div>;\n   }\n   ```\n\n3. **On-Demand Revalidation (Inside Server Actions / Route Handlers):**\n   - **`revalidatePath(path)`:** Clears cache for one specific URL route immediately after a mutation:\n     ```ts\n     \"use server\";\n     import { revalidatePath } from \"next/cache\";\n     export async function addProduct() {\n       await db.products.create(...);\n       revalidatePath(\"/products\");\n     }\n     ```\n   - **`revalidateTag(tag, profile)` / `updateTag(tag)`:** Clears cache for every `fetch` tagged with that key across the whole app:\n     ```ts\n     // Fetching: fetch(url, { next: { tags: [\"products\"] } })\n     import { revalidateTag } from \"next/cache\";\n     revalidateTag(\"products\", \"max\"); // stale-while-revalidate; use updateTag(\"products\") for immediate read-your-own-writes\n     ```\n\n4. **Time-Based vs. On-Demand Revalidation:**\n\n| Feature | Time-Based (`revalidate: N`) | On-Demand (`revalidatePath` / `Tag`) |\n|---|---|---|\n| **Trigger** | Automatic after `N` seconds | Manual right after DB update/CMS webhook |\n| **Stale Window** | Data can be slightly stale up to `N` sec | **Instant** update right after mutation |\n| **Best For** | News, weather, leaderboards | E-commerce edits, blog publish, CRUD |"
    },
    {
      "id": "njs-6m-28",
      "number": 8,
      "marks": 6,
      "topic": "08. Caching & Revalidation",
      "question": "Explain the caching layers in Next.js (Request Memoization, Data Cache, Full Route Cache and Client Router Cache) with a simple diagram and an example of each.",
      "answer": "### Four Caching Layers in Next.js\n\n```text\nUser Browser ──► [ 4. Client Router Cache ] (Visited route segments in RAM)\n                      │ (Cache Miss)\n                      ▼\nNext.js Server ─► [ 3. Full Route Cache ]   (Pre-rendered HTML & RSC payload)\n                      │ (Dynamic / Revalidated)\n                      ▼\nRender Pass ────► [ 1. Request Memoization ] (Deduplicates same fetch in 1 render)\n                      │\n                      ▼\nData Source ────► [ 2. Data Cache ]          (Persistent fetch responses across requests)\n```\n\n1. **Request Memoization (Server — Single Request):**\n   - Automatically deduplicates identical `GET fetch()` calls during **one render pass** (e.g., `layout.tsx` and `page.tsx` both call `fetch(\"/api/user\")` → only 1 real network request happens).\n\n2. **Data Cache (Server — Persistent Across Requests):**\n   - Stores `fetch()` responses on the server across users and deployments until revalidated via `next: { revalidate }` or `revalidateTag()`.\n\n3. **Full Route Cache (Server — Build/Revalidation):**\n   - Saves the rendered HTML and RSC payload for **static routes** at build time so pages load instantly without re-running React.\n\n4. **Client Router Cache (Browser — Session):**\n   - Stores prefetched and visited route segments in browser memory so Back/Forward and `<Link>` navigation feel instant."
    },
    {
      "id": "njs-6m-31",
      "number": 9,
      "marks": 6,
      "topic": "09. Forms & Validation",
      "question": "What is Zod? Explain how to create a Zod schema for a registration form (name, email, password), how the data is validated, and how errors are shown to the user. Also explain how React Hook Form is used with Zod, with examples.",
      "answer": "### Schema Validation with Zod + React Hook Form\n\n**Zod** is a TypeScript-first schema validation library used to define strict rules for form data and run the **exact same validation** on both client and server.\n\n### 1. Define a Zod Schema\n```ts\nimport { z } from \"zod\";\n\nexport const registerSchema = z.object({\n  name: z.string().min(2, \"Name must be at least 2 characters\"),\n  email: z.string().email(\"Enter a valid email address\"),\n  password: z.string().min(6, \"Password must be at least 6 characters\"),\n});\n\nexport type RegisterInput = z.infer<typeof registerSchema>;\n```\n\n### 2. Validate Data Manually (e.g., on Server)\n```ts\nconst result = registerSchema.safeParse(formDataObj);\nif (!result.success) {\n  return { errors: result.error.flatten().fieldErrors };\n}\n// result.data is safely typed!\n```\n\n### 3. Using Zod with React Hook Form (`@hookform/resolvers/zod`)\n`zodResolver` connects the Zod schema directly to React Hook Form so field errors populate `formState.errors` automatically:\n\n```tsx\n\"use client\";\nimport { useForm } from \"react-hook-form\";\nimport { zodResolver } from \"@hookform/resolvers/zod\";\nimport { registerSchema, type RegisterInput } from \"@/lib/schemas\";\n\nexport default function RegisterForm() {\n  const { register, handleSubmit, formState: { errors } } = useForm<RegisterInput>({\n    resolver: zodResolver(registerSchema),\n  });\n\n  const onSubmit = (data: RegisterInput) => console.log(\"Valid:\", data);\n\n  return (\n    <form onSubmit={handleSubmit(onSubmit)}>\n      <input {...register(\"name\")} placeholder=\"Name\" />\n      {errors.name && <p>{errors.name.message}</p>}\n\n      <input {...register(\"email\")} placeholder=\"Email\" />\n      {errors.email && <p>{errors.email.message}</p>}\n\n      <input type=\"password\" {...register(\"password\")} placeholder=\"Password\" />\n      {errors.password && <p>{errors.password.message}</p>}\n\n      <button type=\"submit\">Register</button>\n    </form>\n  );\n}\n```"
    },
    {
      "id": "njs-6m-34",
      "number": 10,
      "marks": 6,
      "topic": "10. Server Actions",
      "question": "What are Server Actions? Explain the following with examples: (i) the `\"use server\"` directive and where Server Actions can be defined, (ii) using a Server Action with a `<form>`, (iii) validating the form data inside a Server Action, (iv) showing errors and a pending state using `useActionState`, (v) revalidating data and redirecting the user after a successful change.",
      "answer": "### Server Actions in Next.js 16\n\n**Server Actions** are asynchronous functions that run **strictly on the server** (`\"use server\"`) and can be called directly from forms or Client Components to mutate data without writing separate API endpoints.\n\n### (i) `\"use server\"` Directive & Where Defined\n- **Dedicated file:** Put `\"use server\"` at top of `app/actions/postActions.ts` (all exports become Server Actions).\n- **Inline in Server Component:** Put `\"use server\"` on line 1 inside an `async function` inside a Server Component.\n\n### (ii) Using with `<form>` & (iii) Validating Form Data\n```ts\n// app/actions/postActions.ts\n\"use server\";\nimport { z } from \"zod\";\nimport { revalidatePath } from \"next/cache\";\nimport { redirect } from \"next/navigation\";\n\nconst schema = z.object({ title: z.string().min(3, \"Title too short\") });\n\nexport async function createPost(prevState: any, formData: FormData) {\n  const parsed = schema.safeParse({ title: formData.get(\"title\") });\n  if (!parsed.success) {\n    return { error: parsed.error.flatten().fieldErrors.title?.[0] };\n  }\n  await db.posts.create({ title: parsed.data.title });\n  revalidatePath(\"/posts\"); // (v) Revalidate cache\n  redirect(\"/posts\");       // (v) Redirect after success\n}\n```\n\n### (iv) Showing Errors & Pending State with `useActionState`\n```tsx\n\"use client\";\nimport { useActionState } from \"react\";\nimport { createPost } from \"@/app/actions/postActions\";\n\nexport default function NewPostForm() {\n  const [state, formAction, isPending] = useActionState(createPost, { error: \"\" });\n\n  return (\n    <form action={formAction}>\n      <input name=\"title\" placeholder=\"Post title\" />\n      {state?.error && <p className=\"text-red-600\">{state.error}</p>}\n      <button disabled={isPending}>\n        {isPending ? \"Saving...\" : \"Create Post\"}\n      </button>\n    </form>\n  );\n}\n```"
    },
    {
      "id": "njs-6m-37",
      "number": 11,
      "marks": 6,
      "topic": "11. Backend & API Route Handlers",
      "question": "What is a Route Handler, and how does it differ from a Server Action? Using a products API as an example: (i) design the file and folder structure for the products API and its dynamic product route, (ii) explain the CRUD operations `GET` (list all and get one), `POST` (create), `PATCH` (update) and `DELETE` (delete), with suitable status codes.",
      "answer": "### Route Handlers vs. Server Actions\n- **Route Handler (`route.ts`):** Builds standard REST HTTP endpoints (`/api/...`) returning JSON (`NextResponse.json()`), usable by web, mobile apps, and webhooks.\n- **Server Action (`\"use server\"`):** Server RPC functions called directly by Next.js React forms/buttons.\n\n---\n\n### (i) Products API Folder Structure\n```text\napp/api/products/\n├── route.ts          --> GET (all), POST (create)\n└── [id]/\n    └── route.ts      --> GET (one), PATCH (update), DELETE (delete)\n```\n\n---\n\n### (ii) CRUD Operations with HTTP Status Codes\n\n**1. `app/api/products/route.ts` (`GET` list & `POST` create):**\n```ts\nimport { NextRequest, NextResponse } from \"next/server\";\n\nexport async function GET() {\n  const products = await db.products.findMany();\n  return NextResponse.json(products, { status: 200 }); // 200 OK\n}\n\nexport async function POST(req: NextRequest) {\n  const body = await req.json();\n  if (!body.name) return NextResponse.json({ error: \"Name required\" }, { status: 400 }); // 400 Bad Request\n  const created = await db.products.create(body);\n  return NextResponse.json(created, { status: 201 }); // 201 Created\n}\n```\n\n**2. `app/api/products/[id]/route.ts` (`GET` one, `PATCH` update, `DELETE`):**\n```ts\nimport { NextRequest, NextResponse } from \"next/server\";\n\nexport async function GET(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {\n  const { id } = await params;\n  const item = await db.products.findById(id);\n  if (!item) return NextResponse.json({ error: \"Not found\" }, { status: 404 }); // 404 Not Found\n  return NextResponse.json(item, { status: 200 });\n}\n\nexport async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {\n  const { id } = await params;\n  const body = await req.json();\n  const updated = await db.products.update(id, body);\n  return NextResponse.json(updated, { status: 200 });\n}\n\nexport async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {\n  const { id } = await params;\n  await db.products.delete(id);\n  return NextResponse.json({ deleted: true }, { status: 200 });\n}\n```"
    },
    {
      "id": "njs-6m-38",
      "number": 12,
      "marks": 6,
      "topic": "11. Backend & API Route Handlers",
      "question": "Compare Server Actions and Route Handlers in detail. Cover how each is defined and called, who can use each, which HTTP methods each supports, and when each should be used. End with a comparison table.",
      "answer": "### Server Actions vs. Route Handlers in Detail\n\n1. **How Each is Defined & Called:**\n   - **Server Action:** An `async` function marked with `\"use server\"`. Called directly in `<form action={fn}>` or `onClick={() => fn()}` inside React components.\n   - **Route Handler:** Named HTTP method functions (`GET`, `POST`, `PATCH`, `DELETE`) exported from `app/api/.../route.ts`. Called via `fetch(\"/api/...\")` or external HTTP clients.\n\n2. **Who Can Use Each:**\n   - **Server Actions:** Intended for your own Next.js frontend UI (Next.js exposes them as POST endpoints, so each action must still validate authentication and authorization).\n   - **Route Handlers:** Standard public HTTP API interface for any client (Next.js browser UI, React Native mobile apps, Postman, Stripe/GitHub webhooks).\n\n3. **HTTP Methods Supported:**\n   - **Server Actions:** Always execute over `POST` internally.\n   - **Route Handlers:** Support all standard HTTP verbs (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`).\n\n4. **When to Use Which:**\n   - Use **Server Actions** for UI forms, button mutations, and easy `revalidatePath()` + `redirect()`.\n   - Use **Route Handlers** for public REST APIs, mobile app backends, webhooks, or non-JSON responses (PDF/CSV).\n\n### Comparison Table\n\n| Feature | Server Actions | Route Handlers (`route.ts`) |\n|---|---|---|\n| **Directive / File** | `\"use server\"` function | `app/api/.../route.ts` |\n| **HTTP Methods** | `POST` only (automatic) | `GET, POST, PUT, PATCH, DELETE` |\n| **Intended Clients** | Intended for app UI (requires auth checks) | Public/external clients, mobile apps, webhooks |\n| **Form & Cache Integration** | Built-in (`useActionState`, `revalidatePath`) | Manual `fetch()` + JSON parsing |\n| **Best For** | Form submissions & UI mutations | REST APIs, webhooks, mobile backends |"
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
              "explanation": "Next.js is a full-stack framework; React, Lodash, and Axios are libraries."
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
              "explanation": "next.config.ts stores Next.js configuration options."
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
              "explanation": "<Link> from next/link provides client-side navigation without full page reloads."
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
              "explanation": "Layouts receive the children prop to render child pages or nested layouts."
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
              "explanation": "Every component in app/ is a Server Component unless marked with \"use client\"."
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
              "explanation": "loading.tsx automatically creates a Suspense loading boundary for the route."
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
              "explanation": "revalidatePath(\"/path\") purges cached data for a given path on demand."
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
              "explanation": "Zod is used for TypeScript schema validation on both client and server."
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
              "explanation": "App Router Route Handlers use NextResponse.json(data, { status })."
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
              "explanation": "<Image> from next/image automatically optimizes, resizes, and lazy-loads images."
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
              "explanation": "Soft navigation retains the active slot page; default.tsx acts as the fallback inside a @slot parallel route during full-page loads."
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
              "explanation": "export const config = { matcher: [...] } filters paths intercepted by proxy.ts."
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
              "answer": "| Feature | Library (React) | Framework (Next.js) |\n|---|---|---|\n| **Control** | **You** call the library when needed | **Framework** calls your code & controls structure |\n| **Scope** | Handles **UI only** (components, state) | Full app stack (routing, SSR, APIs, optimization) |\n| **Setup** | You install router, SEO, build tools yourself | Built-in conventions (`app/page.tsx`, `layout.tsx`) |\n\n- **React (Library):** Only builds UI components (`useState`, JSX); you decide how to handle routing or data fetching.\n- **Next.js (Framework):** Built on top of React; enforces a folder structure (`app/`), handles routing, rendering, and backend APIs automatically."
            },
            {
              "id": "njs-sp-2b",
              "label": "Q.2 (b)",
              "marks": 3,
              "question": "What is the \"use client\" directive? Explain with an example why hooks such as useState and event handlers such as onClick can be used only in Client Components.",
              "answer": "The **`\"use client\"`** directive is placed at the very top of a file (line 1) to mark a component and its imports as a **Client Component**.\n\n**Why `useState` & `onClick` only work in Client Components:**\n- Server Components execute once on the server to produce static UI—they have no live browser DOM or event loop.\n- Hooks like `useState` maintain interactive memory in the browser, and `onClick` attaches DOM event listeners, which only exist on the client.\n\n```tsx\n\"use client\";\nimport { useState } from \"react\";\n\nexport default function LikeButton() {\n  const [likes, setLikes] = useState(0);\n  return <button onClick={() => setLikes(likes + 1)}>Likes: {likes}</button>;\n}\n```"
            },
            {
              "id": "njs-sp-2c",
              "label": "Q.2 (c)",
              "marks": 6,
              "question": "Explain dynamic routing in the App Router with folder structures and examples. Cover: (i) dynamic segments such as [id], and how a page reads params, (ii) the difference between catch-all [...slug] and optional catch-all [[...slug]] routes, (iii) the difference between <Link>, useRouter() and redirect() for navigation.",
              "answer": "### Dynamic Routing in the Next.js 16 App Router\n\n```text\napp/\n├── products/[id]/page.tsx       --> /products/101\n├── docs/[...slug]/page.tsx      --> /docs/guides/auth\n└── shop/[[...slug]]/page.tsx    --> /shop  OR  /shop/electronics/laptops\n```\n\n### (i) Dynamic Segments (`[id]`) & Reading `params`\nFolder names in `[brackets]` capture dynamic URL values. In **Next.js 16**, `params` is a `Promise` and must be awaited:\n```tsx\n// app/products/[id]/page.tsx\nexport default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {\n  const { id } = await params;\n  return <h1>Product ID: {id}</h1>;\n}\n```\n\n### (ii) Catch-All (`[...slug]`) vs. Optional Catch-All (`[[...slug]]`)\n- **`[...slug]`:** Requires **at least 1 segment**. Matches `/docs/a` and `/docs/a/b` (`slug = [\"a\", \"b\"]`), but **does NOT match `/docs`**.\n- **`[[...slug]]`:** Matches **0 or more segments**. Matches `/shop` (`slug = undefined`) AND `/shop/shoes/nike` (`slug = [\"shoes\", \"nike\"]`).\n\n### (iii) `<Link>` vs. `useRouter()` vs. `redirect()`\n\n| Method | Where Used | Purpose |\n|---|---|---|\n| **`<Link href=\"...\">`** | JSX (Server or Client) | User clicks a link; prefetches & navigates smoothly on client |\n| **`useRouter()`** | Client Components (`\"use client\"`) | Programmatic navigation (`router.push(\"/home\")`) after events |\n| **`redirect(\"/login\")`** | Server Components / Server Actions | Server-side redirect before rendering or after form mutation |"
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
              "answer": "| Feature | Server-Side Fetching | Client-Side Fetching |\n|---|---|---|\n| **Where it runs** | Inside `async` Server Component on server | Inside `useEffect` / TanStack Query in browser |\n| **Security & Speed** | Keeps API keys hidden; no client waterfall | Exposes public APIs; shows loading state after JS loads |\n\n- **Server-Side Example:**\n  ```tsx\n  export default async function Page() {\n    const res = await fetch(\"https://api.example.com/posts\");\n    const posts = await res.json();\n    return <ul>{posts.map((p: any) => <li key={p.id}>{p.title}</li>)}</ul>;\n  }\n  ```\n- **Client-Side Example:** Calling `fetch(\"/api/posts\")` inside `useEffect` in a `\"use client\"` component.\n- **Which is preferred for initial load:** **Server-side fetching**—it is faster, better for SEO, and keeps secrets safe on the server."
            },
            {
              "id": "njs-sp-3b",
              "label": "Q.3 (b)",
              "marks": 3,
              "question": "What is Zustand? Explain how a Zustand store is created and used in a component, with an example such as a theme or counter store.",
              "answer": "**Zustand** is a minimal, fast state-management library for React using hooks without Redux boilerplate.\n\n**1. Create Store (`store/useCounterStore.ts`):**\n```ts\nimport { create } from \"zustand\";\n\nexport const useCounterStore = create<{ count: number; inc: () => void }>((set) => ({\n  count: 0,\n  inc: () => set((state) => ({ count: state.count + 1 })),\n}));\n```\n\n**2. Use in Any Client Component:**\n```tsx\n\"use client\";\nimport { useCounterStore } from \"@/store/useCounterStore\";\n\nexport default function Counter() {\n  const { count, inc } = useCounterStore();\n  return <button onClick={inc}>Count: {count}</button>;\n}\n```"
            },
            {
              "id": "njs-sp-3c",
              "label": "Q.3 (c)",
              "marks": 6,
              "question": "What is the difference between static rendering and dynamic rendering in Next.js? Cover: (i) how Next.js decides whether a page is static or dynamic, (ii) using generateStaticParams to pre-render dynamic routes, (iii) keeping static pages up to date using ISR, (iv) examples of pages that should be static and pages that should be dynamic.",
              "answer": "### Static vs. Dynamic Rendering in Next.js\n\n### (i) How Next.js Decides Static vs. Dynamic\n- **Static (Default):** If a route uses no request-specific APIs and cached fetches, Next.js renders it **once at build time**.\n- **Dynamic:** Next.js automatically switches a route to dynamic (renders per request) if it uses **`cookies()`**, **`headers()`**, **`searchParams`**, or **`fetch(..., { cache: \"no-store\" })`**.\n\n### (ii) Pre-Rendering Dynamic Routes with `generateStaticParams`\nTells Next.js at build time which `[slug]` or `[id]` pages to pre-build as static HTML:\n```tsx\nexport async function generateStaticParams() {\n  const posts = await getAllPosts();\n  return posts.map((p) => ({ slug: p.slug }));\n}\n```\n\n### (iii) Keeping Static Pages Fresh with ISR\nExport `revalidate` (in seconds) so static pages regenerate automatically in the background after that interval:\n```tsx\nexport const revalidate = 3600; // Refresh at most once per hour\n```\n\n### (iv) Examples\n- **Should be Static:** Landing page (`/`), About/Pricing page, Blog posts, Documentation.\n- **Should be Dynamic:** Shopping cart (`/cart`), User dashboard (`/dashboard`), Live search results (`/search?q=...`)."
            },
            {
              "id": "njs-sp-3c-or",
              "label": "Q.3 (c) [OR]",
              "marks": 6,
              "isOrOption": true,
              "question": "What is caching? Explain the caching layers in Next.js with a simple diagram and an example of each: (i) Request Memoization, (ii) Data Cache, (iii) Full Route Cache, (iv) Client Router Cache.",
              "answer": "### Four Caching Layers in Next.js\n\n```text\nUser Browser ──► [ 4. Client Router Cache ] (Visited route segments in RAM)\n                      │ (Cache Miss)\n                      ▼\nNext.js Server ─► [ 3. Full Route Cache ]   (Pre-rendered HTML & RSC payload)\n                      │ (Dynamic / Revalidated)\n                      ▼\nRender Pass ────► [ 1. Request Memoization ] (Deduplicates same fetch in 1 render)\n                      │\n                      ▼\nData Source ────► [ 2. Data Cache ]          (Persistent fetch responses across requests)\n```\n\n1. **Request Memoization (Server — Single Request):**\n   - Automatically deduplicates identical `GET fetch()` calls during **one render pass** (e.g., `layout.tsx` and `page.tsx` both call `fetch(\"/api/user\")` → only 1 real network request happens).\n\n2. **Data Cache (Server — Persistent Across Requests):**\n   - Stores `fetch()` responses on the server across users and deployments until revalidated via `next: { revalidate }` or `revalidateTag()`.\n\n3. **Full Route Cache (Server — Build/Revalidation):**\n   - Saves the rendered HTML and RSC payload for **static routes** at build time so pages load instantly without re-running React.\n\n4. **Client Router Cache (Browser — Session):**\n   - Stores prefetched and visited route segments in browser memory so Back/Forward and `<Link>` navigation feel instant."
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
              "answer": "| Concept | Meaning | Example |\n|---|---|---|\n| **Authentication (Who are you?)** | Verifying a user's identity | Logging in with email + password or JWT/session |\n| **Authorization (What can you do?)** | Checking if the logged-in user has permission for an action | Only an `admin` can delete users; a `student` cannot |\n\n**Why Authorization Must Always Be Checked on the Server:**\n- UI buttons (`{isAdmin && <DeleteBtn />}`) only hide controls in the browser—an attacker can still call the API/Server Action directly.\n- Checking `session.user.role === \"admin\"` on the server ensures unauthorized requests are always blocked."
            },
            {
              "id": "njs-sp-4b",
              "label": "Q.4 (b)",
              "marks": 3,
              "question": "What is code splitting? Explain how dynamic imports using next/dynamic reduce the bundle size, with an example.",
              "answer": "**Code Splitting** breaks a large JavaScript bundle into smaller chunks so the browser downloads only the code needed for the current view.\n\n**Dynamic Imports with `next/dynamic`:**\nHeavy components (charts, rich-text editors, maps) are loaded lazily **only when rendered**, shrinking the initial page bundle and speeding up First Load.\n\n```tsx\nimport dynamic from \"next/dynamic\";\n\nconst HeavyChart = dynamic(() => import(\"@/components/HeavyChart\"), {\n  loading: () => <p>Loading chart...</p>,\n});\n\nexport default function Analytics() {\n  return <HeavyChart />;\n}\n```"
            },
            {
              "id": "njs-sp-4c",
              "label": "Q.4 (c)",
              "marks": 6,
              "question": "What are Server Actions? Explain with examples how Server Actions are used to create, update and delete data, how they return success and error results, and the difference between expected errors and unexpected errors.",
              "answer": "### Server Actions for CRUD & Error Handling\n\n**Server Actions** (`\"use server\"`) are server-only async functions called directly from forms or Client Components to perform database mutations securely.\n\n### 1. Create, Update, and Delete Examples\n```ts\n// app/actions/todoActions.ts\n\"use server\";\nimport { revalidatePath } from \"next/cache\";\n\nexport async function createTodo(prev: any, formData: FormData) {\n  const title = String(formData.get(\"title\") || \"\").trim();\n  if (!title) return { success: false, error: \"Title is required\" }; // Expected error\n  await db.todos.create({ title });\n  revalidatePath(\"/todos\");\n  return { success: true, message: \"Todo created!\" };\n}\n\nexport async function updateTodo(id: string, title: string) {\n  await db.todos.update(id, { title });\n  revalidatePath(\"/todos\");\n  return { success: true };\n}\n\nexport async function deleteTodo(id: string) {\n  await db.todos.delete(id);\n  revalidatePath(\"/todos\");\n  return { success: true };\n}\n```\n\n### 2. Returning Success & Error Results (`useActionState`)\nClient Components use `useActionState(createTodo, initialState)` to read `{ success, error, message }` and `isPending` cleanly without crashes.\n\n### 3. Expected Errors vs. Unexpected Errors\n- **Expected Errors:** Normal validation or business errors (empty field, duplicate email). **Return** them as plain objects (`{ error: \"...\" }`) so the form shows them inline.\n- **Unexpected Errors:** Crashes like database down or bugs. **Do not catch-and-hide**—let them **throw** so `error.tsx` catches them and shows a safe recovery UI."
            },
            {
              "id": "njs-sp-4c-or",
              "label": "Q.4 (c) [OR]",
              "marks": 6,
              "isOrOption": true,
              "question": "Explain the recommended backend folder structure of a Next.js application with a suitable diagram. Also explain, with examples, how a Route Handler reads route parameters, query parameters and the request body.",
              "answer": "### Recommended Backend Structure in Next.js\n\n```text\nsrc/\n├── app/api/\n│   └── products/\n│       ├── route.ts            # Thin HTTP layer (GET all, POST create)\n│       └── [id]/route.ts       # Thin HTTP layer (GET one, PATCH, DELETE)\n├── lib/\n│   ├── db.ts                   # Database connection\n│   ├── validations/product.ts  # Zod schemas\n│   └── services/productService.ts # Business logic & DB queries\n```\nKeeping `route.ts` thin (parsing request, calling `service`, returning `NextResponse.json`) keeps backend logic clean and reusable across both Route Handlers and Server Actions.\n\n### Reading Route Params, Query Params & Body in `route.ts`\n\n```ts\n// app/api/products/[id]/route.ts\nimport { NextRequest, NextResponse } from \"next/server\";\n\nexport async function PATCH(\n  req: NextRequest,\n  { params }: { params: Promise<{ id: string }> }\n) {\n  // 1. Route Parameter: /api/products/42\n  const { id } = await params;\n\n  // 2. Query Parameter: /api/products/42?notify=true\n  const notify = req.nextUrl.searchParams.get(\"notify\");\n\n  // 3. Request Body (JSON)\n  const body = await req.json();\n\n  return NextResponse.json({ id, notify, updated: body }, { status: 200 });\n}\n```"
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
              "answer": "- **`app/sitemap.ts`:** Generates `/sitemap.xml`, listing all public URLs so search engines (Google) can discover and index pages quickly.\n  ```ts\n  import type { MetadataRoute } from \"next\";\n  export default function sitemap(): MetadataRoute.Sitemap {\n    return [{ url: \"https://example.com/\", lastModified: new Date() }];\n  }\n  ```\n- **`app/robots.ts`:** Generates `/robots.txt`, telling search crawlers which routes are allowed (`allow`) and which private routes to skip (`disallow`).\n  ```ts\n  import type { MetadataRoute } from \"next\";\n  export default function robots(): MetadataRoute.Robots {\n    return { rules: { userAgent: \"*\", allow: \"/\", disallow: \"/admin/\" } };\n  }\n  ```"
            },
            {
              "id": "njs-sp-5b",
              "label": "Q.5 (b)",
              "marks": 3,
              "question": "What is proxy.ts in Next.js 16? Explain how it can redirect users who are not logged in to the login page, with an example. Why should a proxy be kept lightweight?",
              "answer": "**Auth Redirect Example in `proxy.ts`:**\n```ts\nimport { NextResponse } from \"next/server\";\nimport type { NextRequest } from \"next/server\";\n\nexport function proxy(request: NextRequest) {\n  const token = request.cookies.get(\"session\")?.value;\n  if (!token) {\n    return NextResponse.redirect(new URL(\"/login\", request.url));\n  }\n  return NextResponse.next();\n}\n\nexport const config = { matcher: [\"/dashboard/:path*\"] };\n```\n\n**Why `proxy.ts` Should Be Kept Lightweight:**\n- It runs on **every matching request** before rendering starts.\n- Heavy database queries or slow API calls inside `proxy.ts` add latency to every single page navigation."
            },
            {
              "id": "njs-sp-5c",
              "label": "Q.5 (c)",
              "marks": 6,
              "question": "How can different sections of a website, such as the public pages, the user dashboard and the admin panel, use different layouts in Next.js? Explain with a suitable folder structure and examples.",
              "answer": "### Different Layouts for Different Sections Using Route Groups\n\nUsing **Route Groups `(group)`** lets each section of a website have its own completely different layout **without changing the URL**:\n\n```text\napp/\n├── layout.tsx                  # Minimal Root Layout (<html>, <body>, global CSS)\n├── (public)/\n│   ├── layout.tsx              # Public Navbar + Footer\n│   ├── page.tsx                --> /\n│   └── about/page.tsx          --> /about\n├── (dashboard)/\n│   ├── layout.tsx              # User Sidebar + Header\n│   └── dashboard/page.tsx      --> /dashboard\n└── (admin)/\n    ├── layout.tsx              # Admin Dark Topbar + Admin Sidebar\n    └── admin/users/page.tsx    --> /admin/users\n```\n\n### Example Code\n**1. Root Layout (`app/layout.tsx`):**\n```tsx\nexport default function RootLayout({ children }: { children: React.ReactNode }) {\n  return (\n    <html lang=\"en\">\n      <body>{children}</body>\n    </html>\n  );\n}\n```\n\n**2. Public Layout (`app/(public)/layout.tsx`):**\n```tsx\nexport default function PublicLayout({ children }: { children: React.ReactNode }) {\n  return (\n    <>\n      <nav>Public Store Navbar</nav>\n      <main>{children}</main>\n      <footer>Public Footer</footer>\n    </>\n  );\n}\n```\n\n**3. Admin Layout (`app/(admin)/layout.tsx`):**\n```tsx\nexport default function AdminLayout({ children }: { children: React.ReactNode }) {\n  return (\n    <div className=\"flex\">\n      <aside>Admin Sidebar (Users, Orders)</aside>\n      <main className=\"flex-1\">{children}</main>\n    </div>\n  );\n}\n```"
            },
            {
              "id": "njs-sp-5c-or",
              "label": "Q.5 (c) [OR]",
              "marks": 6,
              "isOrOption": true,
              "question": "Compare the Pages Router and the App Router with a folder structure of each. Explain the special files used in each router, and when each router should be used.",
              "answer": "### App Router vs. Pages Router Folder Structures\n\n```text\nAPP ROUTER (Modern — Next.js 13–16)       PAGES ROUTER (Legacy)\napp/                                      pages/\n├── layout.tsx   (Root layout)            ├── _app.tsx       (Global wrapper)\n├── page.tsx     (/)                      ├── _document.tsx  (Custom <html>/<body>)\n├── loading.tsx  (Loading UI)             ├── 404.tsx        (404 page)\n├── error.tsx    (Error UI)               ├── index.tsx      (/)\n├── not-found.tsx                         ├── about.tsx      (/about)\n├── about/page.tsx (/about)               ├── blog/[id].tsx  (/blog/1)\n├── blog/[id]/page.tsx                    └── api/\n└── api/posts/route.ts                        └── posts.ts   (/api/posts)\n```\n\n### Special Files Comparison\n\n| Purpose | App Router (`app/`) | Pages Router (`pages/`) |\n|---|---|---|\n| **Route UI** | `page.tsx` inside a folder | Any `.tsx` file (`about.tsx`) |\n| **Shared Wrapper** | `layout.tsx` (supports nested layouts) | `_app.tsx` (single global wrapper only) |\n| **HTML Shell** | Inside root `layout.tsx` | `_document.tsx` |\n| **404 Page** | `not-found.tsx` | `404.tsx` |\n| **Loading & Error** | `loading.tsx`, `error.tsx` | Handled manually in components |\n| **Backend API** | `route.ts` (`GET`, `POST` exports) | `pages/api/*.ts` (`req, res` handler) |\n\n### Key Differences & When to Use Each\n- **App Router (Recommended for all new projects):** Uses **React Server Components** by default, supports nested layouts, streaming with `<Suspense>`, Server Actions, and fine-grained caching.\n- **Pages Router:** Older `getServerSideProps` / `getStaticProps` model. Use only when maintaining an existing legacy Next.js project."
            }
          ]
        }
      ]
    }
  ],
  "syllabusMarkdown": "# Next.js — Syllabus Overview\n\nA quick overview of all 20 topics in the Next.js course: what each topic covers.\n\n**Framework version:** Next.js 16 (App Router), React 19, TypeScript\n\n---\n\n## Part 1 — Foundations\n\n### 01. Introduction to Next.js\n- What Next.js is; library vs framework\n- React vs Next.js; problems with a traditional React SPA\n- Key features: file-based routing, rendering strategies, Server/Client Components, API routes, built-in optimizations, SEO, loading/error UI, TypeScript support\n- When to use Next.js\n\n### 02. Project Setup & Structure\n- Pages Router vs App Router — comparison and when to use each\n- Creating a project with `create-next-app`\n- App Router structure: `page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`\n- Pages Router structure: `pages/api`, `_app.tsx`, `_document.tsx`, `404.tsx`\n- `src/`, `components/`, `lib/`, `hooks/`, `public/`\n- Configuration files: `next.config.ts`, `package.json`\n\n### 03. Routing and Navigation\n- File-based routing: static, nested and dynamic routes\n- Catch-all `[...slug]` and optional catch-all `[[...slug]]` routes\n- Route groups `(group)`\n- Navigation with `<Link>` and programmatic navigation (`useRouter`, `redirect`)\n\n### 04. Layouts\n- Root layout and shared UI\n- Nested layouts and layout hierarchy\n- Layout persistence (state kept between navigations)\n- Different layouts for different sections; best practices\n\n---\n\n## Part 2 — Rendering & Data\n\n### 05. Server & Client Components\n- Server Components (default) and Client Components\n- The `\"use client\"` and `\"use server\"` directives\n- Using Server and Client Components together\n- Passing data and `children` to Client Components\n- Server vs Client Components comparison; best practices\n\n### 06. Data Fetching & UI States\n- Server-side vs client-side data fetching\n- Loading states: `loading.tsx` and `<Suspense>`\n- Error handling: `error.tsx`, error boundaries, `reset()`\n- Not found: `not-found.tsx` and `notFound()`\n- Parallel fetching; keeping secrets on the server\n\n### 07. Rendering\n- Static rendering vs dynamic rendering\n- CSR, SSR, SSG and ISR — how each works in the App Router\n- `generateStaticParams` for dynamic routes\n- Choosing a rendering strategy\n- Rendering, SEO and performance\n\n### 08. Caching & Revalidation\n- Caching layers: Data Cache, Full Route Cache, Client Router Cache, Request Memoization\n- Fetch cache options\n- Time-based revalidation with `revalidate`\n- On-demand revalidation with `revalidatePath()` and `revalidateTag()`\n- Common caching mistakes; best practices\n\n---\n\n## Part 3 — Forms & Backend\n\n### 09. Forms & Validation\n- HTML forms and form handling\n- Client-side vs server-side validation; HTML validation attributes\n- Form errors and submission states\n- Schema validation with Zod\n- React Hook Form, and React Hook Form with Zod\n- Form accessibility\n\n### 10. Server Actions\n- What Server Actions are; the `\"use server\"` directive\n- Using a Server Action with a form; server-side mutations\n- Validation, authentication and authorization inside actions\n- Returning errors and results; `useActionState`\n- Revalidating and redirecting after a mutation\n- Server Actions vs Route Handlers\n\n### 11. Backend & API Route Handlers\n- Backend APIs in Next.js\n- Route Handlers (`route.ts`) in the App Router; API routes in the Pages Router\n- Server Actions vs Route Handlers — when to use which\n- Recommended backend structure\n\n### 12. Database: MongoDB & Mongoose\n- Installing Mongoose and configuring MongoDB\n- A reusable, cached database connection\n- Mongoose schemas and models\n- Using Mongoose in Route Handlers and Server Actions\n\n---\n\n## Part 4 — Auth & State\n\n### 13. Authentication & Authorization\n- Authentication approaches; cookies and secure cookie options\n- Auth.js (NextAuth)\n- Storing user data in MongoDB\n- Protecting pages and server-side operations\n- Authorization (roles) and where it must be enforced\n- Common security practices\n\n### 14. State Management\n- Local state vs server state vs global client state\n- TanStack Query — basic introduction\n- Zustand; Zustand vs Redux Toolkit\n- Common mistakes\n\n---\n\n## Part 5 — Advanced & Production\n\n### 15. Advanced Routing *(MCQs only in theory exam)*\n- Parallel routes (`@slot`, `default.tsx`)\n- Intercepting routes and modal routing\n- Real-world use cases; common mistakes\n\n### 16. Images, Fonts & Performance\n- Why performance matters\n- `next/image` and `next/font`\n- Code splitting, bundle size and dynamic imports\n- Avoiding unnecessary Client Components; performance checklist\n\n### 17. SEO & Metadata\n- Public vs private pages\n- Metadata API: `metadata` object and `generateMetadata()`\n- Open Graph and Twitter metadata; canonical URLs\n- `sitemap.ts` and `robots.ts`\n- Semantic HTML and structured data (JSON-LD)\n- Common SEO mistakes; SEO checklist\n\n### 18. Proxy & Request Interception\n- What `proxy.ts` is (formerly `middleware.ts`) and why to use it\n- Proxy vs Route Handler; redirect vs rewrite\n- Authentication-related redirects\n- The `matcher` config; keeping proxy lightweight\n\n### 19. Logging & Monitoring *(not in theory exam)*\n- Logging; error handling vs error monitoring\n- Production error monitoring and instrumentation\n- Request tracking and correlation IDs\n- Performance monitoring and Core Web Vitals\n- Health checks and availability monitoring\n\n### 20. Full-Stack Application Architecture *(not in theory exam)*\n- Project structure, naming conventions and code organization\n- Service layer, data-access layer and repository pattern\n- Validation and error handling across layers\n- Feature-based organization; shared code\n- Environment variables and server-only configuration\n- Common architectural mistakes\n\n---"
};
