import { createContext, useContext } from "react";

export const paths = { en: "", "zh-CN": "zh-cn/" };
export type Locale = keyof typeof paths;

const english = {
  title: "Leo Zhang — Software Engineer at PlayStation",
  description: "Wanquan (Leo) Zhang, software engineer at PlayStation in the San Francisco Bay Area. Experience at Discover, projects, résumé, and contact information.",
  preview: "Work, projects, and contact information for Leo Zhang, a software engineer in the San Francisco Bay Area.",
  portrait: "Leo Zhang by the coast",
  role: "Software Engineer",
  location: "San Francisco Bay Area",
  contact: "Profiles and résumé",
  resume: "Résumé",
  resumeLabel: "Résumé (PDF, opens in a new tab)",
  copyEmail: "Copy email address",
  copied: "Copied",
  copyFailed: "Select the address to copy it.",
  lightMode: "Switch to light mode",
  darkMode: "Switch to dark mode",
  projects: "Projects",
  allProjects: "All on GitHub",
  experience: "Work & education",
  language: "EN",
  switchLabel: "Switch to English",
};

const chinese: typeof english = {
  title: "Leo Zhang — PlayStation 软件工程师",
  description: "Wanquan (Leo) Zhang，旧金山湾区的 PlayStation 软件工程师，曾就职于 Discover。查看个人项目、工作与教育经历、简历和联系方式。",
  preview: "Leo Zhang，旧金山湾区的软件工程师。查看我的个人项目、工作经历和联系方式。",
  portrait: "Leo Zhang 在海边的照片",
  role: "软件工程师",
  location: "旧金山湾区",
  contact: "个人主页与简历",
  resume: "英文简历",
  resumeLabel: "英文简历（PDF，在新标签页中打开）",
  copyEmail: "复制邮箱地址",
  copied: "已复制",
  copyFailed: "请选中邮箱地址手动复制",
  lightMode: "切换到浅色模式",
  darkMode: "切换到深色模式",
  projects: "个人项目",
  allProjects: "在 GitHub 上查看全部",
  experience: "工作与教育经历",
  language: "中文",
  switchLabel: "切换到简体中文",
};

export const copy = { en: english, "zh-CN": chinese };
export const LocaleContext = createContext<Locale>("en");

export function useLanguage() {
  const locale = useContext(LocaleContext);
  function translate(value: string | Record<Locale, string>) {
    return typeof value === "string" ? value : value[locale];
  }
  return { locale, text: copy[locale], translate };
}
