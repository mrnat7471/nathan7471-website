import { DATA } from "@/data/resume";
import Image, { type StaticImageData } from "next/image";
import { LoopVideo } from "./loop-video";

const bookUrl = DATA.calUrl || `mailto:${DATA.email}?subject=Let's%20have%20a%20chat`;
const tilts = ["-rotate-2", "rotate-2", "-rotate-1", "rotate-3", "-rotate-3"];

function Polaroid({
  photo,
  alt,
  caption,
  tilt,
  position,
  priority,
  sizes,
}: {
  photo: StaticImageData;
  alt: string;
  caption?: string;
  tilt: string;
  position?: string;
  priority?: boolean;
  sizes: string;
}) {
  return (
    <figure
      className={`relative bg-white p-2.5 ${caption ? "pb-3" : "pb-12"} shadow-[0_10px_24px_rgba(60,40,30,0.18)] motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:rotate-0 ${tilt}`}
    >
      <Image
        src={photo}
        alt={alt}
        sizes={sizes}
        priority={priority}
        placeholder="blur"
        className="aspect-[4/5] w-full object-cover"
        style={{ objectPosition: position }}
      />
      {caption && (
        <figcaption className="pt-2 text-center font-hand text-xl leading-tight">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

function Button({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="inline-block rounded-full bg-clay px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-clay"
    >
      {children}
    </a>
  );
}

const link =
  "text-clay underline decoration-1 underline-offset-4 hover:decoration-2";

// Media sits in the flow on phones, floats to the right of the story on wider screens
const float = "mt-6 md:absolute md:right-0 md:top-0 md:mt-0 md:w-56 md:group-last:static";

// Structured data so search engines and AI assistants know who Nathan is and what he offers
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${DATA.url}/#nathan`,
      name: DATA.name,
      url: DATA.url,
      image: `${DATA.url}/opengraph-image.jpg`,
      email: `mailto:${DATA.email}`,
      jobTitle: "Software developer",
      description: DATA.description,
      address: { "@type": "PostalAddress", addressLocality: "Leeds", addressCountry: "GB" },
      worksFor: { "@id": `${DATA.url}/#omnibyte` },
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "BPP University" },
        { "@type": "EducationalOrganization", name: "Calderdale College" },
      ],
      knowsAbout: ["Bespoke software", "Web applications", "Next.js", "TypeScript", "Python", "Django", "PostgreSQL"],
      sameAs: DATA.social.map((s) => s.href),
    },
    {
      "@type": "Organization",
      "@id": `${DATA.url}/#omnibyte`,
      name: DATA.company,
      url: "https://omnibyte.tech",
      founder: { "@id": `${DATA.url}/#nathan` },
    },
    {
      "@type": "ProfessionalService",
      name: `${DATA.name}, bespoke software`,
      url: DATA.url,
      description: DATA.description,
      provider: { "@id": `${DATA.url}/#nathan` },
      areaServed: { "@type": "Country", name: "United Kingdom" },
      address: { "@type": "PostalAddress", addressLocality: "Leeds", addressCountry: "GB" },
    },
    { "@type": "WebSite", name: DATA.name, url: DATA.url, inLanguage: "en-GB" },
  ],
};

