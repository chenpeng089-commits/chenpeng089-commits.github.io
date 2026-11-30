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

    return <button className={className} type="button" onClick={goBack}>
        <span aria-hidden="true">←</span> 返回上一页
    </button>;
}
