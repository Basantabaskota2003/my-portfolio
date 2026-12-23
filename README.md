# Basanta Baskota · Frontend portfolio

A static React and TypeScript site with Vite, Tailwind CSS, Motion, Lucide and React Icons. Fonts and screenshots are served locally. The site needs no secrets or database.

## Local setup

Use Node.js 24 and npm. On Windows, use npm.cmd if PowerShell blocks npm.ps1.

```sh
npm install
npm run dev -- --host 127.0.0.1
```

Open http://127.0.0.1:5173/. In a second terminal run `npm test` with Chrome installed. The smoke test assumes the original six projects and uses temporary browser-only fixtures for the empty sections. Update the assertions when changing the content. Run `npm run build` for type checking and production output, then `npm run preview` to review dist.

## Editing content

Edit [src/data/portfolio.ts](src/data/portfolio.ts). The [types](src/types/portfolio.ts) describe each record. Store media under public and write relative paths without public or a leading slash. Only configure files that exist. Use WebP or AVIF and remove private location metadata before publishing.

- Set profile.portrait to a transparent, centered cutout such as `images/profile/basanta.webp`. Leave space around the head and crop at the lower torso. Set aboutPhoto separately or it inherits portrait. Blank paths show the labeled BB illustration.
- Edit bio, quote, languages, interests and educationSummary. Fill email, phone, linkedin, instagram and facebook as needed. GitHub remains the default contact. Clipboard access needs HTTPS or localhost.
- Put a real PDF in public/documents and set resume to `documents/resume.pdf`. The download buttons then appear.
- Append photo records to photos. Each needs src and alt. Optional caption and category control the gallery. Suggested categories are Personal, Travel, College, Events, Achievements and Memories. The first eight photos appear immediately. The lightbox accepts arrows, swipes and Escape.
- Add entries to education and experience using title, organization, date, description and optional field or type. Use title for the qualification or position. Journey appears automatically.
- For achievements, use the same fields and optionally add image and verification for certificates.
- Add projects with a repository slug, name, description, tags, features and at least one image path. demo and challenge are optional. Filters derive from tags. Services reference projects by slug.
- Update index.html for changes to the public SEO title or description. The Person data reads from profile.

## Project sources

The six public repositories belong to [Basantabaskota2003](https://github.com/Basantabaskota2003?tab=repositories). Pharmacy, AstroPro and Student Management previews came from the published demos. AstroClone React, Let's Learn and Cortex Bot were captured locally. Only public entry screens are shown for authentication-based projects. No login or form submission is required to view these screenshots.

## Static hosting

Run `npm run build`. Deploy only the contents of dist. Vite's relative base supports repository subpaths.

- Vercel or Netlify — select Vite, set the build command to `npm run build` and output directory to `dist`.
- GitHub Pages — choose GitHub Actions in Pages settings. Use a Pages workflow with Node 24, run `npm ci` and `npm run build`, upload dist with actions/upload-pages-artifact, then deploy using actions/deploy-pages with Pages write and ID token write permissions.

## Before publishing

Supply the portrait, About and gallery images with captions, contact details, social URLs, resume, final biography, education, experience and any achievements or certificates you want public. Empty optional sections stay hidden. The gallery displays a coming-soon message until the first photo is added. Review all project links and confirm permission to publish the selected media.
