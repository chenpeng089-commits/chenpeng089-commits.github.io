import { createHmac, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { appendFileSync, existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const statePath = resolve('data/access.json');
const logPath = resolve('data/access-log.jsonl');
const envPath = resolve('.env.local');
const maxBodyBytes = 4096;
const attempts = new Map();

function readPasswordHash() {
    if (process.env.ADMIN_PASSWORD_HASH) return process.env.ADMIN_PASSWORD_HASH;
    if (existsSync(envPath)) {
        const match = readFileSync(envPath, 'utf8').match(/^ADMIN_PASSWORD_HASH=(.+)$/m);
        if (match) return match[1].trim();
    }
    throw new Error('ADMIN_PASSWORD_HASH is missing. Set it in the server environment.');
}

const passwordHash = readPasswordHash();
const [passwordSalt, passwordDigest] = passwordHash.split(':');
if (!passwordSalt || !passwordDigest || !/^[a-f0-9]+$/i.test(passwordDigest)) {
    throw new Error('ADMIN_PASSWORD_HASH must be salt:hex-digest.');
}

function passwordMatches(password, storedHash = passwordHash) {
    const [salt, digest] = storedHash.split(':');
    if (!salt || !digest || !/^[a-f0-9]+$/i.test(digest)) return false;
    const expected = Buffer.from(digest, 'hex');
    const actual = scryptSync(password, salt, expected.length);
    return timingSafeEqual(actual, expected);
}

function hashPassword(password) {
    const salt = randomBytes(16).toString('hex');
    return `${salt}:${scryptSync(password, salt, 64).toString('hex')}`;
}

function loadState() {
    if (existsSync(statePath)) return JSON.parse(readFileSync(statePath, 'utf8'));
    const initial = { mode: 'public', publicUntil: null, visitorPasswordHash: passwordHash, accessEpoch: 0, sessionSecret: randomBytes(32).toString('hex') };
    saveState(initial);
    return initial;
}

function saveState(next) {
    mkdirSync(resolve('data'), { recursive: true });
    const tempPath = `${statePath}.tmp`;
    writeFileSync(tempPath, JSON.stringify(next, null, 2), { mode: 0o600 });
    renameSync(tempPath, statePath);
}

const state = loadState();
const secret = Buffer.from(state.sessionSecret, 'hex');

function refreshState() {
    const latest = JSON.parse(readFileSync(statePath, 'utf8'));
    if (latest.sessionSecret !== state.sessionSecret) throw new Error('Access session key changed; restart the server.');
    state.mode = latest.mode;
    state.publicUntil = latest.publicUntil;
    state.visitorPasswordHash = latest.visitorPasswordHash;
    state.accessEpoch = latest.accessEpoch ?? 0;
}

function isPublic() {
    return state.mode === 'public' && (!state.publicUntil || Date.now() < Date.parse(state.publicUntil));
}

function signSession(role, hours) {
    const payload = Buffer.from(JSON.stringify({ role, exp: Date.now() + hours * 3600_000, epoch: role === 'visitor' ? (state.accessEpoch ?? 0) : undefined })).toString('base64url');
    const signature = createHmac('sha256', secret).update(payload).digest('base64url');
    return `${payload}.${signature}`;
}

function hasSession(req, role) {
    const cookieName = role === 'admin' ? 'portfolio_admin' : 'portfolio_access';
    const cookie = (req.headers.cookie ?? '').split(';').map((part) => part.trim()).find((part) => part.startsWith(`${cookieName}=`));
    if (!cookie) return false;
    const token = cookie.slice(cookieName.length + 1);
    const [payload, signature] = token.split('.');
    if (!payload || !signature) return false;
    const expected = createHmac('sha256', secret).update(payload).digest('base64url');
    const actualBuffer = Buffer.from(signature);
    const expectedBuffer = Buffer.from(expected);
    if (actualBuffer.length !== expectedBuffer.length || !timingSafeEqual(actualBuffer, expectedBuffer)) return false;
    try {
        const value = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
        return value.role === role && Number.isFinite(value.exp) && value.exp > Date.now() && (role !== 'visitor' || value.epoch === (state.accessEpoch ?? 0));
    } catch { return false; }
}

function setSessionCookie(req, res, role, hours) {
    const name = role === 'admin' ? 'portfolio_admin' : 'portfolio_access';
    const secure = req.socket.encrypted || req.headers['x-forwarded-proto'] === 'https';
    const cookie = `${name}=${signSession(role, hours)}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${hours * 3600}${secure ? '; Secure' : ''}`;
    const current = res.getHeader('Set-Cookie');
    res.setHeader('Set-Cookie', current ? [...(Array.isArray(current) ? current : [current]), cookie] : cookie);
}

function json(res, status, value) {
    res.statusCode = status;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify(value));
}

async function readJson(req) {
    let size = 0;
    const chunks = [];
    for await (const chunk of req) {
        size += chunk.length;
        if (size > maxBodyBytes) throw new Error('请求内容过大');
        chunks.push(chunk);
    }
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

function sameOrigin(req) {
    const origin = req.headers.origin;
    if (!origin) return true;
    try { return new URL(origin).host === req.headers.host; } catch { return false; }
}

function loginAllowed(req) {
    const key = visitorIp(req);
    const now = Date.now();
    const recent = (attempts.get(key) ?? []).filter((time) => now - time < 15 * 60_000);
    if (recent.length >= 8) return false;
    recent.push(now);
    attempts.set(key, recent);
    return true;
}

function clearAttempts(req) { attempts.delete(visitorIp(req)); }

function visitorIp(req) {
    if (process.env.TRUST_PROXY === '1' && typeof req.headers['x-forwarded-for'] === 'string') {
        return req.headers['x-forwarded-for'].split(',')[0].trim().slice(0, 80);
    }
    return (req.socket.remoteAddress ?? 'unknown').slice(0, 80);
}

function recordVisit(req, path, action, access) {
    mkdirSync(resolve('data'), { recursive: true });
    appendFileSync(logPath, JSON.stringify({ time: new Date().toISOString(), ip: visitorIp(req), path: String(path).slice(0, 500), action, access }) + '\n');
}

const gateHtml = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>访问验证 · By Arlo Chen</title><style>*{box-sizing:border-box}body{margin:0;min-height:100svh;display:grid;place-items:center;padding:24px;color:#f2f4f5;background:#080b0d;font-family:Arial,"Microsoft YaHei",sans-serif;background-image:linear-gradient(#86a9bd11 1px,transparent 1px),linear-gradient(90deg,#86a9bd11 1px,transparent 1px);background-size:96px 96px}.gate{width:min(100%,460px);padding:44px;border:1px solid #33424a;border-radius:20px;background:#10171b;box-shadow:0 28px 90px #0008}.mark{color:#a7d2e5;font:700 13px "Courier New",monospace;letter-spacing:.12em}h1{font-size:clamp(32px,7vw,46px);line-height:1.15;margin:30px 0 14px}p{color:#aab8be;line-height:1.7}label{display:block;margin:38px 0 10px;font-size:14px}input{width:100%;height:50px;padding:0 16px;border:1px solid #52636c;border-radius:8px;color:#fff;background:#080b0d;font-size:16px}input:focus{outline:2px solid #a7d2e5;outline-offset:2px}button{width:100%;height:50px;margin-top:14px;border:0;border-radius:8px;color:#061015;background:#a7d2e5;font-size:15px;font-weight:700;cursor:pointer}.error{min-height:24px;margin:12px 0 0;color:#ff9e9e;font-size:13px}</style></head><body><main class="gate"><span class="mark">✳ &nbsp; BY ARLO CHEN / PRIVATE ACCESS</span><h1>此网站当前为私密访问</h1><p>请输入访问密码，继续浏览作品与文章。</p><form id="form"><label for="password">访问密码</label><input id="password" name="password" type="password" autocomplete="current-password" required autofocus><button type="submit">进入网站 ↗</button><p class="error" id="error" role="alert"></p></form></main><script>document.getElementById('form').addEventListener('submit',async(e)=>{e.preventDefault();const button=e.target.querySelector('button');button.disabled=true;const error=document.getElementById('error');error.textContent='';try{const response=await fetch('/api/access/unlock',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password:document.getElementById('password').value})});if(!response.ok){const result=await response.json();throw Error(result.error||'验证失败')}location.reload()}catch(err){error.textContent=err.message;button.disabled=false}})</script></body></html>`;

export function createAccessMiddleware() {
    return (req, res, next) => {
        void (async () => {
            refreshState();
            res.setHeader('Cache-Control', 'private, no-store');
            res.setHeader('Vary', 'Cookie');
            res.setHeader('X-Content-Type-Options', 'nosniff');
            const path = new URL(req.url ?? '/', 'http://localhost').pathname;

            if (path === '/api/access/status' && req.method === 'GET') {
                return json(res, 200, { public: isPublic(), publicUntil: state.publicUntil, admin: hasSession(req, 'admin') });
            }
            if (path === '/api/access/logs' && req.method === 'GET') {
                if (!hasSession(req, 'admin')) return json(res, 403, { error: '请先完成管理员验证' });
                const offset = Number(new URL(req.url ?? '/', 'http://localhost').searchParams.get('offset') ?? 0);
                if (!Number.isSafeInteger(offset) || offset < 0) return json(res, 400, { error: '无效的页码' });
                const rows = existsSync(logPath) ? readFileSync(logPath, 'utf8').trim().split('\n').filter(Boolean).reverse() : [];
                const visits = rows.slice(offset, offset + 100).map((row) => JSON.parse(row));
                return json(res, 200, { visits, total: rows.length, nextOffset: offset + 100 < rows.length ? offset + 100 : null });
            }
            if (path === '/api/access/visit') {
                if (req.method !== 'POST') return json(res, 405, { error: '请求方式不支持' });
                if (!sameOrigin(req)) return json(res, 403, { error: '跨站请求被拒绝' });
                if (!isPublic() && !hasSession(req, 'admin') && !hasSession(req, 'visitor')) return json(res, 401, { error: '需要访问密码' });
                const body = await readJson(req);
                const visitedPath = typeof body.path === 'string' && body.path.startsWith('/') ? body.path : '/';
                recordVisit(req, visitedPath, '页面访问', 'allowed');
                res.statusCode = 204;
                return res.end();
            }
            if (path === '/api/access/visitor-password') {
                if (req.method !== 'POST') return json(res, 405, { error: '请求方式不支持' });
                if (!sameOrigin(req) || !hasSession(req, 'admin')) return json(res, 403, { error: '请先完成管理员验证' });
                const body = await readJson(req);
                if (typeof body.password !== 'string' || body.password.length < 6 || body.password.length > 128) return json(res, 400, { error: '访客密码需为 6–128 个字符' });
                state.visitorPasswordHash = hashPassword(body.password);
                state.accessEpoch = (state.accessEpoch ?? 0) + 1;
                saveState(state);
                recordVisit(req, path, '修改访客密码', 'allowed');
                return json(res, 200, { ok: true });
            }
            if (path === '/api/access/unlock' || path === '/api/access/admin') {
                if (req.method !== 'POST') return json(res, 405, { error: '请求方式不支持' });
                if (!sameOrigin(req)) return json(res, 403, { error: '跨站请求被拒绝' });
                if (!loginAllowed(req)) return json(res, 429, { error: '尝试次数过多，请 15 分钟后重试' });
                const body = await readJson(req);
                const adminPasswordValid = typeof body.password === 'string' && passwordMatches(body.password);
                const visitorPasswordValid = typeof body.password === 'string' && passwordMatches(body.password, state.visitorPasswordHash ?? passwordHash);
                if (path.endsWith('/admin') ? !adminPasswordValid : !(visitorPasswordValid || adminPasswordValid)) {
                    recordVisit(req, path, path.endsWith('/admin') ? '管理员验证失败' : '访问验证失败', 'denied');
                    return json(res, 401, { error: '密码错误' });
                }
                clearAttempts(req);
                setSessionCookie(req, res, 'visitor', 24 * 30);
                if (adminPasswordValid) setSessionCookie(req, res, 'admin', 1);
                recordVisit(req, path, adminPasswordValid ? '管理员验证成功' : '访问验证成功', 'allowed');
                return json(res, 200, { ok: true });
            }
            if (path === '/api/access/visibility') {
                if (req.method !== 'POST') return json(res, 405, { error: '请求方式不支持' });
                if (!sameOrigin(req) || !hasSession(req, 'admin')) return json(res, 403, { error: '请先完成管理员验证' });
                const body = await readJson(req);
                if (body.mode === 'private') {
                    state.mode = 'private';
                    state.publicUntil = null;
                    state.accessEpoch = (state.accessEpoch ?? 0) + 1;
                } else if (body.mode === 'public' && ['week', 'month', 'year'].includes(body.duration)) {
                    const until = new Date();
                    if (body.duration === 'week') until.setUTCDate(until.getUTCDate() + 7);
                    if (body.duration === 'month') until.setUTCMonth(until.getUTCMonth() + 1);
                    if (body.duration === 'year') until.setUTCFullYear(until.getUTCFullYear() + 1);
                    state.mode = 'public';
                    state.publicUntil = until.toISOString();
                } else return json(res, 400, { error: '无效的访问设置' });
                saveState(state);
                return json(res, 200, { public: isPublic(), publicUntil: state.publicUntil, admin: true });
            }
            if (path.startsWith('/api/access/')) return json(res, 404, { error: '接口不存在' });

            if (isPublic() || hasSession(req, 'admin') || hasSession(req, 'visitor')) {
                if (req.method === 'GET' && (req.headers.accept ?? '').includes('text/html')) recordVisit(req, path, '页面访问', 'allowed');
                return next();
            }
            const acceptsHtml = (req.headers.accept ?? '').includes('text/html');
            if (acceptsHtml && (req.method === 'GET' || req.method === 'HEAD')) {
                if (req.method === 'GET') recordVisit(req, path, '访问私密页面', 'denied');
                res.statusCode = 200;
                res.setHeader('Content-Type', 'text/html; charset=utf-8');
                return res.end(req.method === 'HEAD' ? undefined : gateHtml);
            }
            return json(res, 401, { error: '需要访问密码' });
        })().catch(() => json(res, 400, { error: '请求无效' }));
    };
}
