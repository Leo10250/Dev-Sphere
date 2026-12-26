export const github = "https://github.com/Leo10250";
export const linkedin = "https://www.linkedin.com/in/wanquanzhang/";
export const email = "leoz10250@gmail.com";
export const resume = `${import.meta.env.BASE_URL}Wanquan-Zhang-Resume.pdf`;

function localized(en: string, zh: string) {
  return { en, "zh-CN": zh };
}

export const projects = [
  {
    name: "Remilo",
    icon: "remilo.svg",
    caption: localized("Android reminders", "Android 提醒应用"),
    repo: "Remilo",
  },
  {
    name: "Jar Garden",
    icon: "jar-garden.webp",
    artwork: "plant",
    caption: localized("Idle garden game", "放置类种植游戏"),
    repo: "Jar-Garden",
  },
  {
    name: "ZoneSight",
    icon: "zonesight.svg",
    artwork: "zonesight",
    caption: localized("Occupancy analytics from live video", "实时视频客流分析"),
    repo: "ZoneSight-UI",
    api: "ZoneSight-API",
  },
  {
    name: localized("Translation Skill", "翻译技能"),
    icon: "translation.svg",
    caption: localized("Japanese → Chinese", "日语 → 中文"),
    repo: "document-translation",
  },
  {
    name: "Calm Leo",
    icon: "calm-leo.jpg",
    caption: localized("Discord mod bot", "Discord 管理机器人"),
    repo: "Calm-Leo",
  },
  {
    name: "HuffComp",
    icon: "huffcomp.svg",
    caption: localized("File compression", "文件压缩工具"),
    repo: "HuffComp",
  },
];

const intern = localized("Software Engineer Intern", "软件工程实习生");

export const background = [
  {
    name: "PlayStation",
    logo: "playstation.svg",
    roles: [
      {
        title: localized("Software Engineer", "软件工程师"),
        dates: localized("May 2026 – Present", "2026年5月至今"),
        years: localized("2026 – Present", "2026年至今"),
      },
    ],
  },
  {
    name: "Discover",
    logo: "discover.jpg",
    roles: [
      {
        title: localized("Software Engineer I & II", "软件工程师 I / II"),
        dates: localized("Aug 2023 – May 2026", "2023年8月 – 2026年5月"),
        years: "2023 – 2026",
      },
      {
        title: intern,
        dates: localized("Jun – Aug 2022", "2022年6月 – 8月"),
        years: "2022",
      },
    ],
  },
  {
    name: "708 Innovations",
    logo: "708-innovations.jpg",
    roles: [
      {
        title: intern,
        dates: localized("Jun – Sep 2021", "2021年6月 – 9月"),
        years: "2021",
      },
    ],
  },
  {
    name: localized("UC San Diego", "加州大学圣迭戈分校"),
    logo: "uc-san-diego.png",
    roles: [
      {
        title: localized("B.S. Mathematics–Computer Science", "数学与计算机科学（理学学士）"),
        dates: localized("Sep 2019 – Jun 2023", "2019年9月 – 2023年6月"),
        years: "2019 – 2023",
      },
    ],
  },
];
