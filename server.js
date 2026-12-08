import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { randomBytes, randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ROOT_DIR = __dirname;
const SRC_DIR = path.resolve(ROOT_DIR, 'src');
const PUBLIC_DIR = path.resolve(ROOT_DIR, 'public');
const PUBLIC_ASSETS_DIR = path.resolve(PUBLIC_DIR, 'assets');
const STORE_PATH = path.resolve(ROOT_DIR, 'data', 'neon_store.json');
const INDEX_PATH = path.resolve(ROOT_DIR, 'index.html');

const PORT = Number(process.env.PORT) || 3000;
const MAX_BODY_BYTES = 64 * 1024; // 64 KB limit for contact payloads

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2'
};

// Serialize read-modify-write cycles on neon_store.json to prevent race conditions
let writeQueue = Promise.resolve();

function withStoreLock(task) {
  const next = writeQueue.then(task, task);
  writeQueue = next.catch(() => {});
  return next;
}

function setCommonHeaders(res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload, null, 2);
  setCommonHeaders(res);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Content-Length': Buffer.byteLength(body)
  });
  res.end(body);
}

function sendError(res, statusCode, message) {
  setCommonHeaders(res);
  res.writeHead(statusCode, {
    'Content-Type': 'text/plain; charset=utf-8',
    'Content-Length': Buffer.byteLength(message)
  });
  res.end(message);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let totalBytes = 0;
    let settled = false;

    req.on('data', (chunk) => {
      if (settled) return;
      totalBytes += chunk.length;
      if (totalBytes > MAX_BODY_BYTES) {
        settled = true;
        const err = new Error('Payload too large');
        err.statusCode = 413;
        reject(err);
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      if (settled) return;
      settled = true;
      const raw = Buffer.concat(chunks).toString('utf8').trim();
      if (!raw) {
        const err = new Error('Request body must not be empty');
        err.statusCode = 400;
        reject(err);
        return;
      }
      try {
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          const err = new Error('JSON body must be an object');
          err.statusCode = 400;
          reject(err);
          return;
        }
        resolve(parsed);
      } catch {
        const err = new Error('Invalid JSON payload');
        err.statusCode = 400;
        reject(err);
      }
    });

    req.on('error', (err) => {
      if (settled) return;
      settled = true;
      err.statusCode = 400;
      reject(err);
    });
  });
}

function resolveSafePath(baseDir, relativeSubpath) {
  // Strip any leading slashes so path.resolve treats it strictly relative to baseDir
  const cleaned = relativeSubpath.replace(/^\/+/, '');
  if (!cleaned) return null;
  const resolved = path.resolve(baseDir, cleaned);
  if (resolved !== baseDir && resolved.startsWith(baseDir + path.sep)) {
    return resolved;
  }
  return false; // Explicitly indicates path traversal attempt
}

function generateUniqueTicket(existingTransmissions) {
  const existing = new Set(
    existingTransmissions.map((item) => item?.ticket).filter(Boolean)
  );
  for (let attempt = 0; attempt < 32; attempt += 1) {
    const hex = randomBytes(2).toString('hex').toUpperCase();
    const candidate = `NEON-2027-${hex}`;
    if (!existing.has(candidate)) {
      return candidate;
    }
  }
  // Fallback using 3 bytes if the 4-hex space is heavily populated
  return `NEON-2027-${randomBytes(3).toString('hex').toUpperCase()}`;
}

async function handleHealth(res) {
  return sendJson(res, 200, {
    status: 'ONLINE',
    orchestrator: {
      planner: 'Neon',
      ui: 'Carbon',
      ux: 'Opus 5.5'
    },
    database: process.env.DATABASE_URL
      ? 'Neon Serverless Postgres'
      : 'Neon Local Replica Store',
    timestamp: new Date().toISOString()
  });
}

async function handleBootstrap(res) {
  const raw = await fs.readFile(STORE_PATH, 'utf8');
  const data = JSON.parse(raw);
  return sendJson(res, 200, data);
}

