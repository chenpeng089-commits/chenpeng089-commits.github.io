import { HeroParticles } from '../components/HeroParticles';
import { ProcessIllustration } from '../components/ProcessIllustration';
import { SelectedWork } from '../components/SelectedWork';
import { Link } from 'react-router-dom';

export function HomePage() {
    return (
        <>
            <section className="home-hero home-hero--centered home-hero--split section-shell" id="top" aria-labelledby="intro-title">
                <HeroParticles />
                <div className="hero-main">
                    <div className="hero-copy">
                        <span className="eyebrow">DIGITAL PRODUCT / FROM IDEA TO DELIVERY</span>
                        <h1 id="intro-title"><span className="hero-greeting">嗨<span className="hero-punctuation">，</span>我是</span><em>陈鹏</em></h1>
                        <p className="hero-role">专注数字产品的界面逻辑<br />与用户体验。</p>
                        <p className="hero-description">从需求梳理、原型推演到视觉表达与重构落地，推动想法成为清晰、可用的产品。</p>
                        <div className="hero-actions"><Link className="hero-primary" to="/#work">查看作品 <span aria-hidden="true">↘</span></Link><Link className="hero-secondary" to="/#contact">联系我 <span aria-hidden="true">↗</span></Link></div>
                    </div>
                    <ProcessIllustration />
                </div>
            </section>
            <SelectedWork />
            <section className="designer-intro section-shell" id="contact" aria-labelledby="designer-title"><div data-reveal><span className="eyebrow">DESIGNER / CONTACT</span><h2 id="designer-title">设计师介绍</h2><p>个人介绍与联系方式将在这里呈现。</p></div></section>
        </>
    );
}
