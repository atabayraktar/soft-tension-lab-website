# Soft Tension Lab

Website for Soft Tension Lab, an independent creative studio working where art, design and culture meet.

**Live:** https://softtensionlab.com

## What's in it

- Bold, playful design with a looping hero video and a custom cursor
- Text that topples and piles up with real physics (Matter.js)
- Scramble text, marquees, glass cards and a glass scrollbar
- Work showcase grid and a logo wall of past clients
- Team portraits that open into a modal
- Services, shop page, contact form and a "notify me" form
- Tuned for iOS Safari: bar colours follow the page, smooth touch scrolling
- SEO: Organization structured data, sitemap, `llms.txt` and generated OG images

## Tech stack

| | |
|---|---|
| Framework | Next.js 15 (Pages Router), React 19 |
| Styling | Sass (SCSS) |
| Motion | Matter.js, Lenis |
| Hosting | Static export |
| Tooling | Claude Code |

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static output: out/
npm run images   # optimise images
npm run og       # render OG images
```

Pages live in `src/pages/`, components in `src/components/`, site settings in `src/lib/site.js`.
