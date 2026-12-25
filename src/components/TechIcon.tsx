import {
  SiC,
  SiCplusplus,
  SiCss,
  SiDart,
  SiDocker,
  SiFastapi,
  SiFlask,
  SiFlutter,
  SiGeeksforgeeks,
  SiGit,
  SiGithub,
  SiGoogledrive,
  SiHtml5,
  SiJavascript,
  SiLeetcode,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiNumpy,
  SiPandas,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiReact,
  SiScikitlearn,
  SiScipy,
  SiSqlite,
  SiTypescript,
  SiVite,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa6';
import { VscVscode } from 'react-icons/vsc';
import {
  Binary,
  Boxes,
  BrainCircuit,
  Cpu,
  Database,
  Network,
} from 'lucide-react';
import type { CSSProperties } from 'react';

interface TechIconProps {
  iconKey: string;
  className?: string;
  style?: CSSProperties;
}

export function TechIcon({ iconKey, className = 'h-5 w-5', style }: TechIconProps) {
  switch (iconKey) {
    case 'java':
      return <FaJava className={className} style={style} aria-hidden="true" />;
    case 'cpp':
      return <SiCplusplus className={className} style={style} aria-hidden="true" />;
    case 'c':
      return <SiC className={className} style={style} aria-hidden="true" />;
    case 'python':
      return <SiPython className={className} style={style} aria-hidden="true" />;
    case 'javascript':
      return <SiJavascript className={className} style={style} aria-hidden="true" />;
    case 'typescript':
      return <SiTypescript className={className} style={style} aria-hidden="true" />;
    case 'html':
      return <SiHtml5 className={className} style={style} aria-hidden="true" />;
    case 'css':
      return <SiCss className={className} style={style} aria-hidden="true" />;
    case 'sql':
      return <Database className={className} style={style} aria-hidden="true" />;
    case 'dart':
      return <SiDart className={className} style={style} aria-hidden="true" />;
    case 'php':
      return <SiPhp className={className} style={style} aria-hidden="true" />;
    case 'react':
      return <SiReact className={className} style={style} aria-hidden="true" />;
    case 'nextjs':
      return <SiNextdotjs className={className} style={style} aria-hidden="true" />;
    case 'flutter':
      return <SiFlutter className={className} style={style} aria-hidden="true" />;
    case 'nodejs':
      return <SiNodedotjs className={className} style={style} aria-hidden="true" />;
    case 'fastapi':
      return <SiFastapi className={className} style={style} aria-hidden="true" />;
    case 'flask':
      return <SiFlask className={className} style={style} aria-hidden="true" />;
    case 'vite':
      return <SiVite className={className} style={style} aria-hidden="true" />;
    case 'pandas':
      return <SiPandas className={className} style={style} aria-hidden="true" />;
    case 'numpy':
      return <SiNumpy className={className} style={style} aria-hidden="true" />;
    case 'scipy':
      return <SiScipy className={className} style={style} aria-hidden="true" />;
    case 'sklearn':
      return <SiScikitlearn className={className} style={style} aria-hidden="true" />;
    case 'postgresql':
      return <SiPostgresql className={className} style={style} aria-hidden="true" />;
    case 'mysql':
      return <SiMysql className={className} style={style} aria-hidden="true" />;
    case 'sqlite':
      return <SiSqlite className={className} style={style} aria-hidden="true" />;
    case 'ml':
      return <BrainCircuit className={className} style={style} aria-hidden="true" />;
    case 'git':
      return <SiGit className={className} style={style} aria-hidden="true" />;
    case 'github':
      return <SiGithub className={className} style={style} aria-hidden="true" />;
    case 'docker':
      return <SiDocker className={className} style={style} aria-hidden="true" />;
    case 'vscode':
      return <VscVscode className={className} style={style} aria-hidden="true" />;
    case 'gdrive':
      return <SiGoogledrive className={className} style={style} aria-hidden="true" />;
    case 'leetcode':
      return <SiLeetcode className={className} style={style} aria-hidden="true" />;
    case 'gfg':
      return <SiGeeksforgeeks className={className} style={style} aria-hidden="true" />;
    case 'dsa':
      return <Binary className={className} style={style} aria-hidden="true" />;
    case 'os':
      return <Cpu className={className} style={style} aria-hidden="true" />;
    case 'networks':
      return <Network className={className} style={style} aria-hidden="true" />;
    case 'oop':
      return <Boxes className={className} style={style} aria-hidden="true" />;
    default:
      return <Database className={className} style={style} aria-hidden="true" />;
  }
}
