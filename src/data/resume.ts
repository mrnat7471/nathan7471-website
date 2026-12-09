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

  // Draft from the CV facts; Nathan to check the wording
  origin: [
    "I did a BTEC in Computing at Calderdale College, and by 18 I was freelancing, building websites for anyone who'd let me.",
    "In 2021 I joined Roco Technology Group as a software engineer and kept studying alongside the job, first with Estio and then a degree at BPP.",
    "In 2022, at 19, I started Omnibyte. Since 2025 it's been my full-time focus: working directly with businesses like the urgent care team in Milton Keynes, and looking after what we build together.",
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
