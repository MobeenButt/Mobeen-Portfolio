# Mobeen Butt — Developer Portfolio

[Portfolio](https://mobeenbutt.dev/) · [GitHub](https://github.com/MobeenButt) · [LinkedIn](https://www.linkedin.com/in/mobeen-butt/) · [Email](mailto:mobeen914butt@gmail.com)

A responsive React and TypeScript portfolio built with Vite. The default dark theme uses deep navy and soft ice blue. Visitors can switch to a light theme, and the site remembers their choice locally.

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
| `/` | Introduction, featured projects, biography, skills, experience and certifications |
| `/projects/` | Searchable project cards, category filters, project details and a public repository index |
| `/contact/` | Contact details, local time in Lahore, social profiles and an email draft form |

Use Ctrl+K or Cmd+K to open quick navigation. Escape closes the menu or project details. The interface follows the visitor’s reduced-motion setting.

The contact form validates the fields and opens a draft in the visitor’s email app using `mailto:`. The visitor sends the message there. The site has no mail server and stores no form submissions. An inquiry from a private project passes its project ID in the URL to prefill the subject.

## Content updates

- Edit [profile.ts](src/content/profile.ts) for the biography, contact information, location, availability and social links.
- Edit [projects.ts](src/content/projects.ts) for project descriptions, technical details and stacks. Set `featured: true` to include a project on the homepage. Set `repo` to a public GitHub repository name or omit it for a private project. All descriptions are visible to visitors, including summaries of private work.
- Place each conceptual cover in [public/images](public/images) using the project ID as its filename. SVG is the default. Set `imageFormat` to `webp` for WebP covers.
- Keep additional public repositories in [repositories.ts](src/content/repositories.ts). The index lists their names and primary languages or fork status.
- Maintain [skills](src/content/skills.ts), [experience](src/content/experience.ts), [certifications](src/content/certifications.ts) and [navigation](src/content/nav.ts) in their respective files.
- Adjust theme tokens, typography, component styles and responsive breakpoints in [index.css](src/index.css). The browser loads Inter from the bundled Fontsource package.

## Deployment

Publish the contents of `dist/` at the domain root. Vite creates separate HTML entry points for the homepage, project gallery and contact page. A static host with directory indexes can serve them directly.

When changing domains, update the HTML metadata, [sitemap](public/sitemap.xml) and [robots.txt](public/robots.txt).

## License

This repository is a personal portfolio project. Contact the author before reusing its branding, personal information or portfolio content.
