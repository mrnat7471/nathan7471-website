import dinner from "@/photos/turkey-dinner.jpg";
import poland from "@/photos/poland.jpg";
import portugal from "@/photos/portugal.jpg";
import paragliding from "@/photos/turkey-paragliding.jpg";
import spain from "@/photos/spain.jpg";
import malta from "@/photos/malta.jpg";

export const DATA = {
  name: "Nathan Powell",
  url: "https://nathanpowell.uk",
  description:
    "I'm Nathan, a Leeds-based software developer. I come and see how your business works, build the software your team actually needs, and stick around to look after it.",
  email: "nathan@omnibyte.tech",
  // shortcut: empty until Nathan's Cal.com link exists; booking buttons fall back to email
  calUrl: "",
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

  work: [
    {
      title: "Kartify",
      href: "https://kartify.live",
      body: "Lap times and progress tracking for karting drivers.",
    },
    {
      title: "TrackSim",
      href: "https://tracksim.app",
      body: "Job logging for truck-sim communities. Drivers install it, and their jobs land straight in their company's hub.",
    },
    {
      title: "Prime Logistics",
      href: "https://primevtc.com",
      body: "The hub behind a community of 800+ drivers, handling thousands of events a day. I've looked after it since 2021.",
    },
    {
      title: "Simulator Hits",
      href: "https://simulatorhits.com",
      body: "Helped an online radio station move to a modern site, then built their API and staff panel.",
    },
    {
      title: "Mogul & DNA",
      href: "https://mogulsearch.com",
      body: "Finance comparison and brokerage platforms I built while working at Roco Technology Group.",
    },
  ],

  // Nathan's own story, lightly edited
  origin: [
    "I've always been the tech one. From primary school right through to college I was \"Old Man\" or \"the IT guy\", the kid who got called up in front of 300 people in assembly to fix the laptop.",
    "Funny thing is, I never planned to be a programmer. I wanted to be a pilot. At 16 I went to aviation college, and after a year I knew it wasn't right for me. So I went to an open day at Calderdale College, someone showed me Python for the first time, I wrote my first few lines of code, and I signed up that same day.",
    "I'm not great at exams (or spelling), but I put everything into what I do. I came out with D*D*D in my BTEC, the same as two A*s and an A, and that got me my first job as a programmer at Roco Technology Group. Hugh gave me my first real chance there. I learned skills I still use every day, got to do things most developers never do, and when I wanted to start my own company, he was the one who told me to go for it.",
    "So in 2022 I started Omnibyte. Our first project was the Prime Logistics drivers' hub, which is how I met Matt, who runs that community and is now my business partner. He knew a bit of code back then; I taught him what I knew and we grew together. When Navio, the service hubs like ours relied on, shut down in early 2023, we were in the same boat as loads of other communities, so we built the replacement. That became TrackSim, Omnibyte's first big SaaS, and it's still going strong.",
    "2025 was a big one. I finished my degree apprenticeship, and in the same year Roco made my role redundant. It was the first real knock of my career, but it gave me the push to back myself.",
    "These days I split my week between dispatching aircraft at Leeds Bradford Airport (so the aviation dream came true, sort of) and building software through Omnibyte. The goal is to make Omnibyte my full-time job. If you're reading this, you might be part of how that happens.",
  ],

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
