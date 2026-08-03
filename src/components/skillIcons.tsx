import { FaHtml5, FaCss3Alt, FaReact, FaGitAlt } from "react-icons/fa";
import { SiTypescript, SiPostgresql, SiNextdotjs } from "react-icons/si";
import { TbApi, TbLayoutGrid, TbComponents, TbRefresh } from "react-icons/tb";
import { MdOutlineDevices, MdAccessibility } from "react-icons/md";
import type { IconType } from "react-icons";

export const skillIcons: Record<string, { icon: IconType; color: string }> = {
  html5: { icon: FaHtml5, color: "#E34F26" },
  css3: { icon: FaCss3Alt, color: "#1572B6" },
  typescript: { icon: SiTypescript, color: "#3178C6" },
  react: { icon: FaReact, color: "#61DAFB" },
  nextjs: { icon: SiNextdotjs, color: "currentColor" },
  "rest-api": { icon: TbApi, color: "#6366F1" },
  git: { icon: FaGitAlt, color: "#F05032" },
  "responsive-design": { icon: MdOutlineDevices, color: "#6366F1" },
  "flexbox-grid": { icon: TbLayoutGrid, color: "#6366F1" },
  "component-architecture": { icon: TbComponents, color: "#6366F1" },
  postgresql: { icon: SiPostgresql, color: "#4169E1" },
  accessibility: { icon: MdAccessibility, color: "#6366F1" },
  agile: { icon: TbRefresh, color: "#6366F1" },
};
