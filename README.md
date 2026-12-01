# ITE Media 2.0

A bilingual, theme-aware frontend concept for ITE Media built with Next.js App Router, React, TypeScript, Tailwind CSS, Motion for React, and Lucide icons.

## Windows setup

Requires Node.js 20 or later and npm. Tested against Node.js 24.14.0.

```powershell
npm install
npm run dev
```

Open `http://localhost:3000`. The root redirects to `/en`; Arabic is available at `/ar`.

```powershell
npm run lint
npm run typecheck
npm run build
npm start
```

## Architecture

- `src/app`: localized App Router pages and metadata.
- `src/components`: reusable navigation, sections, and motion effects.
- `src/content/site.ts`: localized site and service content with stable service slugs.
- `src/content/service-model.ts` and `src/data/services.ts`: service content contract and replaceable local adapter.
- `src/content/portfolio-model.ts`: project and media types, including localized text, services, publication state, ordering, and SEO.
- `src/content/portfolio-data.ts`: local presentation concepts. Each project exists once and can belong to multiple services.
- `src/data/portfolio.ts`: replaceable repository interface implementation for listing, service galleries, and detail lookup.
- `src/lib/portfolio-filter.ts`: pure filtering and display ordering shared by server and client.
- `src/components/PortfolioGallery.tsx` and `ProjectVisual.tsx`: reusable gallery, filters, and media presentation.
- `src/app/globals.css`: semantic theme tokens and responsive styling.
- `public/logo-ite.png`: original supplied logo, copied without modification.

The routes cover home, about, services and each of seven service details, work overview and seven concept detail pages, contact, and 404. Theme choice persists in local storage, with system preference on first visit. Locale switching retains the current route and any portfolio filter. Motion follows reduced motion preference, and the hero glow uses a static fallback on touch devices. The Services menu lists all seven services and an overview link, with hover, click, keyboard, and mobile accordion behavior.

Each service page derives a gallery from project `serviceIds`; projects with multiple services appear in every relevant gallery without duplicate records. The Work page supports shareable `?service=<service-slug>` filters and browser history. Project media supports images, videos, and illustration placeholders; optional client, year, and external links render only when present.

## Content and asset status

The existing site at `https://itemedia.net/en/` and its Arabic page could not be accessed during development or refinement. The supplied briefs specify the brand message, six original service names, and Web Development as a seventh service; the supplied logo is the only company asset available here. The Web Development capability list is labeled as proposed content awaiting company approval. Seven concept projects and their visual compositions are clearly labeled **editorial previews, not client work**. They are placeholders with no client names, claims, or outcomes. No testimonials, metrics, or contact details have been invented. Contact fields are disabled and explicitly marked as a demonstration; messages are not sent.

Before production, replace concept work with approved project images and case study copy, confirm company descriptions and contact details, connect the form to a real service, and review all translations with a native Arabic editor.

## Future dashboard integration

The frontend consumes `PortfolioRepository` and `ServiceRepository` contracts. Replace the local adapters in `src/data` with API-backed implementations returning the same shapes; the page and gallery components do not need to change. A dashboard can create and edit projects, assign multiple `serviceIds`, upload image/video media to storage and return media URLs, edit English and Arabic fields, set `featured`, reorder with `displayOrder`, manage SEO and external URLs, and publish or unpublish with `publicationStatus`. The frontend only lists published projects. Keep drafts in the API for editors. Stable service slugs in `site.ts` serve as project associations; the service adapter can supply updated names and descriptions. No dashboard, API, database, authentication, or media storage is implemented here.

No backend, dashboard, analytics, deployment, or remote push is included.


## Arabic font
The supplied font/AGCRegular.ttf metadata identifies it as Noor Regular, weight 400, copyright 29Letters / 29LT (2013). Its embedded license limits copying and redistribution and does not establish a web embedding grant. The local frontend loads this exact supplied file through next/font/local for review; obtain written web embedding permission from 29LT before public deployment. The original file is retained in font/. No Medium or Bold files were supplied; Arabic uses the Regular face without synthesized bold.


