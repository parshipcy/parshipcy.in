import { SKILLS } from '../data/content';
import { SectionHead } from './SectionHead';
import cursor from '../assets/skills/cursor.svg';
import docker from '../assets/skills/docker.svg';
import express from '../assets/skills/express.svg';
import git from '../assets/skills/git.svg';
import javascript from '../assets/skills/javascript.svg';
import mongodb from '../assets/skills/mongodb.svg';
import mysql from '../assets/skills/mysql.svg';
import nodejs from '../assets/skills/nodejs.svg';
import postman from '../assets/skills/postman.svg';
import python from '../assets/skills/python.svg';
import react from '../assets/skills/react.svg';
import redis from '../assets/skills/redis.svg';
import sql from '../assets/skills/sql.svg';
import testinglibrary from '../assets/skills/testinglibrary.svg';
import typescript from '../assets/skills/typescript.svg';
import vercel from '../assets/skills/vercel.svg';
import vscode from '../assets/skills/vscode.svg';
import yaml from '../assets/skills/yaml.svg';

const ICONS = {
  cursor,
  docker,
  express,
  git,
  javascript,
  mongodb,
  mysql,
  nodejs,
  postman,
  python,
  react,
  redis,
  sql,
  testinglibrary,
  typescript,
  vercel,
  vscode,
  yaml,
};

export function SkillsSection() {
  return (
    <section id="skills" className="sec band" aria-labelledby="h-skills">
      <SectionHead id="h-skills" title="Skills" />
      <ul className="skill-row rv">
        {SKILLS.map((skill) => (
          <li key={skill.name}>
            <span className="skill-chip">
              <img
                className={
                  skill.invert ? 'skill-logo skill-logo-invert' : 'skill-logo'
                }
                src={ICONS[skill.icon]}
                alt=""
                width="16"
                height="16"
              />
              {skill.name}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
