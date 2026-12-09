import type { StaticImageData } from "next/image";
import dinner from "@/photos/turkey-dinner.jpg";
import poland from "@/photos/poland.jpg";
import portugal from "@/photos/portugal.jpg";
import paragliding from "@/photos/turkey-paragliding.jpg";
import spain from "@/photos/spain.jpg";
import malta from "@/photos/malta.jpg";
import rocoMatt from "@/photos/roco-matt.jpg";
import airport from "@/photos/airport.jpg";
import workTracksim from "@/photos/work-tracksim.jpg";
import workPrime from "@/photos/work-prime.jpg";
import workMogul from "@/photos/work-mogul.jpg";
import workKartify from "@/photos/work-kartify.jpg";

export const DATA = {
  name: "Nathan Powell",
  url: "https://nathanpowell.uk",
  description:
    "Leeds-based developer building bespoke software for UK businesses. I come and see how you work, build what your team needs, and look after it.",
  email: "nathan@omnibyte.tech",
  // When empty, booking buttons fall back to email
  calUrl: "https://cal.com/nathan-powell/quick-call",
  cvUrl: "/Nathan-Powell-CV.pdf",
  company: "Omnibyte Technologies Limited",

  hero: {
    photo: dinner,
    alt: "Nathan smiling at a dinner table on a terrace, mountains behind him at dusk",
  },

  steps: [
    {
      title: "I come and see you.",
      body: "I meet the people who'll actually use it and watch how the work really gets done.",
    },
    {
      title: "I build it around them.",
      body: "Not around a spec sheet. Around your front desk, your shift patterns, your way of doing things.",
    },
    {
      title: "I stick around.",
      body: "Fixes, updates, new ideas. Some of my clients have been with me since 2021.",
    },
  ],

  story: {
    client: "NHS Milton Keynes Urgent Care Service",
    product: "Checkalytics",
    href: "https://checkalytics.com",
    before:
      "Problems only came to light during audits, sometimes weeks after the fact. Forms slipped through the cracks and nobody knew until it was too late to fix.",
    did: "I visited the team in Milton Keynes several times and spoke with frontline staff, so the checklists fit around their real shifts, not a spec sheet.",
    now: "The moment something's missed, the right person gets a notification. Reminders chase it automatically. Management can see everything in one place and deal with problems the same day, not at the next audit.",
  },

  // Screenshots of the live sites, cropped above cookie banners
  work: [
    {
      title: "Kartify",
      href: "https://kartify.live",
      shot: workKartify,
      body: "A private home for the people you go karting with: plan the night, see who's going, and lap times turn up on their own.",
      note: "every lap, with your crew",
    },
    {
      title: "TrackSim",
      href: "https://tracksim.app",
      shot: workTracksim,
      body: "Job logging for truck-sim communities. When Navio shut down in 2023, we built the replacement.",
      note: "still going strong, 3 years on",
    },
    {
      title: "Prime Logistics",
      href: "https://primevtc.com",
      shot: workPrime,
      body: "The drivers' hub behind one of the biggest truck-sim communities, handling thousands of events a day.",
      note: "950+ drivers · since 2021",
    },
    {
      title: "Mogul & DNA",
      href: "https://mogulsearch.com",
      shot: workMogul,
      body: "Property finance comparison for investors, and the platform behind a specialist finance brokerage.",
      note: "built while at Roco",
    },
  ],

  // Nathan's story in chapters. Add photo/alt/caption to a chapter to show a Polaroid beside it.
  chapters: [
    {
      when: "school days",
      title: "The IT guy",
      text: "From primary school right through to college I was \"Old Man\" or \"the IT guy\", the kid called up in front of 300 people in assembly to fix the laptop.",
    },
    {
      when: "2018",
      title: "Plan A: be a pilot",
      video: "/video/pilot.mp4",
      poster: "/video/pilot.jpg",
      alt: "Sixteen-year-old Nathan in headphones at the controls of a light aircraft",
      caption: "at the controls, 2018",
      text: "Funny thing is, I never planned to be a programmer. At 16 I went to aviation college. A year in, I knew it wasn't right for me.",
    },
    {
      when: "2019",
      title: "Hello, Python",
      text: "At a Calderdale College open day someone showed me Python for the first time. I wrote my first few lines of code and signed up that same day.",
    },
    {
      when: "2021",
      title: "D*D*D and a first job",
      text: "I'm not great at exams (or spelling), but I put everything into what I do: D*D*D, the same as two A*s and an A. Hugh at Roco Technology Group gave me my first real chance, and I learned skills there I still use every day.",
    },
    {
      when: "2022",
      title: "Starting Omnibyte",
      text: "When I wanted to start my own company, Hugh told me to go for it. Omnibyte's first project was the Prime Logistics drivers' hub, which I'd been building since 2021. That's where I met Matt, who runs the community and is now my business partner. I taught him what I knew and we grew together. He picked up skills Roco needed too, so I got him a job there alongside me.",
      photo: rocoMatt,
      alt: "Selfie of Nathan and Matt in the Roco office, under wooden roof beams",
      caption: "me & Matt at Roco",
    },
    {
      when: "2023",
      title: "Navio shuts down. We build TrackSim.",
      text: "The service hubs like ours relied on closed, leaving loads of communities stuck. So we built the replacement. TrackSim was Omnibyte's first big SaaS, and it's still going strong.",
    },
    {
      when: "2025",
      title: "Degree done. Job gone.",
      text: "I finished my degree apprenticeship, and the same year Roco made my role redundant. The first real knock of my career, and the push I needed to back myself.",
    },
    {
      when: "now",
      title: "Back in aviation, sort of",
      text: "I split my week between dispatching aircraft at Leeds Bradford Airport and building software through Omnibyte. The goal is to make Omnibyte my full-time job. If you're reading this, you might be part of how that happens.",
      photo: airport,
      alt: "Nathan in a hi-vis vest giving two thumbs up on the steps of a plane at Leeds Bradford Airport",
      caption: "at work, Leeds Bradford",
    },
  ] as { when: string; title: string; text: string; photo?: StaticImageData; video?: string; poster?: string; alt?: string; caption?: string }[],

  // Client quotes; the "Kind words" section stays hidden while this is empty
  quotes: [] as { text: string; name: string; role: string }[],

  travel: [
    { photo: poland, caption: "Kraków in the snow", alt: "Wawel Castle's yellow walls under a blue sky, snow on the ground" },
    { photo: portugal, caption: "beach walks in Portugal", alt: "A sandy beach with waves and palm trees under a cloudy sky" },
    { photo: paragliding, caption: "paragliding over Ölüdeniz", alt: "Nathan paragliding tandem high above a turquoise lagoon", position: "35% 45%" },
    { photo: spain, caption: "with my boyfriend, on the way to Spain", alt: "Nathan and his boyfriend taking a selfie in their plane seats", position: "50% 70%" },
    { photo: malta, caption: "Valletta harbour", alt: "Nathan sitting on a stone pier looking across Valletta's harbour", position: "30% 70%" },
  ],

  jobs: [
    { when: "2025 – now", what: "Aircraft Dispatcher, Leeds Bradford Airport" },
    { when: "2022 – now", what: "Founder, Omnibyte Technologies" },
    { when: "2021 – 2025", what: "Software Engineer, Roco Technology Group" },
    { when: "2020 – 2022", what: "Freelance web developer" },
  ],
  education: [
    { when: "2023 – 2025", what: "BSc (Hons) Digital & Technology Solutions, BPP University" },
    { when: "2021 – 2023", what: "Level 4 Software Developer, Estio Training" },
    { when: "2019 – 2021", what: "BTEC Level 3 Extended Diploma in Computing, Calderdale College" },
  ],

  social: [
    { name: "GitHub", href: "https://github.com/mrnat7471" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/nathan-t-powell/" },
    { name: "X", href: "https://x.com/Natpow7471" },
  ],
};
