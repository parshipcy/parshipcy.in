import cursor from '../assets/skills/cursor.svg';
import docker from '../assets/skills/docker.svg';
import express from '../assets/skills/express.svg';
import git from '../assets/skills/git.svg';
import javascript from '../assets/skills/javascript.svg';
import jwt from '../assets/skills/jwt.svg';
import mongodb from '../assets/skills/mongodb.svg';
import mysql from '../assets/skills/mysql.svg';
import nodejs from '../assets/skills/nodejs.svg';
import postman from '../assets/skills/postman.svg';
import python from '../assets/skills/python.svg';
import react from '../assets/skills/react.svg';
import redis from '../assets/skills/redis.svg';
import socketio from '../assets/skills/socketio.svg';
import sql from '../assets/skills/sql.svg';
import testinglibrary from '../assets/skills/testinglibrary.svg';
import typescript from '../assets/skills/typescript.svg';
import vercel from '../assets/skills/vercel.svg';
import vitest from '../assets/skills/vitest.svg';
import vscode from '../assets/skills/vscode.svg';
import yaml from '../assets/skills/yaml.svg';

export const SKILL_ICONS = {
  cursor,
  docker,
  express,
  git,
  javascript,
  jwt,
  mongodb,
  mysql,
  nodejs,
  postman,
  python,
  react,
  redis,
  socketio,
  sql,
  testinglibrary,
  typescript,
  vercel,
  vitest,
  vscode,
  yaml,
};

const META = {
  javascript: { icon: 'javascript', invert: false },
  python: { icon: 'python', invert: false },
  typescript: { icon: 'typescript', invert: false },
  sql: { icon: 'sql', invert: false },
  vercel: { icon: 'vercel', invert: true },
  cursor: { icon: 'cursor', invert: true },
  'vs code': { icon: 'vscode', invert: false },
  vscode: { icon: 'vscode', invert: false },
  react: { icon: 'react', invert: false },
  'react testing library': { icon: 'testinglibrary', invert: false },
  'node.js': { icon: 'nodejs', invert: false },
  nodejs: { icon: 'nodejs', invert: false },
  'express.js': { icon: 'express', invert: false },
  express: { icon: 'express', invert: false },
  mongodb: { icon: 'mongodb', invert: false },
  redis: { icon: 'redis', invert: false },
  mysql: { icon: 'mysql', invert: false },
  yaml: { icon: 'yaml', invert: false },
  docker: { icon: 'docker', invert: false },
  git: { icon: 'git', invert: false },
  postman: { icon: 'postman', invert: false },
  vitest: { icon: 'vitest', invert: false },
  'socket.io': { icon: 'socketio', invert: true },
  socketio: { icon: 'socketio', invert: true },
  jwt: { icon: 'jwt', invert: true },
};

export function getSkillIcon(name) {
  const meta = META[String(name || '').trim().toLowerCase()];
  if (!meta) return null;
  return {
    src: SKILL_ICONS[meta.icon],
    invert: meta.invert,
  };
}
