import { BsFileTextFill } from "react-icons/bs";

const experiences = [
  {
    title: "Software Developer Intern",
    company: "Morgan Stanley",
    tasks: [
      "Integrated a new vendor trading flow enabling trading with multiple clients through a single connection, using IBM MQ and internal pub/sub infrastructure.",
      "Decommissioned legacy services, coordinating with downstream teams to avoid any production impact.",
      "Selected among interns to present at the Project Expo, demoing the vendor integration to senior leadership.",
    ],
    timeframe: "May 2026 - December 2026",
  },
  {
    title: "Software Developer Intern",
    company: "ChargeHub",
    tasks: [
      "Delivered paid subscriptions for the Android app, integrating the Google Play Billing API on the server to verify purchases and track subscription status, which grew company revenue by 20%.",
      "Collaborated with mobile, product, and business teams to ship subscriptions ahead of schedule.",
    ],
    timeframe: "January 2026 - May 2026",
  },
  {
    title: "Software Developer",
    company: "CERASP",
    tasks: [
      "Developed full-stack inventory and client management applications for pharmacists and researchers, using a Python backend and a Vue.js frontend.",
      "Streamlined daily workflows for pharmacists and researchers, improving efficiency by 10%.",
    ],
    timeframe: "November 2025 - January 2026",
  },
  {
    title: "Fullstack Developer Intern",
    company: "Tail’ed",
    tasks: [
      "Implemented new features, fixed bugs and optimized web application performance to enhance UI/UX.",
      "Developed frontend components and integrated them with backend functionality using Next.js for efficient data handling.",
    ],
    timeframe: "September 2024 - December 2024",
  },
];

const leadership = [
  {
    title: "Director Of Technology, JACHacks",
    company: "John Abbott College",
    tasks: [
      "Organized and launched my college’s first Hackathon, partnering with a dedicated team of John Abbott College students to host over 100 hackers.",
      "Developed and designed the event website, ensuring user-friendly navigation and functionality. jachacks.pages.dev/",
      "Managed AV equipment (projectors, speakers, microphones) for smooth presentations.",
    ],
    timeframe: "March 2024 - June 2024",
  },
];

const education = [
  {
    title: "Bachelor of Computer Science",
    company: "Concordia University",
    tasks: [],
    timeframe: "Expected May 2029",
  },
  {
    title: "Computer Science",
    company: "John Abbott College",
    tasks: [
      "3.8/4.0 GPA",
      "2x Dean's List",
      "$1500 semesterly awarded scholarship",
    ],
    timeframe: "August 2023 - May 2026",
  },
];

function ExperienceItem({ experience }) {
  return (
    <section
      className="border-l-2 border-primary bg-gradient-to-bl from-secondBackground 
          to-background p-8 rounded-lg mb-[4vh]"
    >
      <h4 className="text-3xl pb-3">
        {experience.title}
        <span className="text-primary"> @{experience.company}</span>
      </h4>
      <p className="pb-3 text-secondText">{experience.timeframe}</p>
      <ul className="text-secondText mt-2 pl-4 text-[clamp(13px,1vw,15px)]">
        {experience.tasks.map((task, index) => (
          <li key={index} className="flex items-start">
            <span className="text-primary pr-2 text-[clamp(12px,1vw,13px)]">
              ▹
            </span>
            {task}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Career() {
  return (
    <section className="pt-8 mb-[15vh]">
      <div className="flex flex-row place-items-center mb-[5vh] text-[clamp(20px,6vw,35px)]">
        <BsFileTextFill className="fill-primary" />
        <h1 className="p-2 ">Career</h1>
      </div>
      <div className="flex flex-col md:flex-row items-start md:space-x-8 pt-6">
        <div className="md:max-w-[60%]">
          <h3 className="text-4xl pb-[4vh]">Experience</h3>
          {experiences.map((experience, index) => (
            <ExperienceItem key={index} experience={experience} />
          ))}
          <h3 className="text-4xl pt-[2vh] pb-[4vh]">Leadership</h3>
          {leadership.map((item, index) => (
            <ExperienceItem key={index} experience={item} />
          ))}
        </div>
        <div className="max-md:mt-[5vh]">
          <h3 className="text-4xl pb-[4vh]">Education</h3>
          {education.map((item, index) => (
            <ExperienceItem key={index} experience={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Career;
