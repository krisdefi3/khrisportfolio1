# Web3 Professional Resume

An interactive Web3 resume and portfolio site built with TanStack Start and deployed on Netlify. It showcases services, work experience, and credentials for a Web3 professional offering marketing, token launch strategy, community management, Telegram stickers, meme creation, token listing, and smart contract development.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start (SSR) |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| UI Components | Radix UI + shadcn-style components |
| Content | Content Collections (type-safe markdown) |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Running Locally

```bash
# Install dependencies
npm install

# Start dev server (with Netlify feature emulation)
netlify dev

# Or plain Vite dev server
npm run dev
```

The dev server runs at `http://localhost:8888` (Netlify CLI) or `http://localhost:3000` (Vite).

## Project Structure

```
content/
  jobs/          # Work experience markdown files
  education/     # Education/certification markdown files
src/
  routes/        # File-based routes (TanStack Router)
  components/    # React components
  lib/           # Utilities and hooks
public/          # Static assets
```

## Customization

- **Personal info**: Edit `src/routes/index.tsx` — update the "About Me" copy and contact links.
- **Work experience**: Add/edit files in `content/jobs/` (frontmatter + markdown body).
- **Education**: Add/edit files in `content/education/`.
- **Services**: Edit the `SERVICES` array in `src/routes/index.tsx`.
- **Headshot**: Replace `public/headshot-on-white.jpg`.
