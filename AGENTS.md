<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project Folder Structure & Standardization Rules

Follow this feature-based Next.js App Router architecture for every page and feature in this repository:

### 1. Separation of Concerns (4 Layers)
For any feature/route `<feature>` (e.g., `home`, `about`, `diaries`, `notebooks`, `gifts`):

1. **Routing Layer (`src/app/<feature>/`)**
   - Contains **only** Next.js App Router route files (`page.tsx`, `layout.tsx`, `loading.tsx`, etc.).
   - **Never** place `components/` or `data/` folders inside `src/app/<feature>/`.
   - `page.tsx` exports `metadata` and composes section components imported from `@/components/<feature>`.

2. **UI Component Layer (`src/components/<feature>/`)**
   - Contains all feature-specific React components in `PascalCase.tsx` (e.g., `NotebooksBanner.tsx`, `NotebookRangesSection.tsx`).
   - Must include a barrel file `index.ts` re-exporting all components (`export * from "./ComponentName";`).
   - Shared UI primitives belong in `src/components/ui/`, and global layout components (`navbar.tsx`, `footer.tsx`) live directly in `src/components/`.

3. **Data & Types Layer (`src/data/<feature>/`)**
   - Contains typed content configurations and interfaces in `camelCase.ts` (e.g., `notebooksBanner.ts`, `notebookRanges.ts`).
   - Must include a barrel file `index.ts` re-exporting all data modules (`export * from "./fileName";`).
   - Components import content via `@/data/<feature>`, keeping copy/config separate from JSX.

4. **Static Assets (`public/images/<feature>/`)**
   - Store feature images under `public/images/<feature>/`.
   - Always use **lowercase kebab-case filenames with no spaces** (e.g., `notebooks-banner.webp`, `finegrain-notebook.webp`).

### 2. Design & Code Standards
- **Theme Palette:** Cream `#FAF6F1`, White `#FFFFFF`, Charcoal text `#4A413C`, Chestnut accent `#714236`, Warm sand border `#CCB499`, Navy CTA buttons `bg-[#191e38] hover:bg-[#111528] text-white`.
- **No Duplicate Section Logic:** When multiple items share the same layout (such as diary or notebook ranges), extract one reusable data-driven section component instead of duplicating JSX files.
- **Verify Builds:** Run `npm run build` after structural or component changes to confirm 0 TypeScript/Next.js errors.

