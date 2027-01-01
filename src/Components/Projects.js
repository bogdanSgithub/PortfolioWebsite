import { BsCodeSlash } from "react-icons/bs";
import ProjectItem from "./ProjectItem";
import hangoutsPic from "../pictures/hangouts.png";
import mentalMilitaryPic from "../pictures/mentalMilitary.png";
import marketPathPic from "../pictures/marketPath.png";
import tabinatorPic from "../pictures/tabinator.png";
import myFridgePic from "../pictures/myFridge.jpg";
import mySafePic from "../pictures/mySafe.jpg";

const projects = [
  {
    title: "Hangouts",
    description:
      "Co-developed and launched a mobile application that helps students discover and organize hangouts, reaching 3,000+ users across 7 colleges. Developed Notification and Content Moderation microservices with Spring Boot to improve user experience.",
    img: hangoutsPic,
    tools: ["Spring Boot", "Microservices"],
    websiteLink: "https://apps.apple.com/ca/app/hangouts/id6751759254",
  },
  {
    title: "Mental Military",
    description:
      "A full-stack habit-building app for iOS and Android with over 100 daily users. Log daily habits across five pillars, earn ranks and badges, and join brigades with leaderboards and real-time group chat, powered by WebSockets, a PostgreSQL backend and serverless microservices.",
    img: mentalMilitaryPic,
    tools: ["React Native", "Expo", "TypeScript", "Supabase", "PostgreSQL"],
    websiteLink: "https://apps.apple.com/app/id6834525214",
  },
  {
    title: "MyFridge",
    description:
      "Developed for McHacks 12 at McGill University, MyFridge is a winning project among 500 competitors. It helps reduce food waste and improve food inventory management by allowing you to scan your grocery store receipts, provides expiration reminders, and AI-powered recipe suggestions.",
    img: myFridgePic,
    tools: ["SQLite", "FastAPI", "Python", "OpenAI", "TypeScript", "React"],
    githubLink: "https://github.com/bogdanSgithub/MyFridge",
    websiteLink: "https://devpost.com/software/myfridge-ylbriu",
  },
  {
    title: "Tabinator",
    description:
      "Developed for Hack The North 2024, University of Waterloo, Tabinator is a cross-platform desktop app that saves and restores your desktop layout, including window size, position, and program info.",
    img: tabinatorPic,
    tools: ["Rust", "Tauri", "Powershell", "Swift", "Python", "React"],
    githubLink: "https://github.com/matthew-hre/HackTheNorth2024",
    websiteLink: "https://devpost.com/software/tabulator",
  },
  {
    title: "MySafe",
    description:
      "Winning project at BrébeufHx 8.0, Collège Brébeuf, MySafe is a community-driven web app that helps improve safety by allowing users to report incidents, view global safety data, and chat with an AI for localized risk assessment.",
    img: mySafePic,
    tools: ["React", "Supabase", "Gemini AI"],
    githubLink: "https://github.com/YoussefAzmires/MySafe",
    websiteLink: "https://devpost.com/software/mysafe",
  },
  {
    title: "MarketPath",
    description:
      "Project developed for AI Launch Lab's R&D program. MarketPath is an AI-powered machine learning model for investment analysis. It predicts which S&P 500 stocks will outperform the market, helping investors make data-driven decisions with greater confidence.",
    img: marketPathPic,
    tools: ["Streamlit", "Scikit Learn", "Python"],
    githubLink: "https://github.com/bogdanSgithub/MarketPath",
    websiteLink: "https://marketpath.streamlit.app/",
  },
];

function Projects() {
  return (
    <section className="pt-8 mb-[20vh]">
      <div className="flex flex-row place-items-center mb-3 text-[clamp(20px,6vw,35px)]">
        <BsCodeSlash className="fill-primary" />
        <h1 className="p-2 ">Projects</h1>
      </div>
      {projects.map((project, index) => (
        <ProjectItem key={index} project={project} />
      ))}
    </section>
  );
}

export default Projects;
