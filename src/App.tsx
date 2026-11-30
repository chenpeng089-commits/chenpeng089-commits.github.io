import { Route, Routes } from 'react-router-dom';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { ScrollToHash } from './components/ScrollToHash';
import { HomePage } from './pages/HomePage';
import { ProjectPage } from './pages/ProjectPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { MotionEffects } from './components/MotionEffects';
import { VisitTracker } from './components/VisitTracker';

export function App() {
    return (
        <>
            <ScrollToHash />
            <MotionEffects />
            <VisitTracker />
            <a className="skip-link" href="#main">跳转到主要内容</a>
            <SiteHeader />
            <div id="main">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/projects" element={<ProjectsPage />} />
                    <Route path="/projects/:slug" element={<ProjectPage />} />
                    <Route path="*" element={<main className="container page-section"><h1>页面不存在</h1></main>} />
                </Routes>
            </div>
            <SiteFooter />
        </>
    );
}
