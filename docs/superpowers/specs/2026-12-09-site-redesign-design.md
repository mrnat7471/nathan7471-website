# nathanpowell.uk redesign

Date: 2026-12-09 · Status: draft for Nathan's approval

## Intent

nathanpowell.uk exists to win client work. Visitors are business owners and managers, mostly non-technical, with a problem they think software could fix. They hire **Nathan personally**: he builds the software and looks after it afterwards. Contracts and invoicing go through **Omnibyte Technologies Limited**, the company he owns and runs.

The site should feel homely. A visitor should leave feeling they've met Nathan and would be comfortable ringing him. That warmth is the sales pitch: Nathan's pitch is that he turns up, understands the business, and builds for the people who'll actually use the software. A cheap offshore developer who never sees the business can't offer that.

Today the site is a lightly edited copy of a widely used open-source portfolio template: fade-in text, a floating dock, "Check out my work" pills, CV-style writing ("passionate", "cutting-edge"). It reads as generic and AI-made, and it reads as a CV, not an invitation to work together.

## Goals

- **Make the personal side impossible to miss:** a real photo up front, plain first-person writing, a "Life lately" section with travel photos, and his boyfriend and family mentioned naturally.
- **Put the pitch in plain English:** "I build software for businesses I actually understand", plus three steps: I come and see you → I build it around your team → I stick around.
- **Prove it with one strong story:** Checkalytics × NHS Milton Keynes Urgent Care Service as a before / what I did / now.
- **Keep the CV, but lower down:** a compact timeline and the PDF download.
- **Make getting in touch easy and low-pressure:** book a call on Cal.com, or email.

## Non-goals

- No blog. The existing blog code has no route behind it and will be removed.
- No contact form, no backend, no CMS. Content stays in a TypeScript data file.
- No dark mode.
- No prices on the site. Pricing is discussed on the call.
- No multi-page site. It's one long page.

## Anti-goals (it fails if…)

- It still looks like a template, a SaaS landing page or "AI designed": gradient blobs, bento grids, glowing cards, fade-in on every line, pill badges with tech logos.
- It reads like a CV or a skills list. Tech stacks must not lead anywhere.
- It turns twee. The handwriting font is for captions and the sign-off only. Everything a client actually needs to read is clean and professional enough for an NHS manager.
- It names India or any country when comparing against cheap offshore developers.
- It publishes Nathan's phone number.

## Constraints

- **Stay on the existing stack:** Next.js 14 (app router), Tailwind 3, TypeScript. It's hosted with `next start -p 4060`, and that must keep working unchanged.
- **Domain:** `https://nathanpowell.uk` (the `DATA.url` value). Keep the existing metadata/OG setup, with new description text.
- **`public/Nathan-Powell-CV.pdf` stays at the same path,** because it's linked from elsewhere.
- **NHS:** the client's name, "NHS Milton Keynes Urgent Care Service" (MKUCS), may be used. Nathan confirmed permission. Use **text only, no NHS logo or NHS brand styling.**
- **Accessibility:** alt text on every photo, real contrast (terracotta on cream must pass AA for the button text; darken it if needed), works with keyboard, honours `prefers-reduced-motion`.
- **Mobile first.** Most clients will see it on a phone from a link. The hero stacks: text, then the photo.

## Approaches considered

1. **Rebuild inside the existing Next.js project (chosen).** Keep Next.js, Tailwind, the PDF and the hosting. Remove the template parts (magicui, shadcn components, framer-motion, next-themes, blog/markdown packages) and build one new page. This means the least disruption, and the repo ends up smaller.
2. **A fresh static site (plain HTML/Astro).** Lighter, but it changes the hosting for no benefit visitors would notice. Rejected.
3. **Restyle the existing components.** Rejected: those components are why it looks like a template.

## Visual direction: "Postcard" (chosen from mockups)

- **Background:** warm cream paper (`#f6efe4`), dark-brown text (`#3a2a22`), terracotta accent (`#b5552f`) taken from the tablecloth in the hero photo. The builder may tune values for contrast.
- **Type:** **Fraunces** (headings), **Inter** (body), **Caveat** (handwritten captions and sign-off only). Load them with `next/font/google`.
- **Photos as keepsakes:** white Polaroid frames, slight rotations (±2–3°), soft shadow, handwritten caption under each. The hero Polaroid has a strip of "tape".
- **Movement:** almost none. At most, a Polaroid straightens slightly on hover, and that's switched off under reduced motion.
- Reference mockups (gitignored, local only): `.superpowers/brainstorm/*/content/visual-direction.html` (option A) and `page-flow.html`.

## Page structure (one page, in this order)

1. **Hello (hero).** Headline: *"I build software for businesses I **actually understand**."* Subline: *"I'm Nathan — I come and see how you work, build what your team really needs, and stick around to look after it."* Primary button: **Book a 20-min chat →** (Cal.com). Photo: Turkey dinner, as a Polaroid captioned *"dinner in Turkey"*, cropped to remove the neon "Talk of the Town" sign on the right.
2. **How I work.** Three steps:
   - **I come and see you.** Meet the people who'll use it, watch how the work really gets done.
   - **I build it around them.** Not around a spec sheet.
   - **I stick around.** Fixes, updates, new ideas. Some clients have been with me since 2021.

   Include one positive line on the offshore point, e.g. *"You can find someone cheaper. You won't find someone who's stood in your reception and talked to your staff."*
