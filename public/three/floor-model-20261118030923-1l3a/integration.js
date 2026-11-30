const PROTOCOL = 'spatial-viewer/v1';

// Persisted in glTF extras. Repair duplicates when model instances are combined.
export function indexObjectIds(root) {
  const index = new Map(), pending = [];
  root.traverse(node => {
    const id = node.userData.viewerObjectId;
    if (typeof id === 'string' && /^obj-[a-f0-9-]{36}$/i.test(id) && !index.has(id)) index.set(id, node);
    else pending.push(node);
  });
  for (const node of pending) {
    let id;
    do { id = 'obj-' + node.uuid; if (index.has(id)) id = 'obj-' + crypto.randomUUID(); } while (index.has(id));
    node.userData.viewerObjectId = id;
    index.set(id, node);
  }
  return index;
}

function resourceUrl(value, base = location.href) {
  if (!value) return null;
  const url = new URL(value, base);
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error(`不支持的资源协议：${url.protocol}`);
  return url.href;
}

function originOf(value) {
  if (!value) return null;
  try {
    const url = new URL(value, location.href);
    return ['http:', 'https:'].includes(url.protocol) ? url.origin : null;
  } catch {
    return null;
  }
}

export function getRuntimeConfig() {
  const params = new URL(location.href).searchParams;
  return {
    sceneUrl: resourceUrl(params.get('scene') || '/scene-manifest.json'),
    modelUrl: resourceUrl(params.get('model')),
    campusId: (params.get('campusId') || params.get('campusid') || '').slice(0, 120),
    roomId: (params.get('roomId') || params.get('roomid') || '').slice(0, 120),
    embed: ['1', 'true', 'yes'].includes((params.get('embed') || '').toLowerCase()),
    parentOrigin: originOf(params.get('parentOrigin')),
  };
}

export async function fetchSceneManifest(url) {
  const response = await fetch(url, { cache: 'no-store', credentials: 'same-origin' });
  if (!response.ok) throw new Error(`场景清单读取失败（HTTP ${response.status}）`);
  const manifest = await response.json();
  if (manifest?.format !== 'spatial-scene-manifest' || manifest.version !== 1) {
    throw new Error('场景清单格式不受支持');
  }
  if (!Array.isArray(manifest.models) || !manifest.models.length || manifest.models.length > 200) {
    throw new Error('场景清单必须包含 1–200 个模型定义');
  }
  const base = new URL('.', url).href;
  manifest.models = manifest.models.map((entry, index) => {
    if (!entry || typeof entry !== 'object' || !entry.url) throw new Error(`第 ${index + 1} 个模型定义无效`);
    return { ...entry, id: String(entry.id || `model-${index + 1}`), url: resourceUrl(entry.url, base) };
  });
  return manifest;
}

export function createHostBridge({ config, onCommand, getState }) {
  const allowedOrigins = new Set([location.origin]);
  const referrerOrigin = originOf(document.referrer);
  let parentOrigin = config.parentOrigin || referrerOrigin;
  if (parentOrigin) allowedOrigins.add(parentOrigin);

  function configure(integration = {}) {
    for (const value of integration.allowedOrigins || []) {
      const origin = originOf(value);
      if (origin) allowedOrigins.add(origin);
    }
    if (!parentOrigin && integration.parentOrigin) parentOrigin = originOf(integration.parentOrigin);
    if (parentOrigin) allowedOrigins.add(parentOrigin);
  }

  function post(message) {
    if (window.parent === window || !parentOrigin) return false;
    window.parent.postMessage({ protocol: PROTOCOL, ...message }, parentOrigin);
    return true;
  }

  function emit(event, payload = {}) {
    return post({ type: 'event', event, payload });
  }

  async function receive(event) {
    if (event.source !== window.parent || !allowedOrigins.has(event.origin)) return;
    const message = event.data;
    if (!message || message.protocol !== PROTOCOL || message.type !== 'command' || typeof message.command !== 'string') return;
    const requestId = String(message.requestId || '').slice(0, 160);
    try {
      const result = message.command === 'get-state' ? getState() : await onCommand(message.command, message.payload || {});
      post({ type: 'response', requestId, ok: true, result });
    } catch (error) {
      post({ type: 'response', requestId, ok: false, error: error?.message || '命令执行失败' });
    }
  }

  window.addEventListener('message', receive);
  return { configure, emit, destroy: () => window.removeEventListener('message', receive), protocol: PROTOCOL };
}

