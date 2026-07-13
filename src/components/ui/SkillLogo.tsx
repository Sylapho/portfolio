import {
  siCplusplus,
  siDocker,
  siExpress,
  siGit,
  siGithubactions,
  siGo,
  siJavascript,
  siJest,
  siLaravel,
  siMongodb,
  siMysql,
  siNestjs,
  siNextdotjs,
  siPostgresql,
  siPrisma,
  siReact,
  siTauri,
  siTypescript,
  type SimpleIcon,
} from 'simple-icons';

const skillLogos: Readonly<Record<string, SimpleIcon>> = {
  'C++': siCplusplus,
  Docker: siDocker,
  'Express.js': siExpress,
  Git: siGit,
  'GitHub Actions': siGithubactions,
  Go: siGo,
  JavaScript: siJavascript,
  Jest: siJest,
  Laravel: siLaravel,
  MongoDB: siMongodb,
  MySQL: siMysql,
  NestJS: siNestjs,
  'Next.js': siNextdotjs,
  PostgreSQL: siPostgresql,
  Prisma: siPrisma,
  React: siReact,
  Tauri: siTauri,
  TypeScript: siTypescript,
};

export interface SkillLogoProps {
  readonly name: string;
  readonly size?: number;
}

export function SkillLogo({ name, size = 16 }: SkillLogoProps): React.JSX.Element | null {
  const logo = skillLogos[name];

  if (!logo) {
    return null;
  }

  return (
    <svg
      aria-hidden="true"
      fill="currentColor"
      focusable="false"
      height={size}
      viewBox="0 0 24 24"
      width={size}
    >
      <path d={logo.path} />
    </svg>
  );
}
