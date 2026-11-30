import type { Profile } from "../types/content";

export const PROFILE_DATA: Profile = {
  name: "Dexter Smith",
  role: "Software engineering student",
  photo: "/images/profile/headshot.jpeg",

  heroBio:
    "I’m Dexter. I study Software Engineering at the University of Southampton, build web apps and make indie games under Dexo Games.",

  education:
    "MEng Software Engineering, expected 2028. I’ve achieved a First in both years so far (75% and 74%).",
  internship:
    "Spring intern, May 2023. I wrote a Python program to organise employee data and generate reports.",

  experienceDetails: [
    {
      title: "University coursework",
      text: "For my degree, I built a chess bot in Python and wrote a Bash ETL pipeline to turn XML files into CSVs. I also designed a relational database in SQL, normalised it to third normal form, and worked with a team using Agile to build a health app.",
    },
    {
      title: "Cisco internship",
      text: "Cisco engineers mentored me while I developed a Python program that used nested recursion to sort large employee datasets into an organisational hierarchy and generate reporting statistics.",
    },
    {
      title: "Games and side projects",
      text: "During the 2020 lockdown I taught myself Unity and ended up shipping mobile games to iOS and Android. Most of what I know came from just doing it. I’m now writing the C# match simulation for Pub Team Manager, covering possession, tactics and how individual players perform.",
    },
    {
      title: "Game jams",
      text: "I always enjoy sharing my ideas with others and working together to make something I couldn’t make on my own. At Global Game Jam 2026, I helped program Damaskus in Godot and led much of the level design. Our team won the Southampton Players’ Choice Award.",
    },
  ],

  email: "dexogames@outlook.com",

  footerYear: 2026,
};
