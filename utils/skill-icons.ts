import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiMongodb,
  SiMysql,
  SiGit,
  SiBootstrap,
  SiCanva,
  SiGithub,
  SiVercel,
  SiNetlify,
  SiLinux,
  SiUbuntu,
  SiNotion,
  SiPython,
  SiExpress,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { IconType } from "react-icons";

export const getSkillIcon = (skill: string): IconType => {
  const skillLower = skill.toLowerCase();

  switch (skillLower) {
    case "html":
      return SiHtml5;
    case "css":
      return SiCss3;
    case "javascript":
    case "js":
      return SiJavascript;
    case "typescript":
    case "ts":
      return SiTypescript;
    case "python":
      return SiPython;
    case "react":
      return SiReact;
    case "tailwind":
    case "tailwindcss":
      return SiTailwindcss;
    case "node js":
    case "nodejs":
    case "node.js":
      return SiNodedotjs;
    case "express.js":
    case "express":
      return SiExpress;
    case "mongodb":
      return SiMongodb;
    case "mysql":
      return SiMysql;
    case "git":
      return SiGit;
    case "github":
      return SiGithub;
    case "bootstrap":
      return SiBootstrap;
    case "canva":
      return SiCanva;
    case "vercel":
      return SiVercel;
    case "netlify":
      return SiNetlify;
    case "linux":
      return SiLinux;
    case "ubuntu":
      return SiUbuntu;
    case "notion":
      return SiNotion;
    case "vs code":
    case "vscode":
      return VscVscode;
    case "bash":
      return SiLinux; // fallback — no bash icon in this version
    default:
      return SiHtml5;
  }
};

export const getSkillColor = (skill: string): string => {
  const skillLower = skill.toLowerCase();
  switch (skillLower) {
    case "html":
      return "#e34f26";
    case "css":
      return "#1572b6";
    case "javascript":
    case "js":
      return "#f7df1e";
    case "typescript":
    case "ts":
      return "#3178c6";
    case "python":
      return "#3776ab";
    case "react":
      return "#61dafb";
    case "tailwind":
    case "tailwindcss":
      return "#06b6d4";
    case "node js":
    case "nodejs":
    case "node.js":
      return "#339933";
    case "express.js":
    case "express":
      return "#ffffff";
    case "mongodb":
      return "#47a248";
    case "mysql":
      return "#4479a1";
    case "git":
      return "#f05032";
    case "github":
      return "#ffffff";
    case "bootstrap":
      return "#7952b3";
    case "canva":
      return "#00c4cc";
    case "vercel":
      return "#ffffff";
    case "netlify":
      return "#00c7b7";
    case "linux":
      return "#fcc624";
    case "ubuntu":
      return "#e95420";
    case "notion":
      return "#ffffff";
    case "vs code":
    case "vscode":
      return "#007acc";
    case "bash":
      return "#4eaa25";
    case "sql":
      return "#e48e00";
    default:
      return "#ef4444";
  }
};
