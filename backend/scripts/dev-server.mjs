#!/usr/bin/env node

import net from 'node:net';
import fs from 'node:fs';
import path from 'node:path';
import { spawn, execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const ENV_FILE = path.join(ROOT_DIR, '.env');

function readPortFromEnv() {
  if (process.env.PORT) return Number(process.env.PORT);
  if (fs.existsSync(ENV_FILE)) {
    const content = fs.readFileSync(ENV_FILE, 'utf8');
    const match = content.match(/^PORT=(\d+)/m);
    if (match) return Number(match[1]);
  }
  return 4000;
}

const PORT = readPortFromEnv();
const DATA_DIR = path.join(ROOT_DIR, 'data');
const PID_FILE = path.join(DATA_DIR, '.backend-dev.pid');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

function checkPortAvailability(port) {
  return new Promise((resolve) => {
    const server = net.createServer();
    server.once('error', () => resolve(false));
    server.once('listening', () => {
      server.close(() => resolve(true));
    });
    server.listen(port, '0.0.0.0');
  });
}

function getProcessOnPort(port) {
  try {
    const out = execSync(`lsof -ti :${port} -sTCP:LISTEN`, { encoding: 'utf8', stdio: ['pipe', 'pipe', 'ignore'] }).trim();
    if (out) {
      return out.split('\n').map((pid) => parseInt(pid, 10)).filter(Boolean);
    }
  } catch {}
  return [];
}

async function terminatePids(pids) {
  for (const p of pids) {
    try {
      process.kill(p, 'SIGTERM');
    } catch {}
  }
  await new Promise((r) => setTimeout(r, 500));
  for (const p of pids) {
    try {
      process.kill(p, 0);
      process.kill(p, 'SIGKILL');
    } catch {}
  }
  await new Promise((r) => setTimeout(r, 300));
}

async function start() {
  console.log('\n[Spanyx Backend] Initializing API server...');

  if (fs.existsSync(PID_FILE)) {
    try {
      const existingPid = parseInt(fs.readFileSync(PID_FILE, 'utf8').trim(), 10);
      if (existingPid && !isNaN(existingPid) && existingPid !== process.pid) {
        await terminatePids([existingPid]);
      }
    } catch {}
    try {
      fs.unlinkSync(PID_FILE);
    } catch {}
  }

  const isAvailable = await checkPortAvailability(PORT);
  if (!isAvailable) {
    const occupyingPids = getProcessOnPort(PORT);
    if (occupyingPids.length > 0) {
      console.warn(`[Spanyx Backend] Port ${PORT} is occupied by PID(s): ${occupyingPids.join(', ')}. Terminating...`);
      await terminatePids(occupyingPids);
    }
  }

  fs.writeFileSync(PID_FILE, String(process.pid));

  let childProcess = null;
  const cleanup = () => {
    if (childProcess && childProcess.pid) {
      try {
        process.kill(childProcess.pid, 'SIGTERM');
      } catch {}
    }
    try {
      if (fs.existsSync(PID_FILE)) fs.unlinkSync(PID_FILE);
    } catch {}
  };

  process.on('SIGINT', () => {
    cleanup();
    process.exit(0);
  });
  process.on('SIGTERM', () => {
    cleanup();
    process.exit(0);
  });
  process.on('exit', cleanup);

  const nodeArgs = ['--env-file-if-exists=.env', '--watch', 'src/server.ts'];
  childProcess = spawn(process.execPath, nodeArgs, {
    cwd: ROOT_DIR,
    stdio: 'inherit',
    env: {
      ...process.env,
      PORT: String(PORT),
    },
  });

  childProcess.on('close', (code) => {
    cleanup();
    process.exit(code || 0);
  });
}

start().catch((err) => {
  console.error('[Spanyx Backend] Fatal startup error:', err);
  process.exit(1);
});
