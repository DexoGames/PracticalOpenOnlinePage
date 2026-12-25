import type { Project } from "../types/content";

export const PROJECTS_DATA: Project[] = [
  {
    id: "sr-code",
    title: "SR Code",
    subtext: "Visual code generator and reader",
    description:
      "I built a browser-based alternative to QR codes with six visual styles, including fingerprints and constellations. It can encode text or files, read codes back and adjust error correction for different uses.",
    image: "/images/projects/sr-code-cover.webp",
    screenshot: {
      alt: "SR Code generator with six visual styles and a large fingerprint-shaped code.",
      background: "#f0ede6",
    },
    tags: ["Web App", "Data Encoding", "Error Correction"],
    featured: true,
    featuredOrder: 2,
    links: { demo: "https://sr.dexo.games" },
  },
  {
    id: "marsupial",
    title: "Marsupial Studio",
    subtext: "Film simulation for RAW photos",
    description:
      "Most film filters just tint a finished photo. Marsupial Studio takes the RAW file and simulates shooting it on real film: exposing each colour layer, then developing and printing it. A companion app on my Sony camera previews the look as I shoot.",
    image: "/images/projects/marsupial-cover.webp",
    screenshot: {
      alt: "A tree-lined park path split in two: the flat RAW on the left, and the same frame through Marsupial’s Amber film on the right, with richer greens and warmer light.",
      background: "#14170f",
    },
    tags: ["Swift", "Core Image", "Colour Science", "Mac App"],
    featured: true,
    featuredOrder: 3,
    inDevelopment: true,
    links: {},
  },
  {
    id: "project1",
    title: "Damaskus",
    subtext: "Game Jam Project",
    description:
      "My team and I made this mask-swapping puzzle game for Global Game Jam 2026. It won the Southampton Players’ Choice Award.",
    image: "/images/projects/damaskus-cover.webp",
    tags: ["Godot", "Puzzle Design", "Game Jam", "Git"],
    featured: true,
    featuredOrder: 1,
    inDevelopment: false,
    badge: {
      text: "Game Jam Winner",
      icon: "fa-trophy",
    },
    links: {
      play: "https://damaskus.indigo.spot",
      github: "https://github.com/Lem0naise/damaskus",
    },
  },
  {
    id: "lyrik",
    title: "Lyrik",
    subtext: "Music guessing game",
    description:
      "Guess a song from three lyric words in daily, endless or practice mode. I built a catalogue pipeline that fetches and processes lyrics at build time. The game runs in the browser and keeps scores and streaks locally.",
    image: "/images/projects/lyrik-cover.webp",
    screenshot: {
      alt: "Lyrik practice round with a three-word clue and controls to reveal adjacent words.",
      background: "#101010",
    },
    tags: ["React", "TypeScript", "Data Processing"],
    featured: false,
    links: { play: "https://lyrik.dexo.games" },
  },
  {
      id: "project2",
    title: "Apexle",
    subtext: "Daily F1 Game",
    description:
      "Guess the Formula 1 corner using real telemetry, including speed, throttle and braking. Play the daily puzzle or try practice mode.",
    image: "/images/projects/apexle-cover.webp",
    screenshot: {
      alt: "Apexle puzzle showing Formula 1 speed, throttle and brake telemetry beside the corner map.",
      background: "#0d0d0d",
    },
    tags: ["Data Visualisation", "FastF1", "Web Game"],
    featured: true,
    featuredOrder: 6,
    inDevelopment: false,
    links: {
      play: "https://apexle.dexo.games",
      github: "https://github.com/DexoGames/Apexle",
    },
  },
  {
    id: "dynastey",
    title: "Dynastey",
    subtext: "Royal Drama Sim",
    description:
      "A royal family tree that grows, schemes and murders itself while you watch. Bet on who takes the crown, or send a raven with a letter, true or not, and see what they do with it.",
    image: "/images/projects/dynastey-cover.webp",
    screenshot: {
      alt: "Dynastey’s family tree of illustrated nobles, with hearts drifting between Queen Zita and Duke Rhys, beside a map of the realm split between rival houses.",
      background: "#0d0d0d",
    },
    tags: ["Simulation", "Web Game"],
    featured: false,
    featuredOrder: 7,
    inDevelopment: false,
    links: {
      play: "https://dynastey.dexo.games",
    },
  },
  {
    id: "project4",
    title: "Versus",
    subtext: "Browser Strategy Games",
    description:
      "Play three strategy games in your browser.",
    image: "/images/projects/versus-cover.webp",
    screenshot: {
      alt: "A three-player game of Gridlock on Versus, with teal, purple and pink lines claiming areas of a dotted grid.",
      background: "#171717",
    },
    tags: ["Website", "UI/UX Design"],
    featured: true,
    featuredOrder: 8,
    inDevelopment: true,
    links: {
      play: "https://vs.dexo.games",
      github: "https://github.com/DexoGames/Versus",
    },
  },
];
