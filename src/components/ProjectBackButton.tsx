import { useNavigate } from 'react-router-dom';

export function ProjectBackButton({ className = 'story-back' }: { className?: string }) {
    const navigate = useNavigate();

    function goBack() {
        const routerIndex = window.history.state?.idx;
        if (typeof routerIndex === 'number' && routerIndex > 0) {
            navigate(-1);
            return;
        }

        if (document.referrer) {
            const previous = new URL(document.referrer);
            if (previous.origin === window.location.origin && previous.pathname !== window.location.pathname) {
                navigate(previous.pathname + previous.search + previous.hash);
                return;
            }
        }

        navigate('/');
    }

    return <button className={className} type="button" onClick={goBack} aria-label="返回上一页" title="返回上一页">
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M19 12H5m0 0 6-6m-6 6 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </button>;
}