3. **The story: Checkalytics × NHS Milton Keynes Urgent Care Service.** Headline: *From "we'll find out at the audit" to "we found out this morning."*
   - **Before:** problems only came to light during audits, sometimes weeks later. Forms slipped through the cracks.
   - **What I did:** visited the team in Milton Keynes several times and spoke with frontline staff, so the checklists fit their real shifts.
   - **Now:** a missed check triggers a notification to the right person straight away. Automatic reminders chase it. Management see everything in one place and deal with problems the same day, not at the next audit.

   Link to checkalytics.com. The photo slot shows no photo yet (Nathan has none to supply), so the layout must look complete without one.
4. **Other things I've built.** Short cards, each a one-to-two-line plain-English problem → outcome, and a link. No tech-stack badges:
   - **Kartify:** lap times and progress for karting drivers. Nathan's own company, Pole Position. kartify.live
   - **TrackSim:** job logging for truck-sim communities. **Link: tracksim.app** (the old data had the wrong URL).
   - **Prime Logistics Drivers Hub:** runs a community of 800+ drivers, looked after since 2021. primevtc.com
   - **Simulator Hits:** site, API and panel for an online radio station; consultancy since 2023. simulatorhits.com
   - **Mogul & DNA Financial Solutions:** finance platforms built while employed at Roco. Make it clear this was Roco's client work.
5. **Life lately.** Copy, roughly: *"Five countries this year. I'm rubbish at switching off, so the laptop usually comes too — a balcony with a sea view beats my desk at home. The best bits are the trips with my boyfriend and family."* Add a reassurance line: *"Wherever I am, you'll hear back from me."* Five Polaroids, in this order:
   - Poland: *"Kraków in the snow"*
   - Portugal: *"beach walks in Portugal"*
   - Turkey: *"paragliding over Ölüdeniz"*
   - Spain: *"with my boyfriend, on the way to Spain"*. Don't name him.
   - Malta: *"Valletta harbour"*
6. **The CV bit** ("the boring-but-useful bit"). Compact timeline: Pole Position (2025–now, Founder), Omnibyte (2022–now, Founder), Roco (2021–2025, Software Engineer), freelance (2020–2022). Education: BPP BSc (Hons) 2023–25, Estio 2021–23, Calderdale 2019–21. Link: **Download my CV (PDF)** → `/Nathan-Powell-CV.pdf`. One quiet line listing the main tools (Next.js, TypeScript, Python/Django, PostgreSQL) is allowed here and nowhere else.
7. **Let's chat.** Heading: *"Got something that isn't working?"* Text: *"Tell me about it over a 20-minute call. No pitch deck, no pressure."* Primary: **Book a call on Cal.com →**. Secondary: *"Or just email nathan@omnibyte.tech"*. Handwritten sign-off: *"— Nathan"*. Footnote: *"Contracts & invoicing via Omnibyte Technologies Limited."* Small links to GitHub, LinkedIn and X.

No top navbar. If the builder thinks one is needed, it's a slim text bar with "Work · Life · CV · Let's chat".

## Content and data decisions

- **Email:** `nathan@omnibyte.tech` everywhere. Remove `contact@omnibyte.tech`.
- **Remove:** the phone number, the YouTube entry (it points to the template author), `description`/`summary` CV prose, the skills list, `calculateAge`.
- **Cal.com link:** Nathan is setting it up. Use a single constant in the data file with a placeholder value. **Launch is blocked until it's real.**
- **Photos:** originals are in `.superpowers/photos/` (gitignored). Export web-sized JPEGs (about 1200px on the long edge, Poland converted from HEIC) into `public/photos/`, served with `next/image`. Strip EXIF/GPS metadata on export.
- **Meta description:** rewrite to match the hero (who Nathan is, what he does, Leeds-based).

## Code removal (expected)

Delete the components and packages used only by the template: `magicui/*`, `navbar`, `mode-toggle`, `theme-provider`, `project-card`, `resume-card`, `mdx`, `icons` (if unused), `ui/*` (if unused), `src/data/blog.ts`. Uninstall the packages that leaves unused, likely framer-motion, next-themes, radix packages, gray-matter, the remark/rehype/shiki/unified packages, react-markdown and @types/mdx. The builder should confirm with a grep before removing each. The server installs with **npm** (Nathan confirmed). Update `package-lock.json` and delete `pnpm-lock.yaml`. Before merging, check that `npm ci && npm run build` passes from a clean install. Clean the shadcn CSS variables out of `globals.css` and `tailwind.config.ts`.

## Delivery

- **Branch:** work on a feature branch (e.g. `redesign`). Nathan hasn't said whether a push to `main` deploys automatically, so assume it does. Nothing merges to `main` until the Cal.com URL is real and Nathan has approved the site running locally (`npm run dev`).
- **README:** replace the template's README (pnpm/Vercel) with a few lines: npm, `npm run build`, `npm start` on port 4060.

## Calls made by Claude (Nathan to check)

- No contact form, no dark mode, no navbar, no prices, blog removed, phone number removed.
- Offshore comparison worded positively, with no country named.
- Mogul/DNA shown together as Roco work.
- Boyfriend unnamed in captions.
- NHS named in text, no logo.
- Branch-first delivery, because the deploy trigger is unknown.

## Left to the builder

- Exact spacing, font sizes, Polaroid rotations and shadows.
- Whether the work cards in section 4 expand or link out.
- Small copy edits for rhythm, keeping Nathan's voice: first person, British spelling, plain words, no buzzwords.

## Open before launch

- Real Cal.com URL (Nathan).
- Nathan to approve the final copy on the running site.