async function handleContact(req, res) {
  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    return sendJson(res, err.statusCode || 400, {
      ok: false,
      error: err.message
    });
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const projectType =
    typeof body.projectType === 'string' && body.projectType.trim()
      ? body.projectType.trim()
      : 'Custom Sprint';
  const timeline =
    typeof body.timeline === 'string' && body.timeline.trim()
      ? body.timeline.trim()
      : 'Q1 2027';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  const errors = [];
  if (!name) {
    errors.push('name must be a non-empty string');
  }
  if (!email || !email.includes('@') || !/^[^\s@]+@[^\s@]+$/.test(email)) {
    errors.push('email must be a valid email address containing "@"');
  }
  if (message.length < 5) {
    errors.push('message must be at least 5 characters long');
  }

  if (errors.length > 0) {
    return sendJson(res, 400, {
      ok: false,
      error: errors.join('; '),
      details: errors
    });
  }

  const transmission = await withStoreLock(async () => {
    const raw = await fs.readFile(STORE_PATH, 'utf8');
    const store = JSON.parse(raw);
    if (!Array.isArray(store.transmissions)) {
      store.transmissions = [];
    }

    const record = {
      id: randomUUID(),
      ticket: generateUniqueTicket(store.transmissions),
      name,
      email,
      projectType,
      timeline,
      message,
      createdAt: new Date().toISOString()
    };

    store.transmissions.push(record);
    await fs.writeFile(STORE_PATH, `${JSON.stringify(store, null, 2)}\n`, 'utf8');
    return record;
  });

  return sendJson(res, 201, {
    ok: true,
    transmission
  });
}

async function handleStatic(req, res, pathname) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return sendError(res, 405, 'Method Not Allowed');
  }

  let filePath = null;

  if (pathname === '/' || pathname === '/index.html') {
    filePath = INDEX_PATH;
  } else if (pathname.startsWith('/src/')) {
    filePath = resolveSafePath(SRC_DIR, pathname.slice('/src/'.length));
  } else if (pathname.startsWith('/public/')) {
    filePath = resolveSafePath(PUBLIC_DIR, pathname.slice('/public/'.length));
  } else if (pathname.startsWith('/assets/')) {
    filePath = resolveSafePath(PUBLIC_ASSETS_DIR, pathname.slice('/assets/'.length));
  } else {
    return sendError(res, 404, 'Not Found');
  }

  if (filePath === false) {
    return sendError(res, 403, 'Forbidden');
  }
  if (!filePath) {
    return sendError(res, 404, 'Not Found');
  }

  let stats;
  try {
    stats = await fs.stat(filePath);
  } catch (err) {
    if (err?.code === 'ENOENT' || err?.code === 'ENOTDIR') {
      return sendError(res, 404, 'Not Found');
    }
    throw err;
  }

  if (!stats.isFile()) {
    return sendError(res, 404, 'Not Found');
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const content = await fs.readFile(filePath);

  setCommonHeaders(res);
  res.writeHead(200, {
    'Content-Type': contentType,
    'Content-Length': content.byteLength,
    'Cache-Control': 'no-cache'
  });

  if (req.method === 'HEAD') {
    res.end();
    return;
  }
  res.end(content);
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.method === 'OPTIONS') {
      setCommonHeaders(res);
      res.writeHead(204);
      res.end();
      return;
    }

    const parsedUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    let pathname;
    try {
      pathname = decodeURIComponent(parsedUrl.pathname);
    } catch {
      return sendJson(res, 400, { ok: false, error: 'Malformed URL path' });
    }

    if (pathname.includes('\0')) {
      return sendError(res, 400, 'Bad Request');
    }

    if (pathname === '/api/health' && req.method === 'GET') {
      return await handleHealth(res);
    }
    if (pathname === '/api/bootstrap' && req.method === 'GET') {
      return await handleBootstrap(res);
    }
    if (pathname === '/api/contact' && req.method === 'POST') {
      return await handleContact(req, res);
    }
    if (pathname.startsWith('/api/')) {
      return sendJson(res, 404, { ok: false, error: 'API route not found' });
    }

    return await handleStatic(req, res, pathname);
  } catch (err) {
    console.error('[neon-server] Unhandled error:', err);
    if (!res.headersSent) {
      return sendJson(res, 500, {
        ok: false,
        error: 'Internal Server Error'
      });
    }
    res.end();
  }
});

const HOST = process.env.HOST || '127.0.0.1';
server.listen(PORT, HOST, () => {
  const mode = process.env.DATABASE_URL
    ? 'Neon Serverless Postgres'
    : 'Neon Local Replica Store';
  console.log(`[Neon Server] ONLINE on http://localhost:${PORT} (bound ${HOST}, ${mode})`);
});

export default server;
