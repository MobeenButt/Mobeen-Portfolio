# Mobeen Butt — Developer Portfolio

[Portfolio](https://mobeenbutt-portfolio.vercel.app/) · [GitHub](https://github.com/MobeenButt) · [LinkedIn](https://www.linkedin.com/in/mobeen-butt/) · [Email](mailto:mobeen914butt@gmail.com)

A responsive React and TypeScript portfolio built with Vite. The default dark theme combines a near-black background, a soft orange and violet glow, off-white controls and sky-blue links. Visitors can switch to a light theme, and the site remembers their choice locally.

## Local development

With Node.js 22.13 or newer installed, run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. Use `npm run lint` for ESLint, `npm run build` to type-check and build all three pages, and `npm run preview` to inspect the static build.

## Pages

| Path | Contents |
| --- | --- |
| `/` | Home, About, Skills, Experience, Projects, Certifications and Services |
| `/projects/` | Searchable project cards with category filters and project details. Additional projects appear first. |
| `/contact/` | Contact details, local time in Lahore, social profiles and a contact form |

Use Ctrl+K or Cmd+K to open quick navigation. Escape closes the menu or project details. The 3D pointer follows mouse movement on desktops. Touch devices, text input, forced colors and reduced-motion settings use native controls.

Create a Web3Forms access key for mobeen914butt@gmail.com and set VITE_WEB3FORMS_ACCESS_KEY in Vercel before building. Redeploy after changes. This key is public in the browser. Without it, the page shows an email link. An inquiry from a private project passes its project ID in the URL to prefill the subject.

## Content updates

- Edit [profile.ts](src/content/profile.ts) for the biography, contact information, location, availability and social links.
- Edit [services.ts](src/content/services.ts) to update the service cards. Each card links to the contact form with its title as the editable subject.
- Edit [projects.ts](src/content/projects.ts) for project descriptions, technical details and stacks. Set `featured: true` to include a project on the homepage. Set `sourceUrl` to a public GitHub or GitLab URL or omit it for a private project. All descriptions are visible to visitors, including summaries of private work.
- Place each conceptual cover in [public/images/projects](public/images/projects) using the project ID as its filename. SVG is the default. Set `imageFormat` to `webp` for WebP covers.
- [Profile](public/images/profile) and [brand](public/images/brand) graphics are separate from project covers. [Artwork notes](docs/artwork/README.md) include the image prompts and previous assets.
- Maintain [skills](src/content/skills.ts), [experience](src/content/experience.ts), [certifications](src/content/certifications.ts) and [navigation](src/content/nav.ts) in their respective files.
- Adjust theme tokens, typography, component styles and responsive breakpoints in [index.css](src/index.css). The browser loads Inter from the bundled Fontsource package.

## Deployment

Publish the contents of `dist/` at the domain root. Vite creates separate HTML entry points for the homepage, project gallery and contact page. A static host with directory indexes can serve them directly.

When changing domains, update the canonical links and metadata in all three HTML files, the [sitemap](public/sitemap.xml), [robots.txt](public/robots.txt), the [portfolio project link](src/content/projects.ts) and the link at the top of this README.

## License

This repository is a personal portfolio project. Contact the author before reusing its branding, personal information or portfolio content.
