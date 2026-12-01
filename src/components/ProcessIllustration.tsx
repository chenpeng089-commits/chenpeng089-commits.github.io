export function ProcessIllustration() {
    return (
        <div className="process-visual">
            <svg viewBox="0 0 760 600" role="img" aria-labelledby="process-title process-description" xmlns="http://www.w3.org/2000/svg">
                <title id="process-title">数字产品从需求到落地的工作流程</title>
                <desc id="process-description">四张沿路径依次排列的卡片，展示需求梳理、原型推演、视觉表达和重构落地。</desc>
                <defs>
                    <linearGradient id="process-card-fill" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#172a35"/><stop offset="1" stopColor="#0b141b"/></linearGradient>
                    <linearGradient id="process-trace-stroke" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#8dc6d8"/><stop offset=".55" stopColor="#c6a9d2"/><stop offset="1" stopColor="#b8e0d7"/></linearGradient>
                    <filter id="process-shadow"><feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="#000" floodOpacity=".55"/></filter>
                    <filter id="process-trace-glow"><feGaussianBlur stdDeviation="7"/></filter>
                </defs>

                <g className="process-stage process-stage--one" transform="translate(35 70)" filter="url(#process-shadow)">
                    <rect className="process-card-frame" width="190" height="150" rx="14" fill="url(#process-card-fill)" stroke="#517184" strokeOpacity=".8" />
                    <rect className="process-card-accent" x="0" y="0" width="190" height="4" rx="2" fill="#86bdd1" />
                    <text x="20" y="30" fill="#84a7b7" fontSize="10" fontFamily="monospace" letterSpacing="2">01 / INPUT</text>
                    <text x="20" y="67" fill="#f0f5f5" fontSize="29" fontWeight="700" fontFamily="Microsoft YaHei, Arial">需求梳理</text>
                    <circle cx="27" cy="100" r="5" fill="#89c2d1" /><path d="M43 100h111M20 120h120" stroke="#7092a2" strokeWidth="5" strokeLinecap="round" opacity=".55" />
                </g>

                <g className="process-stage process-stage--two" transform="translate(210 175)" filter="url(#process-shadow)">
                    <rect className="process-card-frame" width="190" height="150" rx="14" fill="url(#process-card-fill)" stroke="#517184" strokeOpacity=".8" />
                    <rect className="process-card-accent" x="0" y="0" width="190" height="4" rx="2" fill="#91b7c8" />
                    <text x="20" y="30" fill="#84a7b7" fontSize="10" fontFamily="monospace" letterSpacing="2">02 / STRUCTURE</text>
                    <text x="20" y="67" fill="#f0f5f5" fontSize="29" fontWeight="700" fontFamily="Microsoft YaHei, Arial">原型推演</text>
                    <rect x="20" y="84" width="150" height="48" rx="4" fill="none" stroke="#8eafbf" opacity=".75" />
                    <path d="M62 84v48M74 97h75M74 108h58M74 119h67" stroke="#8eafbf" strokeWidth="3" strokeLinecap="round" opacity=".6" />
                </g>

                <g className="process-stage process-stage--three" transform="translate(385 280)" filter="url(#process-shadow)">
                    <rect className="process-card-frame" width="190" height="150" rx="14" fill="url(#process-card-fill)" stroke="#677c91" strokeOpacity=".8" />
                    <rect className="process-card-accent" x="0" y="0" width="190" height="4" rx="2" fill="#b2a9d3" />
                    <text x="20" y="30" fill="#a0a1bc" fontSize="10" fontFamily="monospace" letterSpacing="2">03 / VISUAL</text>
                    <text x="20" y="67" fill="#f0f5f5" fontSize="29" fontWeight="700" fontFamily="Microsoft YaHei, Arial">视觉表达</text>
                    <rect x="20" y="87" width="45" height="42" rx="6" fill="#86bed0" /><rect x="74" y="87" width="45" height="42" rx="6" fill="#b8a6c8" /><rect x="128" y="87" width="42" height="42" rx="6" fill="#e2e8e9" />
                </g>

                <g className="process-stage process-stage--four" transform="translate(545 385)" filter="url(#process-shadow)">
                    <rect className="process-card-frame" width="190" height="150" rx="14" fill="url(#process-card-fill)" stroke="#788fa0" strokeOpacity=".85" />
                    <rect className="process-card-accent" x="0" y="0" width="190" height="4" rx="2" fill="#bfd4dc" />
                    <text x="20" y="30" fill="#a2b8c1" fontSize="10" fontFamily="monospace" letterSpacing="2">04 / DELIVERY</text>
                    <text x="20" y="67" fill="#f0f5f5" fontSize="29" fontWeight="700" fontFamily="Microsoft YaHei, Arial">重构落地</text>
                    <rect x="20" y="84" width="150" height="48" rx="5" fill="#162b35" stroke="#7aa7b9" />
                    <path d="M36 100l-8 8 8 8M69 100l8 8-8 8M48 119l10-22" fill="none" stroke="#9fc8d5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="150" cy="108" r="10" fill="#9fcabf" /><path d="M145 108l4 4 7-8" fill="none" stroke="#102c2a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </g>

                <g className="process-links" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <path className="process-link-base" d="M225 145 H270 Q280 145 280 155 V175" />
                    <path className="process-link process-link--glow process-link--one" d="M225 145 H270 Q280 145 280 155 V175" pathLength="100" />
                    <path className="process-link process-link--one" d="M225 145 H270 Q280 145 280 155 V175" pathLength="100" />
                    <path className="process-link-base" d="M400 250 H445 Q455 250 455 260 V280" />
                    <path className="process-link process-link--glow process-link--two" d="M400 250 H445 Q455 250 455 260 V280" pathLength="100" />
                    <path className="process-link process-link--two" d="M400 250 H445 Q455 250 455 260 V280" pathLength="100" />
                    <path className="process-link-base" d="M575 355 H620 Q630 355 630 365 V385" />
                    <path className="process-link process-link--glow process-link--three" d="M575 355 H620 Q630 355 630 365 V385" pathLength="100" />
                    <path className="process-link process-link--three" d="M575 355 H620 Q630 355 630 365 V385" pathLength="100" />
                </g>

            </svg>
        </div>
    );
}
