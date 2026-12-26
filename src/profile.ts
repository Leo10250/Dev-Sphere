export const github = "https://github.com/Leo10250";
export const linkedin = "https://www.linkedin.com/in/wanquanzhang/";
export const email = "leoz10250@gmail.com";
export const resume = `${import.meta.env.BASE_URL}Wanquan-Zhang-Resume.pdf`;

export const experience = [
  {
    company: "PlayStation",
    role: "Software Engineer",
    dates: "May 2026 – Present",
    location: "San Mateo, CA",
  },
  {
    company: "Discover Financial Services",
    role: "Software Engineer I and II",
    dates: "Aug 2023 – May 2026",
    location: "Chicago, IL",
    details: [
      {
        title: "Software Engineer II · Feb 2025 – May 2026",
        text: "I led the React redesign of the document upload site for Discover Home Loans and built the Spring Boot backend that processed over 400,000 uploads a year. I also worked on borrower notifications and received Discover’s President’s Award.",
      },
      {
        title: "Software Engineer I · Aug 2023 – Feb 2025",
        text: "I worked on the personal loan application and helped move the resource center from WordPress to Adobe Experience Manager. I added Playwright tests to catch visual changes across more than 120 pages.",
      },
    ],
  },
  {
    company: "Discover Financial Services",
    role: "Software Engineer Intern",
    dates: "Jun – Aug 2022",
    location: "Riverwoods, IL",
    details: [
      {
        text: "I built Spring Boot endpoints that validated over 100,000 account updates a day. Adding a Redis cache for cryptogram lookups cut database queries by 72%.",
      },
    ],
  },
  {
    company: "708 Innovations",
    role: "Software Engineer Intern",
    dates: "Jun – Sep 2021",
    location: "San Diego, CA",
    details: [
      {
        text: "I built a React Native app for 100 beta users to manage inventory and finances. Refactoring the app’s screens and components cut load times by 75%.",
      },
    ],
  },
] as const;

export const projects = {
  remilo: `${github}/Remilo`,
  jarGarden: `${github}/Jar-Garden`,
  translation: `${github}/document-translation`,
  patientSync: `${github}/Patient-Sync-System`,
  zoneSight: `${github}/ZoneSight-UI`,
  zoneSightApi: `${github}/ZoneSight-API`,
};
