# Hafizuddin Sharif’s portfolio

The portfolio is a static Astro site. It uses TypeScript, Tailwind CSS, and a collection of MDX posts stored in this repository.

## Run locally

Use the Node.js version in `.nvmrc`, then install the project dependencies.

```sh
nvm use
npm ci
npm run dev
```

Run `npm run check` for Astro and TypeScript diagnostics, `npm run build` to build `dist/`, and `npm run preview` to preview that build.

## Publish a post

1. Add a file such as `src/content/blog/building-with-astro.mdx`. Its filename becomes the slug.
2. Add a title, description, and publication date. Write the post below the frontmatter.

   ```mdx
   ---
   title: "Building with Astro"
   description: "What I learned moving my portfolio to Astro."
   pubDate: "2026-12-24"
   ---

   Write your post here.
   ```

3. Preview it with `npm run dev`. Commit and push it to GitHub. A branch push can build a Cloudflare preview. When the post lands on `main`, Cloudflare publishes it to production.

The post appears at `/blog/building-with-astro/`. Astro updates the blog index and shows the three latest posts on the homepage.

## Cloudflare Pages settings

Import the GitHub repository into **Cloudflare Pages** using Git integration, and use these build settings.

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Root directory | Repository root |
| Build command | `npm run build` |
| Build output directory | `dist` |

Cloudflare reads `.nvmrc` for the Node.js version. The site uses `https://www.hafizuddinsharif.com` for canonical URLs. Set the optional `SITE_URL` build variable if deploying to a different primary domain.
