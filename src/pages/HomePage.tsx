import { HeroParticles } from '../components/HeroParticles';
import { ProcessIllustration } from '../components/ProcessIllustration';
import { SelectedWork } from '../components/SelectedWork';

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
                        <div className="hero-actions"><a className="hero-primary" href="#work">查看作品 <span aria-hidden="true">↘</span></a><a className="hero-secondary" href="#about">关于我 <span aria-hidden="true">↗</span></a></div>
                    </div>
                    <ProcessIllustration />
                </div>
            </section>
            <SelectedWork />
            <section className="statement-section section-shell" id="about" aria-labelledby="about-title"><div data-reveal><span className="eyebrow">A WAY OF THINKING</span><h2 id="about-title">设计，是不断地<br /><em>重新看见。</em></h2><div className="statement-bottom"><p>从概念与策略出发，建立鲜明的视觉语言，再把每个细节放进真实体验中反复打磨。</p><span>关于设计师 / 等待补充真实资料</span></div></div></section>
            <section className="contact-section section-shell" id="contact" aria-labelledby="contact-title"><div data-reveal><span className="eyebrow">NEXT IDEA STARTS HERE</span><h2 id="contact-title">有想法，<br /><em>就让它发生。</em></h2><p>真实联系方式将在提供后加入。</p></div><span className="contact-star" aria-hidden="true">✳</span></section>
        </>
    );
}
