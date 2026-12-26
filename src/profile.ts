export const github = "https://github.com/Leo10250";
export const linkedin = "https://www.linkedin.com/in/wanquanzhang/";
export const email = "leoz10250@gmail.com";

export const experience = [
  {
    company: "PlayStation",
    logo: "playstation",
    role: "Software Engineer",
    dates: "May 2026 – Present",
    location: "San Mateo, CA",
  },
  {
    company: "Discover Financial Services",
    logo: "discover",
    role: "Software Engineer I → II",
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
    logo: "discover",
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
    logo: "innovations",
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

export const projects = [
  {
    name: "Remilo",
    repo: "Remilo",
    image: "clock",
    description: "An offline Android reminder app. Kotlin handles recurring alarms and home screen widgets even when the React Native app is closed.",
  },
  {
    name: "Document Translation",
    repo: "document-translation",
    image: "book",
    description: "A tool for translating Japanese books into Chinese. It pairs OCR text with the original pages for review, then builds a reflowable EPUB.",
  },
  {
    name: "Jar Garden",
    repo: "Jar-Garden",
    image: "jar",
    description: "A mobile game I’m building in Godot. Tiny plant creatures live in a glass jar, grow in real time, and pass traits on to their offspring.",
  },
  {
    name: "Patient Sync System",
    repo: "Patient-Sync-System",
    image: "records",
    description: "A simulation of syncing patient records between services. A Redis queue retries failed jobs, and PostgreSQL keeps duplicate writes out.",
  },
  {
    name: "ZoneSight",
    repo: "ZoneSight-UI",
    image: "camera",
    description: "Draw a zone on a live camera feed to see how many people are in it and how long they stay. Built with React, FastAPI, and YOLOv8.",
    backend: "ZoneSight-API",
  },
];
