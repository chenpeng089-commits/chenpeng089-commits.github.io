import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';

type AccessStatus = { public: boolean; publicUntil: string | null; admin: boolean };
type Visit = { time: string; ip: string; path: string; action: string; access: string };
type LogPage = { visits: Visit[]; total: number; nextOffset: number | null };

async function postJson(url: string, body: object) {
    const response = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error ?? '操作失败');
    return result;
}

export function AccessSettings({ onClose }: { onClose: () => void }) {
    const [status, setStatus] = useState<AccessStatus | null>(null);
    const [password, setPassword] = useState('');
    const [visitorPassword, setVisitorPassword] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);
    const [showLogs, setShowLogs] = useState(false);
    const [logs, setLogs] = useState<LogPage | null>(null);
    const [logOffset, setLogOffset] = useState(0);

    useEffect(() => {
        const previous = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
        window.addEventListener('keydown', onKeyDown);
        fetch('/api/access/status').then((response) => response.json()).then(setStatus).catch(() => setError('无法读取访问设置'));
        return () => { document.body.style.overflow = previous; window.removeEventListener('keydown', onKeyDown); };
    }, [onClose]);

    async function unlock(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setBusy(true); setError('');
        try {
            await postJson('/api/access/admin', { password });
            setPassword('');
            const response = await fetch('/api/access/status');
            setStatus(await response.json());
        } catch (cause) { setError(cause instanceof Error ? cause.message : '验证失败'); }
        finally { setBusy(false); }
    }

    async function setVisibility(mode: 'private' | 'public', duration?: 'week' | 'month' | 'year') {
        setBusy(true); setError(''); setMessage('');
        try { setStatus(await postJson('/api/access/visibility', { mode, duration })); }
        catch (cause) { setError(cause instanceof Error ? cause.message : '保存失败'); }
        finally { setBusy(false); }
    }

    async function updateVisitorPassword(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setBusy(true); setError(''); setMessage('');
        try {
            await postJson('/api/access/visitor-password', { password: visitorPassword });
            setVisitorPassword('');
            setMessage('访客密码已更新，原有访客会话已失效。');
        } catch (cause) { setError(cause instanceof Error ? cause.message : '更新失败'); }
        finally { setBusy(false); }
    }

    async function loadLogs(offset = 0) {
        setBusy(true); setError('');
        try {
            const response = await fetch(`/api/access/logs?offset=${offset}`);
            const result = await response.json();
            if (!response.ok) throw new Error(result.error ?? '读取日志失败');
            setLogs(result); setLogOffset(offset); setShowLogs(true);
        } catch (cause) { setError(cause instanceof Error ? cause.message : '读取日志失败'); }
        finally { setBusy(false); }
    }

    return <div className="access-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
        <section className="access-dialog" role="dialog" aria-modal="true" aria-labelledby="access-title">
            <div className="access-dialog-top"><span className="eyebrow">PRIVATE CONTROL / 访问设置</span><button type="button" onClick={onClose} aria-label="关闭访问设置">✕</button></div>
            <h2 id="access-title">网站访问控制</h2>
            {!status && !error && <p>正在读取当前设置…</p>}
            {status && !status.admin && <form onSubmit={unlock}>
                <p>输入管理员密码后，可设置公开期限、切换私密访问并查看访客记录。</p>
                <label htmlFor="admin-password">管理员密码</label>
                <input id="admin-password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" required autoFocus />
                <button className="access-primary" type="submit" disabled={busy}>验证并进入设置 ↗</button>
            </form>}
            {status?.admin && <>
                <div className="access-current"><span>当前状态</span><strong>{status.public ? '公开访问' : '私密访问'}</strong><small>{status.publicUntil && status.public ? `公开至 ${new Date(status.publicUntil).toLocaleString('zh-CN')}` : status.public ? '尚未设置截止时间' : '访客需要密码才能进入'}</small></div>
                <div className="access-actions"><span className="eyebrow">VISIBILITY / 公开期限</span><div className="access-duration-buttons">
                    <button type="button" disabled={busy} onClick={() => setVisibility('public', 'week')}>公开一周</button>
                    <button type="button" disabled={busy} onClick={() => setVisibility('public', 'month')}>公开一月</button>
                    <button type="button" disabled={busy} onClick={() => setVisibility('public', 'year')}>公开一年</button>
                    <button type="button" disabled={busy} onClick={() => setVisibility('private')}>设为私密</button>
                </div></div>
                <form className="access-visitor-form" onSubmit={updateVisitorPassword}>
                    <span className="eyebrow">VISITOR PASSWORD / 访客密码</span>
                    <p>私密状态下访客使用此密码进入。建议设置与管理员密码不同的密码。</p>
                    <label htmlFor="visitor-password">新访客密码</label>
                    <div><input id="visitor-password" type="password" value={visitorPassword} onChange={(event) => setVisitorPassword(event.target.value)} minLength={6} maxLength={128} autoComplete="new-password" required /><button type="submit" disabled={busy}>更新密码</button></div>
                </form>
                <div className="access-logs-heading"><span className="eyebrow">VISITOR LOG / 访客记录</span><button type="button" disabled={busy} onClick={() => loadLogs(0)}>{showLogs ? '刷新日志' : '查看访问日志'} ↗</button></div>
                {showLogs && logs && <div className="access-logs"><p>共 {logs.total} 条记录。IP 由服务器记录，时间按本地时区显示。</p><div className="access-logs-scroll"><table><thead><tr><th>时间</th><th>IP</th><th>页面</th><th>事件</th></tr></thead><tbody>{logs.visits.map((visit, index) => <tr key={`${visit.time}-${index}`}><td>{new Date(visit.time).toLocaleString('zh-CN')}</td><td>{visit.ip}</td><td title={visit.path}>{visit.path}</td><td>{visit.action}{visit.access === 'denied' ? ' · 未授权' : ''}</td></tr>)}</tbody></table></div><div className="access-log-pages"><button type="button" disabled={busy || logOffset === 0} onClick={() => loadLogs(Math.max(0, logOffset - 100))}>上一页</button><span>{logs.total ? `${logOffset + 1}–${logOffset + logs.visits.length}` : '0'} / {logs.total}</span><button type="button" disabled={busy || logs.nextOffset === null} onClick={() => loadLogs(logs.nextOffset ?? 0)}>下一页</button></div></div>}
            </>}
            {error && <p className="access-error" role="alert">{error}</p>}
            {message && <p className="access-message" role="status">{message}</p>}
        </section>
    </div>;
}
