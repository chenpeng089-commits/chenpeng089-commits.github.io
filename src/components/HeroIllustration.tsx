export function HeroIllustration() {
    return (
        <div className="hero-illustration">
            <svg viewBox="0 0 900 720" role="img" aria-labelledby="hero-art-title hero-art-description" xmlns="http://www.w3.org/2000/svg">
                <title id="hero-art-title">设计工作台插画</title>
                <desc id="hero-art-description">一只好奇的小小创意精灵从打开的设计手册后探出头，周围漂浮着色卡、草图卡片与铅笔。</desc>
                <defs>
                    <linearGradient id="halo" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#24435d"/><stop offset="1" stopColor="#132c3a"/></linearGradient>
                    <linearGradient id="paper" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#dbe5e7"/><stop offset="1" stopColor="#acbec4"/></linearGradient>
                    <linearGradient id="sprite" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#365a72"/><stop offset="1" stopColor="#162838"/></linearGradient>
                    <filter id="softShadow"><feDropShadow dx="0" dy="16" stdDeviation="18" floodColor="#28375d" floodOpacity=".2"/></filter>
                </defs>

                <circle cx="490" cy="348" r="290" fill="url(#halo)"/>
                <circle cx="490" cy="348" r="320" fill="none" stroke="#9db5dc" strokeWidth="1.5" strokeDasharray="8 12"/>
                <path d="M80 264C190 117 332 130 431 185S693 299 805 145" fill="none" stroke="#6585e7" strokeWidth="2" strokeDasharray="5 10"/>
                <circle cx="180" cy="185" r="9" fill="#3249df"/><circle cx="786" cy="149" r="10" fill="#ffae69"/><circle cx="750" cy="407" r="7" fill="#3249df"/>

                <g className="illustration-float illustration-float--slow" filter="url(#softShadow)" transform="rotate(-9 183 277)">
                    <rect x="93" y="197" width="172" height="182" rx="16" fill="#fffef8"/>
                    <rect x="112" y="218" width="55" height="7" rx="3" fill="#3249df"/>
                    <text x="112" y="256" fill="#172127" fontFamily="Arial" fontSize="17" fontWeight="700">RESEARCH</text>
                    <circle cx="179" cy="311" r="37" fill="#d6e5ff"/><circle cx="179" cy="311" r="21" fill="none" stroke="#3249df" strokeWidth="5"/><path d="M197 329l29 27" stroke="#3249df" strokeWidth="7" strokeLinecap="round"/>
                    <text x="112" y="362" fill="#7b8585" fontFamily="monospace" fontSize="13">FIND THE WHY.</text>
                </g>

                <g className="illustration-float illustration-float--fast" filter="url(#softShadow)" transform="rotate(10 725 267)">
                    <rect x="656" y="158" width="151" height="180" rx="16" fill="#fffef8"/>
                    <rect x="676" y="181" width="55" height="7" rx="3" fill="#f4955a"/>
                    <text x="676" y="218" fill="#172127" fontFamily="Arial" fontSize="17" fontWeight="700">IDEATION</text>
                    <path d="M717 261c-25-19-49 17-26 34 19 15 39-7 28-21 23-16 47 15 24 32" fill="none" stroke="#f4955a" strokeWidth="7" strokeLinecap="round"/>
                    <circle cx="717" cy="261" r="8" fill="#3249df"/>
                    <text x="676" y="319" fill="#7b8585" fontFamily="monospace" fontSize="13">MAKE IT REAL.</text>
                </g>

                <g className="illustration-pencil" transform="rotate(33 700 485)">
                    <rect x="688" y="348" width="24" height="214" rx="11" fill="#3249df"/>
                    <rect x="688" y="359" width="24" height="30" fill="#a8e0d4"/>
                    <path d="M688 559h24l-12 31z" fill="#f9c88f"/><path d="M695 577h10l-5 13z" fill="#172127"/>
                </g>

                <g className="illustration-sprite" filter="url(#softShadow)">
                    <path d="M325 495c-44-85-13-199 87-217 27-53 108-56 138-9 117 5 144 160 88 232z" fill="url(#sprite)"/>
                    <path d="M358 301l-41-66 88 32M576 281l61-58-10 95" fill="#263860" stroke="#172127" strokeWidth="8" strokeLinejoin="round"/>
                    <ellipse cx="427" cy="388" rx="34" ry="40" fill="#fffef8"/><ellipse cx="545" cy="388" rx="34" ry="40" fill="#fffef8"/>
                    <circle cx="438" cy="396" r="15" fill="#172127"/><circle cx="535" cy="396" r="15" fill="#172127"/>
                    <circle cx="444" cy="388" r="5" fill="white"/><circle cx="541" cy="388" r="5" fill="white"/>
                    <path d="M477 426l17 2-9 9z" fill="#ffae69"/><path d="M470 447q18 16 34 0" fill="none" stroke="#ffae69" strokeWidth="4" strokeLinecap="round"/>
                    <circle cx="367" cy="437" r="15" fill="#f4955a" opacity=".65"/><circle cx="601" cy="437" r="15" fill="#f4955a" opacity=".65"/>
                </g>

                <g className="illustration-book" filter="url(#softShadow)">
                    <path d="M143 503q155-74 342 10 186-84 348-10l-15 152q-164-50-333 15-166-65-328-15z" fill="#d2d5cd"/>
                    <path d="M152 493q152-68 333 14v156q-158-69-326-15z" fill="url(#paper)" stroke="#cbc8b9" strokeWidth="2"/>
                    <path d="M485 507q181-82 341-14l-7 155q-170-54-334 15z" fill="url(#paper)" stroke="#cbc8b9" strokeWidth="2"/>
                    <path d="M485 507v156" stroke="#b6b6ac" strokeWidth="3"/>
                    <text x="203" y="541" fill="#3249df" fontFamily="monospace" fontSize="17" fontWeight="700">01 / DISCOVER</text>
                    <rect x="205" y="559" width="117" height="59" rx="5" fill="#d7e3ff" stroke="#3249df" strokeWidth="2"/>
                    <circle cx="266" cy="589" r="17" fill="#3249df"/><path d="M337 560h100M337 573h81M337 586h95M337 599h55" stroke="#8a9697" strokeWidth="4" strokeLinecap="round"/>
                    <text x="535" y="541" fill="#3249df" fontFamily="monospace" fontSize="17" fontWeight="700">02 / DESIGN</text>
                    <rect x="541" y="559" width="211" height="73" rx="5" fill="#fffef8" stroke="#3249df" strokeWidth="2"/>
                    <rect x="553" y="569" width="65" height="53" rx="3" fill="#a8e0d4"/><circle cx="586" cy="594" r="17" fill="#3249df"/>
                    <path d="M631 577h98M631 590h76M631 603h87M631 616h52" stroke="#8a9697" strokeWidth="4" strokeLinecap="round"/>
                    <path d="M426 509c18-8 39-7 59-2M485 507c22-8 43-10 61-9" fill="none" stroke="#bebbb0" strokeWidth="2"/>
                </g>

                <g className="illustration-hands"><ellipse cx="364" cy="502" rx="37" ry="26" fill="#263860"/><ellipse cx="604" cy="502" rx="37" ry="26" fill="#263860"/><path d="M340 496v-10M360 492v-12M380 496v-10M580 496v-10M602 492v-12M622 496v-10" stroke="#5269a1" strokeWidth="4" strokeLinecap="round"/></g>
                <path d="M178 121l8 18 18 8-18 8-8 18-8-18-18-8 18-8zM765 358l5 13 13 5-13 5-5 13-5-13-13-5 13-5z" fill="#ffb76b"/>
            </svg>
        </div>
    );
}