export default function Page() {
  const { hero, story } = DATA;

  return (
    <main className="mx-auto max-w-5xl px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      {/* Hello */}
      <section className="grid items-center gap-12 py-16 md:grid-cols-[1.3fr_1fr] md:py-28">
        <div className="text-center md:text-left">
          <p className="rise font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
            Nathan Powell
          </p>
          <p className="rise mb-8 mt-1 text-base text-faint [animation-delay:80ms]">
            Software developer · Leeds, UK
          </p>
          <h1 className="rise [animation-delay:160ms] font-serif text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            I build software for businesses I{" "}
            <span className="text-clay">actually </span>
            <span className="relative inline-block text-clay">
              understand.
              <svg
                aria-hidden
                viewBox="0 0 300 20"
                preserveAspectRatio="none"
                className="scribble absolute -bottom-2 left-0 h-3 w-full text-clay/70"
              >
                <path
                  d="M3 13 C 60 4, 120 16, 180 8 S 270 6, 297 11"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  pathLength={1}
                />
              </svg>
            </span>
          </h1>
          <p className="rise mx-auto mt-6 max-w-lg text-lg md:mx-0 leading-relaxed text-soft [animation-delay:240ms]">
            I come and see how you work, build what your team
            really needs, and stick around to look after it.
          </p>
          <div className="rise mt-8 [animation-delay:320ms]">
            <Button href={bookUrl}>Book a 20-min chat →</Button>
          </div>
        </div>
        <div className="drop-in relative mx-auto w-full max-w-xs md:max-w-sm">
          <div
            aria-hidden
            className="absolute -top-3 left-1/2 z-10 h-6 w-24 -translate-x-1/2 -rotate-3 bg-[#e6c896]/70"
          />
          <p
            aria-hidden
            className="rise absolute -left-28 top-[33%] z-20 hidden -rotate-2 items-center font-hand text-2xl text-soft [animation-delay:1.2s] lg:flex"
          >
            that&apos;s me
            <svg viewBox="0 0 108 32" className="ml-1 h-8 w-28 overflow-visible">
              {/* paper-coloured halo keeps the arrow visible over the photo */}
              <path d="M2 8 C 30 0, 70 2, 104 24 M104 24 L 92 25 M104 24 L 100 12" fill="none" stroke="#f6efe4" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M2 8 C 30 0, 70 2, 104 24 M104 24 L 92 25 M104 24 L 100 12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </p>
          <Polaroid
            {...hero}
            tilt="rotate-3"
            priority
            sizes="(min-width: 768px) 384px, 320px"
          />
        </div>
      </section>

      {/* How I work */}
      <section id="how" className="reveal border-t border-dashed border-line py-16 md:py-20">
        <h2 className="font-serif text-3xl font-semibold">How I work</h2>
        <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
          {DATA.steps.map((step, i) => (
            <li key={step.title} className="border-t-2 border-clay/30 pt-5">
              <span className="font-hand text-4xl leading-none text-clay">{i + 1}.</span>
              <p className="mt-2 font-serif text-xl font-semibold">{step.title}</p>
              <p className="mt-2 leading-relaxed text-soft">{step.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 max-w-2xl font-serif text-xl italic leading-snug text-soft">
          You could hire someone cheaper. But they won&apos;t have met your
          team, seen how your business runs, or understood why you need it.
        </p>
      </section>

      {/* The story: sized to fit one laptop screen; stacks on phones */}
      <section id="work" className="reveal border-t border-dashed border-line py-16 md:py-12">
        <p className="text-sm text-faint">
          {story.product} × {story.client}
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight lg:text-[1.75rem]">
          From &ldquo;we&apos;ll find out at the audit&rdquo; to &ldquo;we found out this morning.&rdquo;
        </h2>

        <div className="mt-8 grid items-center gap-10 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1.15fr] lg:gap-8">
          {/* Before: a paper checklist with a missed box */}
          <figure>
            <p className="font-hand text-2xl text-clay">Before</p>
            <div className="relative mx-auto mt-3 max-w-[17rem] -rotate-2 rounded-md bg-[#fffdf7] px-6 pb-5 pt-8 shadow-[0_12px_28px_rgba(60,40,30,0.16)]">
              <div aria-hidden className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rounded-md bg-ink/80" />
              <p className="font-hand text-xl">Daily checks</p>
              <ul className="mt-2 space-y-1 font-hand text-lg text-biro">
                {["Emergency trolley", "Fridge temperatures", "Oxygen levels", "Controlled drugs count", "Room cleaned"].map(
                  (item, n) => (
                    <li key={item} className="flex items-center gap-2.5 border-b border-[#dbe5ef] pb-0.5">
                      <span className="grid size-4 place-items-center border border-biro/60 text-sm leading-none">
                        {n === 2 ? "" : "✓"}
                      </span>
                      <span className={n === 2 ? "relative" : ""}>
                        {item}
                        {n === 2 && (
                          <span
                            aria-hidden
                            className="absolute -inset-x-2.5 -inset-y-0.5 rotate-[-3deg] rounded-[50%] border-2 border-[#c0392b]/70"
                          />
                        )}
                      </span>
                    </li>
                  )
                )}
              </ul>
              <p className="mt-3 rotate-[-2deg] font-hand text-lg leading-tight text-[#c0392b]">
                missed&hellip; nobody knew until the audit, 3 weeks later
              </p>
            </div>
          </figure>

          {/* Now: notifications that arrive as you scroll */}
          <figure>
            <p className="font-hand text-2xl text-clay">Now</p>
            <div className="relative mx-auto mt-3 max-w-[15.5rem] rounded-[2rem] border-8 border-ink bg-[#ece3d6] px-2.5 pb-5 pt-8 shadow-[0_12px_28px_rgba(60,40,30,0.18)]">
              <div aria-hidden className="absolute left-1/2 top-2 h-3.5 w-16 -translate-x-1/2 rounded-full bg-ink" />
              <p className="text-center text-2xl font-light tracking-tight text-ink/80">09:42</p>
              <ul className="mt-3 space-y-2">
                {[
                  { time: "09:01", title: "Oxygen levels check missed", body: "Treatment room 2 · due 09:00", icon: "!" },
                  { time: "09:15", title: "Reminder sent to shift lead", body: "Chasing automatically", icon: "↻" },
                  { time: "09:42", title: "Oxygen levels checked", body: "Signed off · logged for audit", icon: "✓" },
                ].map((n, k) => (
                  <li
                    key={n.title}
                    className="pop flex gap-2.5 rounded-xl bg-white/95 p-2.5 shadow-sm"
                    style={{ animationRange: `cover ${10 + k * 8}% cover ${25 + k * 8}%` }}
                  >
                    <span
                      aria-hidden
                      className={`grid size-7 shrink-0 place-items-center rounded-lg text-xs font-semibold text-white ${k === 2 ? "bg-[#3f7d4e]" : "bg-clay"}`}
                    >
                      {n.icon}
                    </span>
                    <span className="min-w-0 text-[0.8rem] leading-snug">
                      <span className="flex justify-between gap-2 text-[0.7rem] text-faint">
                        <span>{story.product}</span>
                        <span>{n.time}</span>
                      </span>
                      <span className="block font-semibold">{n.title}</span>
                      <span className="block text-soft">{n.body}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </figure>

          {/* The words, beside the pictures on wide screens */}
          <div className="space-y-3 md:col-span-2 lg:col-span-1">
            {[
              ["The problem", story.before],
              ["What I did", story.did],
              ["The result", story.now],
            ].map(([label, text]) => (
              <div key={label}>
                <p className="font-hand text-2xl leading-none text-clay">{label}</p>
                <p className="mt-1 text-[0.95rem] leading-relaxed text-soft">{text}</p>
              </div>
            ))}
            <p className="pt-1">
              <a href={story.href} className={link}>
                See {story.product}
              </a>
            </p>
            <p className="text-xs text-faint">Checklist and notifications are illustrations, not real data.</p>
          </div>
        </div>
      </section>

      {/* Other work: live sites as taped-up browser windows */}
      <section className="reveal border-t border-dashed border-line py-16 md:py-20">
        <h2 className="font-serif text-3xl font-semibold">Other things I&apos;ve built</h2>
        <ul className="mt-12 grid gap-x-12 gap-y-14 md:grid-cols-2">
          {DATA.work.map((w, i) => (
            <li key={w.title}>
              <a href={w.href} className="group block">
                <div
                  className={`relative overflow-hidden rounded-lg bg-white shadow-[0_12px_28px_rgba(60,40,30,0.16)] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:rotate-0 ${i % 2 ? "rotate-1" : "-rotate-1"}`}
                >
                  <div className="flex items-center gap-1.5 border-b border-line bg-card px-3 py-2">
                    <span className="size-2.5 rounded-full bg-[#e8a598]" />
                    <span className="size-2.5 rounded-full bg-[#ecd29a]" />
                    <span className="size-2.5 rounded-full bg-[#b9d3a5]" />
                    <span className="ml-3 truncate text-xs text-faint">{w.href.replace("https://", "")}</span>
                  </div>
                  <Image
                    src={w.shot}
                    alt={`The ${w.title} website`}
                    sizes="(min-width: 768px) 470px, 100vw"
                    placeholder="blur"
                    className="w-full"
                  />
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-xl font-semibold group-hover:text-clay">{w.title} ↗</h3>
                  <p className="shrink-0 -rotate-2 font-hand text-xl text-clay">{w.note}</p>
                </div>
                <p className="mt-1 leading-relaxed text-soft">{w.body}</p>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Kind words: hidden until real quotes are added to DATA.quotes */}
      {DATA.quotes.length > 0 && (
        <section className="reveal border-t border-dashed border-line py-16 md:py-20">
          <h2 className="font-serif text-3xl font-semibold">Kind words</h2>
          <ul className="mt-10 grid gap-8 md:grid-cols-2">
            {DATA.quotes.map((q, i) => (
              <li
                key={q.name}
                className={`bg-[#fdf3c8] p-7 shadow-[0_8px_18px_rgba(60,40,30,0.12)] ${i % 2 ? "rotate-1" : "-rotate-1"}`}
              >
                <blockquote className="font-serif text-lg leading-relaxed">&ldquo;{q.text}&rdquo;</blockquote>
                <p className="mt-4 font-hand text-2xl">{q.name}</p>
                <p className="text-sm text-soft">{q.role}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* How I got here */}
      <section className="reveal border-t border-dashed border-line py-16 md:py-20">
        <div className="flex items-baseline gap-4">
          <h2 className="font-serif text-3xl font-semibold">How I got here</h2>
          <p className="-rotate-2 font-hand text-2xl text-soft">grab a cuppa</p>
        </div>
        <ol className="ml-2 mt-10 border-l-2 border-dashed border-clay/30">
          {DATA.chapters.map((c, i) => (
            <li
              key={c.title}
              className="reveal group relative pb-12 pl-8 last:pb-0 md:pl-10 md:last:grid md:last:grid-cols-[1fr_14rem] md:last:gap-10"
            >
              <span
                aria-hidden
                className="absolute -left-[9px] top-2 size-4 rounded-full border-2 border-clay bg-paper"
              />
              <div className="max-w-2xl md:pr-64 lg:pr-0">
                <p className="font-hand text-2xl leading-none text-clay">{c.when}</p>
                <h3 className="mt-1 font-serif text-2xl font-semibold">{c.title}</h3>
                <p className="mt-2 text-lg leading-relaxed text-soft">{c.text}</p>
              </div>
              {c.video && c.poster && (
                <figure
                  className={`${float} max-w-[14rem] bg-white p-2.5 pb-3 shadow-[0_10px_24px_rgba(60,40,30,0.18)] ${tilts[i % tilts.length]}`}
                >
                  <LoopVideo src={c.video} poster={c.poster} label={c.alt ?? ""} />
                  {c.caption && (
                    <figcaption className="pt-2 text-center font-hand text-xl">{c.caption}</figcaption>
                  )}
                </figure>
              )}
              {c.photo && (
                <div className={`${float} max-w-[13rem]`}>
                  <Polaroid
                    photo={c.photo}
                    alt={c.alt ?? ""}
                    caption={c.caption}
                    tilt={tilts[i % tilts.length]}
                    sizes="208px"
                  />
                </div>
              )}
            </li>
          ))}
        </ol>
      </section>

      {/* Life lately */}
      <section id="life" className="reveal border-t border-dashed border-line py-16 md:py-20">
        <h2 className="font-serif text-3xl font-semibold">Life lately</h2>
        <div className="mt-4 max-w-2xl space-y-3 text-lg leading-relaxed text-soft">
          <p>
            Five countries this year. I&apos;m rubbish at switching off, so the
            laptop usually comes too. Honestly, a balcony with a sea view beats
            my desk at home.
          </p>
          <p>
            The best bits are the trips with my boyfriend and family. And
            wherever I am, you&apos;ll hear back from me.
          </p>
        </div>
        <div className="relative mt-12">
          {/* Dotted flight path hopping from trip to trip, then taking off for the next one */}
          <svg
            aria-hidden
            viewBox="0 0 1000 112"
            preserveAspectRatio="none"
            className="absolute inset-x-0 top-0 hidden h-28 text-clay/70 lg:block"
          >
            <path
              d="M90 104 Q 186 6 283 104 Q 390 6 497 104 Q 610 6 723 104 Q 816 6 910 104 Q 945 40 975 22"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="2 8"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            className="absolute -top-2 right-0 hidden size-8 rotate-[60deg] text-clay lg:block"
          >
            <path
              fill="currentColor"
              d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"
            />
          </svg>

          <ul className="relative grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:flex lg:items-start lg:justify-center lg:pt-28">
            {DATA.travel.map((t, i) => (
              <li
                key={t.caption}
                className={`settle lg:-mx-1.5 lg:hover:z-10 ${["lg:mt-4 lg:w-44", "lg:mt-12 lg:w-44", "lg:mt-0 lg:w-60", "lg:mt-10 lg:w-44", "lg:mt-2 lg:w-44"][i]}`}
                style={{ animationRange: `entry ${i * 10}% entry 100%` }}
              >
                <Polaroid
                  {...t}
                  tilt={tilts[i % tilts.length]}
                  sizes="(min-width: 1024px) 240px, (min-width: 640px) 30vw, 45vw"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CV: a lined index card; every line height is a multiple of 2rem so text sits on the rules */}
      <section id="cv" className="reveal border-t border-dashed border-line py-16 md:py-20">
        <div className="flex items-baseline gap-4">
          <h2 className="font-serif text-3xl font-semibold">On paper</h2>
          <p className="-rotate-2 font-hand text-2xl text-soft">the boring-but-useful bit</p>
        </div>
        <div className="index-card mt-10 -rotate-[0.6deg] bg-white py-8 pl-14 pr-6 leading-8 shadow-[0_12px_28px_rgba(60,40,30,0.16)] sm:pl-20 sm:pr-10">
          <div className="grid gap-8 md:grid-cols-2 md:gap-12">
            {[
              ["Work", DATA.jobs],
              ["Education", DATA.education],
            ].map(([heading, rows]) => (
              <div key={heading as string}>
                <h3 className="font-hand text-3xl leading-8 text-clay">{heading as string}</h3>
                <dl>
                  {(rows as { when: string; what: string }[]).map((r) => (
                    <div key={r.what} className="grid grid-cols-[6.5rem_1fr] items-baseline gap-x-3">
                      <dt className="font-hand text-xl leading-8 text-soft">{r.when}</dt>
                      <dd className="font-hand text-[1.4rem] leading-8 text-biro">{r.what}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-x-8">
            <p className="font-hand text-[1.4rem] text-biro">
              <span className="text-clay">tools: </span>
              Next.js, TypeScript, Python/Django, PostgreSQL
            </p>
            <a
              href={DATA.cvUrl}
              className="font-hand text-2xl text-clay underline decoration-wavy decoration-1 underline-offset-4 hover:decoration-2"
            >
              grab the full CV (PDF) ↓
            </a>
          </div>
        </div>
      </section>

      {/* Let's chat */}
      <section id="contact" className="reveal border-t border-dashed border-line py-16 md:py-24">
        <h2 className="font-serif text-3xl font-semibold md:text-4xl">
          Got something that isn&apos;t working?
        </h2>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-soft">
          Tell me about it over a 20-minute call. No pitch deck, no pressure.
        </p>
        <div className="mt-8">
          <Button href={bookUrl}>{DATA.calUrl ? "Book a call on Cal.com →" : "Book a call →"}</Button>
        </div>
        <p className="mt-5 text-soft">
          Or just email{" "}
          <a href={`mailto:${DATA.email}`} className={link}>
            {DATA.email}
          </a>
        </p>
        <p className="mt-8 font-hand text-3xl">— Nathan</p>
      </section>

      <footer className="flex flex-col gap-3 border-t border-dashed border-line py-8 text-sm text-faint sm:flex-row sm:justify-between">
        <p>Contracts &amp; invoicing via {DATA.company}.</p>
        <ul className="flex gap-5">
          {DATA.social.map((s) => (
            <li key={s.name}>
              <a href={s.href} className="hover:text-ink">
                {s.name}
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </main>
  );
}
