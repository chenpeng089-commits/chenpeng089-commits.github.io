import { HeroParticles } from '../components/HeroParticles';
import { ProcessIllustration } from '../components/ProcessIllustration';
import { SelectedWork } from '../components/SelectedWork';
import { Link } from 'react-router-dom';
import type { PointerEvent } from 'react';

function moveTextGlow(event: PointerEvent<HTMLDivElement>) {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const text = target.closest<HTMLElement>('.hero-gradient-text');
    if (!text || !event.currentTarget.contains(text)) return;
    const bounds = text.getBoundingClientRect();
    text.style.setProperty('--glow-x', `${event.clientX - bounds.left}px`);
    text.style.setProperty('--glow-y', `${event.clientY - bounds.top}px`);
}

export function HomePage() {
    return (
        <>
            <section className="home-hero home-hero--centered home-hero--split section-shell" id="top" aria-labelledby="intro-title">
                <HeroParticles />
                <div className="hero-main">
                    <div className="hero-copy" onPointerMove={moveTextGlow}>
                        <span className="eyebrow hero-gradient-text">DIGITAL PRODUCT / FROM IDEA TO DELIVERY</span>
                        <h1 id="intro-title"><span className="hero-greeting hero-gradient-text">嗨<span className="hero-punctuation">，</span>我是</span><em className="hero-gradient-text">陈鹏</em></h1>
                        <p className="hero-role hero-gradient-text">8年+ B端和G端数字化产品设计经验</p>
                        <p className="hero-description hero-gradient-text">从需求梳理、原型推演到视觉表达与重构落地，推动想法成为清晰、可用的产品。</p>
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
