import { useState, useEffect, useRef } from 'react';

/* ─── data ─────────────────────────────────────────────── */
const SERVICES = [
    {
        icon: '💧',
        title: 'HydraFacial',
        tag: 'Signature',
        desc: 'Deep cleansing, extraction & antioxidant infusion for instantly luminous skin.',
    },
    {
        icon: '⚡',
        title: 'Laser Treatments',
        tag: '',
        desc: 'Precision laser for pigmentation, scars & hair removal with lasting results.',
    },
    {
        icon: '✨',
        title: 'Botox & Fillers',
        tag: 'Popular',
        desc: 'Natural-looking volume restoration and fine-line smoothing by expert hands.',
    },
    {
        icon: '🌸',
        title: 'Chemical Peels',
        tag: '',
        desc: 'Custom blends that brighten, resurface and renew dull or uneven skin.',
    },
    {
        icon: '💎',
        title: 'PRP Therapy',
        tag: '',
        desc: 'Platelet-rich plasma for hair regrowth and natural collagen stimulation.',
    },
    {
        icon: '🩺',
        title: 'Acne & Scar Care',
        tag: '',
        desc: 'Medical + aesthetic protocols for lasting clear, smooth skin.',
    },
];

const REVIEWS = [
    {
        name: 'Riya M.',
        loc: 'Kankarbagh',
        text: 'The HydraFacial left my skin glowing instantly. The clinic feels luxurious and the staff truly cares about your results. Coming back every month!',
        stars: 5,
    },
    {
        name: 'Vikram S.',
        loc: 'Patna',
        text: 'Laser treatment results were beyond expectations. The doctor explained every step clearly. Genuinely the best skin clinic in Patna.',
        stars: 5,
    },
    {
        name: 'Sneha T.',
        loc: 'Hanuman Nagar',
        text: 'My tan and dark spots vanished after the brightening treatment. The experience from booking to aftercare was absolutely seamless.',
        stars: 5,
    },
];

/* ─── helpers ───────────────────────────────────────────── */
function useInView() {
    const ref = useRef(null);
    const [v, setV] = useState(false);
    useEffect(() => {
        const o = new IntersectionObserver(
            ([e]) => {
                if (e.isIntersecting) setV(true);
            },
            { threshold: 0.1 }
        );
        if (ref.current) o.observe(ref.current);
        return () => o.disconnect();
    }, []);
    return [ref, v];
}

function Up({ children, d = 0 }) {
    const [ref, v] = useInView();
    return (
        <div
            ref={ref}
            style={{
                opacity: v ? 1 : 0,
                transform: v ? 'none' : 'translateY(28px)',
                transition: `opacity .7s ${d}s ease, transform .7s ${d}s ease`,
            }}
        >
            {children}
        </div>
    );
}

function useW() {
    const [w, setW] = useState(
        typeof window !== 'undefined' ? window.innerWidth : 1200
    );
    useEffect(() => {
        const h = () => setW(window.innerWidth);
        window.addEventListener('resize', h);
        return () => window.removeEventListener('resize', h);
    }, []);
    return w;
}

/* ─── component ─────────────────────────────────────────── */
export default function App() {
    const [menu, setMenu] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const w = useW();
    const mob = w < 768;
    const desk = w >= 1024;

    useEffect(() => {
        const h = () => setScrolled(window.scrollY > 40);
        window.addEventListener('scroll', h);
        return () => window.removeEventListener('scroll', h);
    }, []);
    useEffect(() => {
        if (!mob) setMenu(false);
    }, [mob]);

    // palette
    const blush = '#e8c5bc';
    const rose = '#c47a6b';
    const roseD = '#a05a4c';
    const ink = '#1a1210';
    const offWhite = '#fdf8f5';
    const warmBg = '#f9f3ef';

    const pad = mob ? '0 20px' : desk ? '0 90px' : '0 48px';

    return (
        <div
            style={{
                fontFamily: "'Cormorant Garamond',Georgia,serif",
                background: offWhite,
                color: ink,
                overflowX: 'hidden',
            }}
        >
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,400;1,600&family=DM+Sans:wght@300;400;500&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        html{scroll-behavior:smooth}
        body{overflow-x:hidden;background:#fdf8f5}
        ::-webkit-scrollbar{width:3px}
        ::-webkit-scrollbar-thumb{background:#c47a6b;border-radius:2px}

        @keyframes bob   { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
        @keyframes spin  { to{transform:rotate(360deg)} }
        @keyframes fadUp { from{opacity:0;transform:translateY(50px)} to{opacity:1;transform:translateY(0)} }
        @keyframes tick  { from{transform:translateX(0)} to{transform:translateX(-50%)} }
        @keyframes glow  { 0%,100%{box-shadow:0 0 0 0 rgba(196,122,107,.35)} 50%{box-shadow:0 0 0 10px rgba(196,122,107,0)} }
        @keyframes menuIn{ from{opacity:0;transform:translateY(-8px)} to{opacity:1;transform:translateY(0)} }

        .h1 { animation: fadUp .9s .05s both ease; }
        .h2 { animation: fadUp .9s .18s both ease; }
        .h3 { animation: fadUp .9s .3s  both ease; }
        .h4 { animation: fadUp .9s .42s both ease; }
        .h5 { animation: fadUp .9s .54s both ease; }

        .img-bob  { animation: bob 6s ease-in-out infinite; }
        .ring     { animation: spin 22s linear infinite; }
        .ticker   { display:flex; width:max-content; animation: tick 28s linear infinite; }
        .live-dot { animation: glow 2.4s ease-in-out infinite; }
        .mob-nav  { animation: menuIn .25s ease both; }

        .nav-link { font-family:'DM Sans',sans-serif; font-size:.78rem; font-weight:400; letter-spacing:.05em; color:rgba(26,18,16,.55); cursor:pointer; position:relative; transition:color .2s; }
        .nav-link::after { content:''; position:absolute; bottom:-3px; left:0; width:0; height:1.5px; background:#c47a6b; transition:width .3s; }
        .nav-link:hover, .nav-link.on { color:#c47a6b; }
        .nav-link:hover::after, .nav-link.on::after { width:100%; }

        .btn-rose { cursor:pointer; transition:all .3s ease; }
        .btn-rose:hover { transform:translateY(-2px); box-shadow:0 14px 36px rgba(160,90,76,.38) !important; }
        .btn-line { cursor:pointer; transition:all .3s ease; }
        .btn-line:hover { background:#c47a6b !important; color:#fff !important; border-color:#c47a6b !important; }

        .svc-card { transition:all .35s ease; }
        .svc-card:hover { transform:translateY(-5px); box-shadow:0 20px 50px rgba(26,18,16,.1) !important; }

        .rev-card { transition:transform .3s ease; }
        .rev-card:hover { transform:translateY(-4px); }

        .ham { background:none; border:none; cursor:pointer; padding:6px; display:flex; flex-direction:column; gap:5px; }
        .hl  { display:block; width:22px; height:1.5px; background:#1a1210; transition:all .3s; transform-origin:center; }
        .fl  { transition:color .2s; cursor:pointer; }
        .fl:hover { color:#c47a6b !important; }
      `}</style>

            {/* ══ NAV ══════════════════════════════════════════ */}
            <nav
                style={{
                    position: 'fixed',
                    inset: '0 0 auto 0',
                    zIndex: 999,
                    padding: mob
                        ? '14px 20px'
                        : scrolled
                          ? '14px 56px'
                          : '20px 56px',
                    background:
                        scrolled || menu
                            ? 'rgba(253,248,245,.97)'
                            : 'rgba(253,248,245,.88)',
                    backdropFilter: 'blur(18px)',
                    borderBottom: '1px solid rgba(26,18,16,.07)',
                    boxShadow: scrolled
                        ? '0 4px 28px rgba(26,18,16,.07)'
                        : 'none',
                    transition: 'all .4s ease',
                }}
            >
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                    }}
                >
                    {/* logo */}
                    <div>
                        <div
                            style={{
                                fontFamily: "'Cormorant Garamond',serif",
                                fontSize: mob ? '1.1rem' : '1.3rem',
                                fontWeight: 600,
                                color: ink,
                                letterSpacing: '.02em',
                            }}
                        >
                            Skin{' '}
                            <span style={{ color: rose, fontStyle: 'italic' }}>
                                &amp;
                            </span>{' '}
                            Cosmetic Clinic
                        </div>
                        {!mob && (
                            <div
                                style={{
                                    fontFamily: "'DM Sans',sans-serif",
                                    fontSize: '.55rem',
                                    color: 'rgba(26,18,16,.38)',
                                    letterSpacing: '.12em',
                                    marginTop: '2px',
                                    textTransform: 'uppercase',
                                }}
                            >
                                Kankarbagh · Patna, Bihar
                            </div>
                        )}
                    </div>

                    {/* desktop links */}
                    {!mob && (
                        <div
                            style={{
                                display: 'flex',
                                gap: desk ? '36px' : '22px',
                            }}
                        >
                            {[
                                'Home',
                                'Services',
                                'About',
                                'Reviews',
                                'Contact',
                            ].map((l) => (
                                <span key={l} className="nav-link">
                                    {l}
                                </span>
                            ))}
                        </div>
                    )}

                    <div
                        style={{
                            display: 'flex',
                            gap: '10px',
                            alignItems: 'center',
                        }}
                    >
                        {!mob && (
                            <button
                                className="btn-rose"
                                style={{
                                    background: roseD,
                                    color: '#fff',
                                    border: 'none',
                                    padding: desk ? '11px 26px' : '9px 20px',
                                    borderRadius: '50px',
                                    fontFamily: "'DM Sans',sans-serif",
                                    fontSize: '.78rem',
                                    fontWeight: 500,
                                    letterSpacing: '.04em',
                                }}
                            >
                                Book Now
                            </button>
                        )}
                        {mob && (
                            <button
                                className="ham"
                                onClick={() => setMenu((o) => !o)}
                            >
                                <span
                                    className="hl"
                                    style={{
                                        transform: menu
                                            ? 'rotate(45deg) translate(4.5px,4.5px)'
                                            : 'none',
                                    }}
                                />
                                <span
                                    className="hl"
                                    style={{ opacity: menu ? 0 : 1 }}
                                />
                                <span
                                    className="hl"
                                    style={{
                                        transform: menu
                                            ? 'rotate(-45deg) translate(4.5px,-4.5px)'
                                            : 'none',
                                    }}
                                />
                            </button>
                        )}
                    </div>
                </div>

                {mob && menu && (
                    <div
                        className="mob-nav"
                        style={{
                            paddingTop: '16px',
                            paddingBottom: '14px',
                            borderTop: '1px solid rgba(26,18,16,.07)',
                            marginTop: '12px',
                        }}
                    >
                        {[
                            'Home',
                            'Services',
                            'About',
                            'Reviews',
                            'Contact',
                        ].map((l) => (
                            <div
                                key={l}
                                onClick={() => setMenu(false)}
                                style={{
                                    fontFamily: "'DM Sans',sans-serif",
                                    fontSize: '1rem',
                                    fontWeight: 400,
                                    color: 'rgba(26,18,16,.7)',
                                    padding: '12px 0',
                                    borderBottom:
                                        '1px solid rgba(26,18,16,.06)',
                                    cursor: 'pointer',
                                }}
                            >
                                {l}
                            </div>
                        ))}
                        <button
                            className="btn-rose"
                            style={{
                                marginTop: '16px',
                                width: '100%',
                                background: roseD,
                                color: '#fff',
                                border: 'none',
                                padding: '14px',
                                borderRadius: '50px',
                                fontFamily: "'DM Sans',sans-serif",
                                fontSize: '.9rem',
                                fontWeight: 500,
                            }}
                        >
                            Book Appointment
                        </button>
                    </div>
                )}
            </nav>

            {/* ══ HERO ══════════════════════════════════════════ */}
            <section
                style={{
                    minHeight: '100vh',
                    display: 'grid',
                    gridTemplateColumns: mob ? '1fr' : '1fr 1fr',
                    alignItems: 'center',
                    padding: mob
                        ? '96px 20px 60px'
                        : desk
                          ? '0 90px'
                          : '110px 48px 80px',
                    gap: mob ? '0' : '60px',
                    position: 'relative',
                    overflow: 'hidden',
                    background: `linear-gradient(145deg,#fdf3ef 0%,${offWhite} 55%,#f5ece7 100%)`,
                }}
            >
                {/* bg blob */}
                <div
                    style={{
                        position: 'absolute',
                        top: '-15%',
                        right: '-8%',
                        width: mob ? '260px' : '560px',
                        height: mob ? '260px' : '560px',
                        borderRadius: '50%',
                        background: `radial-gradient(circle,${blush}55 0%,transparent 68%)`,
                        pointerEvents: 'none',
                    }}
                />
                <div
                    style={{
                        position: 'absolute',
                        bottom: '-5%',
                        left: '20%',
                        width: mob ? '160px' : '320px',
                        height: mob ? '160px' : '320px',
                        borderRadius: '50%',
                        background:
                            'radial-gradient(circle,rgba(196,122,107,.12) 0%,transparent 68%)',
                        pointerEvents: 'none',
                    }}
                />

                {/* LEFT */}
                <div
                    style={{
                        position: 'relative',
                        zIndex: 2,
                        order: mob ? 2 : 1,
                        paddingTop: mob ? '0' : '0',
                    }}
                >
                    {/* eyebrow */}
                    <div
                        className="h1"
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '8px',
                            marginBottom: '24px',
                        }}
                    >
                        <span
                            className="live-dot"
                            style={{
                                width: '8px',
                                height: '8px',
                                background: rose,
                                borderRadius: '50%',
                                display: 'inline-block',
                                flexShrink: 0,
                            }}
                        />
                        <span
                            style={{
                                fontFamily: "'DM Sans',sans-serif",
                                fontSize: '.72rem',
                                fontWeight: 500,
                                letterSpacing: '.1em',
                                color: rose,
                                textTransform: 'uppercase',
                            }}
                        >
                            Kankarbagh · Patna &nbsp;·&nbsp; 5.0 ★ Rated
                        </span>
                    </div>

                    {/* headline */}
                    <h1
                        className="h2"
                        style={{
                            fontFamily: "'Cormorant Garamond',serif",
                            fontSize: mob
                                ? 'clamp(2.8rem,11vw,3.8rem)'
                                : desk
                                  ? 'clamp(3.6rem,5.5vw,5.4rem)'
                                  : 'clamp(3rem,6vw,4.4rem)',
                            fontWeight: 400,
                            lineHeight: 1.08,
                            marginBottom: '22px',
                            color: ink,
                        }}
                    >
                        Your Skin,&nbsp;
                        <br />
                        <em style={{ fontStyle: 'italic', color: rose }}>
                            Beautifully
                        </em>
                        <br />
                        Transformed
                    </h1>

                    <p
                        className="h3"
                        style={{
                            fontFamily: "'DM Sans',sans-serif",
                            fontSize: mob ? '.9rem' : '.97rem',
                            fontWeight: 300,
                            lineHeight: '1.9',
                            color: 'rgba(26,18,16,.6)',
                            maxWidth: '440px',
                            marginBottom: '36px',
                        }}
                    >
                        Step into a world where advanced skincare meets
                        personalised care, right here in the heart of
                        Kankarbagh. We are your partner in achieving healthy,
                        vibrant skin and renewed confidence.
                    </p>

                    {/* info chips */}
                    <div
                        className="h3"
                        style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '8px',
                            marginBottom: '32px',
                        }}
                    >
                        {[
                            '📍 Kali Mandir Rd, Kankarbagh',
                            '📞 087973 32400',
                            '⏰ Opens 5 PM',
                        ].map((c, i) => (
                            <span
                                key={i}
                                style={{
                                    fontFamily: "'DM Sans',sans-serif",
                                    fontSize: '.72rem',
                                    fontWeight: 400,
                                    color: 'rgba(26,18,16,.55)',
                                    background: '#fff',
                                    border: '1px solid rgba(26,18,16,.1)',
                                    padding: '5px 14px',
                                    borderRadius: '50px',
                                    boxShadow: '0 2px 8px rgba(26,18,16,.05)',
                                }}
                            >
                                {c}
                            </span>
                        ))}
                    </div>

                    {/* CTAs */}
                    <div
                        className="h4"
                        style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '12px',
                            marginBottom: '48px',
                        }}
                    >
                        <button
                            className="btn-rose"
                            style={{
                                background: roseD,
                                color: '#fff',
                                border: 'none',
                                padding: '14px 36px',
                                borderRadius: '50px',
                                fontFamily: "'DM Sans',sans-serif",
                                fontSize: '.88rem',
                                fontWeight: 500,
                                letterSpacing: '.03em',
                                width: mob ? '100%' : 'auto',
                            }}
                        >
                            ✦ Book Appointment
                        </button>
                        <a
                            href="tel:08797332400"
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px',
                                padding: '14px 28px',
                                borderRadius: '50px',
                                border: '1.5px solid rgba(26,18,16,.18)',
                                fontFamily: "'DM Sans',sans-serif",
                                fontSize: '.88rem',
                                fontWeight: 500,
                                color: ink,
                                textDecoration: 'none',
                                width: mob ? '100%' : 'auto',
                                justifyContent: 'center',
                                transition: 'all .3s',
                            }}
                        >
                            📞 Call Clinic
                        </a>
                    </div>

                    {/* stats strip */}
                    <div
                        className="h5"
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(4,1fr)',
                            borderTop: '1px solid rgba(26,18,16,.1)',
                            paddingTop: '24px',
                            maxWidth: '440px',
                        }}
                    >
                        {[
                            ['5.0★', 'Rating'],
                            ['38+', 'Reviews'],
                            ['9+', 'Services'],
                            ['100%', 'Satisfied'],
                        ].map(([n, l], i) => (
                            <div
                                key={i}
                                style={{
                                    textAlign: 'center',
                                    borderRight:
                                        i < 3
                                            ? '1px solid rgba(26,18,16,.08)'
                                            : 'none',
                                }}
                            >
                                <div
                                    style={{
                                        fontFamily:
                                            "'Cormorant Garamond',serif",
                                        fontSize: mob ? '1.4rem' : '1.6rem',
                                        fontWeight: 600,
                                        color: rose,
                                        lineHeight: 1,
                                    }}
                                >
                                    {n}
                                </div>
                                <div
                                    style={{
                                        fontFamily: "'DM Sans',sans-serif",
                                        fontSize: '.6rem',
                                        fontWeight: 400,
                                        color: 'rgba(26,18,16,.38)',
                                        letterSpacing: '.06em',
                                        marginTop: '3px',
                                        textTransform: 'uppercase',
                                    }}
                                >
                                    {l}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* RIGHT – image */}
                <div
                    style={{
                        position: 'relative',
                        zIndex: 2,
                        order: mob ? 1 : 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        height: mob ? '320px' : '100vh',
                        marginBottom: mob ? '28px' : '0',
                    }}
                >
                    <div
                        style={{
                            position: 'relative',
                            width: mob ? '240px' : desk ? '400px' : '320px',
                        }}
                    >
                        {/* rotating ring */}
                        {!mob && (
                            <div
                                className="ring"
                                style={{
                                    position: 'absolute',
                                    inset: '-36px',
                                    borderRadius: '50%',
                                    border: '1.5px dashed rgba(196,122,107,.3)',
                                    pointerEvents: 'none',
                                }}
                            />
                        )}

                        {/* photo */}
                        <div
                            className="img-bob"
                            style={{
                                width: '100%',
                                height: mob
                                    ? '300px'
                                    : desk
                                      ? '500px'
                                      : '400px',
                                borderRadius:
                                    '60% 40% 55% 45% / 50% 58% 42% 50%',
                                overflow: 'hidden',
                                boxShadow: `0 32px 80px rgba(26,18,16,.18), 0 0 0 1px rgba(196,122,107,.2)`,
                                background: `linear-gradient(160deg,${blush},${rose}88)`,
                            }}
                        >
                            <img
                                src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&q=85"
                                alt="Skin care"
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                    objectPosition: 'top center',
                                }}
                            />
                            <div
                                style={{
                                    position: 'absolute',
                                    inset: 0,
                                    background:
                                        'linear-gradient(to bottom,rgba(196,122,107,.18) 0%,rgba(26,18,16,.22) 100%)',
                                }}
                            />
                        </div>

                        {/* rating card */}
                        <div
                            style={{
                                position: 'absolute',
                                bottom: mob ? '-8px' : '50px',
                                left: mob ? '-8px' : '-60px',
                                background: 'rgba(253,248,245,.96)',
                                backdropFilter: 'blur(16px)',
                                border: '1px solid rgba(196,122,107,.22)',
                                borderRadius: '16px',
                                padding: mob ? '12px 16px' : '18px 22px',
                                boxShadow: '0 16px 48px rgba(26,18,16,.14)',
                                minWidth: mob ? '150px' : '185px',
                            }}
                        >
                            <div
                                style={{
                                    fontFamily: "'DM Sans',sans-serif",
                                    fontSize: '.58rem',
                                    fontWeight: 500,
                                    letterSpacing: '.1em',
                                    color: rose,
                                    textTransform: 'uppercase',
                                    marginBottom: '5px',
                                }}
                            >
                                Google Rating
                            </div>
                            <div
                                style={{
                                    fontFamily: "'Cormorant Garamond',serif",
                                    fontSize: mob ? '1.6rem' : '2rem',
                                    fontWeight: 600,
                                    color: ink,
                                    lineHeight: 1,
                                }}
                            >
                                5.0
                            </div>
                            <div
                                style={{
                                    color: '#f5a623',
                                    fontSize: '.85rem',
                                    margin: '4px 0 3px',
                                }}
                            >
                                ★★★★★
                            </div>
                            <div
                                style={{
                                    fontFamily: "'DM Sans',sans-serif",
                                    fontSize: '.65rem',
                                    color: 'rgba(26,18,16,.4)',
                                }}
                            >
                                38 verified reviews
                            </div>
                        </div>

                        {/* location tag */}
                        {!mob && (
                            <div
                                style={{
                                    position: 'absolute',
                                    top: '60px',
                                    right: '-44px',
                                    background: ink,
                                    borderRadius: '12px',
                                    padding: '14px 18px',
                                    boxShadow: '0 12px 36px rgba(26,18,16,.28)',
                                }}
                            >
                                <div
                                    style={{
                                        fontFamily: "'DM Sans',sans-serif",
                                        fontSize: '.58rem',
                                        color: 'rgba(255,255,255,.45)',
                                        textTransform: 'uppercase',
                                        letterSpacing: '.08em',
                                        marginBottom: '4px',
                                    }}
                                >
                                    Find Us
                                </div>
                                <div
                                    style={{
                                        fontFamily:
                                            "'Cormorant Garamond',serif",
                                        fontSize: '.95rem',
                                        fontWeight: 600,
                                        color: '#fff',
                                    }}
                                >
                                    Kali Mandir Rd
                                </div>
                                <div
                                    style={{
                                        fontFamily: "'DM Sans',sans-serif",
                                        fontSize: '.68rem',
                                        color: 'rgba(255,255,255,.5)',
                                        marginTop: '2px',
                                    }}
                                >
                                    Kankarbagh, Patna 800026
                                </div>
                            </div>
                        )}

                        {/* accent dots */}
                        <div
                            style={{
                                position: 'absolute',
                                top: '30%',
                                left: mob ? '-10px' : '-18px',
                                width: '10px',
                                height: '10px',
                                borderRadius: '50%',
                                background: rose,
                                opacity: 0.5,
                            }}
                        />
                        <div
                            style={{
                                position: 'absolute',
                                top: '60%',
                                right: mob ? '-6px' : '-12px',
                                width: '6px',
                                height: '6px',
                                borderRadius: '50%',
                                background: rose,
                                opacity: 0.4,
                            }}
                        />
                    </div>
                </div>
            </section>

            {/* ══ TICKER ════════════════════════════════════════ */}
            <div
                style={{
                    background: rose,
                    padding: '12px 0',
                    overflow: 'hidden',
                }}
            >
                <div className="ticker">
                    {Array(2)
                        .fill([
                            'HydraFacial',
                            'Laser Therapy',
                            'Botox & Fillers',
                            'Chemical Peels',
                            'PRP Therapy',
                            'Skin Brightening',
                            'Acne & Scar',
                            'Meso Therapy',
                            'Medical Derm',
                        ])
                        .flat()
                        .map((t, i) => (
                            <span
                                key={i}
                                style={{
                                    fontFamily: "'DM Sans',sans-serif",
                                    fontSize: '.7rem',
                                    fontWeight: 400,
                                    letterSpacing: '.1em',
                                    color: 'rgba(255,255,255,.85)',
                                    textTransform: 'uppercase',
                                    paddingRight: '44px',
                                    flexShrink: 0,
                                }}
                            >
                                ✦&nbsp;&nbsp;{t}
                            </span>
                        ))}
                </div>
            </div>

            {/* ══ ABOUT ══════════════════════════════════════════ */}
            <section
                style={{
                    padding: `${mob ? '72px' : '112px'} ${mob ? '20px' : desk ? '90px' : '48px'}`,
                    background: '#fff',
                }}
            >
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: mob ? '1fr' : '1fr 1fr',
                        gap: mob ? '48px' : desk ? '88px' : '60px',
                        alignItems: 'center',
                    }}
                >
                    {/* image collage */}
                    <Up>
                        <div
                            style={{
                                position: 'relative',
                                height: mob
                                    ? '260px'
                                    : desk
                                      ? '500px'
                                      : '380px',
                            }}
                        >
                            <div
                                style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    right: mob ? '44px' : '64px',
                                    bottom: mob ? '44px' : '64px',
                                    borderRadius: '18px',
                                    overflow: 'hidden',
                                    boxShadow: '0 24px 60px rgba(26,18,16,.13)',
                                }}
                            >
                                <img
                                    src="https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=700&q=85"
                                    alt="Facial treatment"
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                    }}
                                />
                                <div
                                    style={{
                                        position: 'absolute',
                                        inset: 0,
                                        background: `linear-gradient(to top,rgba(26,18,16,.3) 0%,transparent 55%)`,
                                    }}
                                />
                            </div>
                            <div
                                style={{
                                    position: 'absolute',
                                    bottom: 0,
                                    right: 0,
                                    width: '55%',
                                    height: '50%',
                                    borderRadius: '14px',
                                    overflow: 'hidden',
                                    border: '4px solid #fff',
                                    boxShadow: '0 16px 44px rgba(26,18,16,.16)',
                                }}
                            >
                                <img
                                    src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&q=85"
                                    alt="Cosmetic care"
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                    }}
                                />
                            </div>
                            <div
                                style={{
                                    position: 'absolute',
                                    top: '18px',
                                    right: mob ? '18px' : '24px',
                                    background: rose,
                                    borderRadius: '10px',
                                    padding: '10px 16px',
                                    boxShadow: `0 8px 28px rgba(196,122,107,.45)`,
                                }}
                            >
                                <div
                                    style={{
                                        fontFamily:
                                            "'Cormorant Garamond',serif",
                                        fontSize: '1.5rem',
                                        fontWeight: 600,
                                        color: '#fff',
                                        lineHeight: 1,
                                    }}
                                >
                                    5.0★
                                </div>
                                <div
                                    style={{
                                        fontFamily: "'DM Sans',sans-serif",
                                        fontSize: '.58rem',
                                        color: 'rgba(255,255,255,.8)',
                                        marginTop: '2px',
                                    }}
                                >
                                    Perfect Score
                                </div>
                            </div>
                        </div>
                    </Up>

                    {/* text */}
                    <Up d={0.12}>
                        <div>
                            <p
                                style={{
                                    fontFamily: "'DM Sans',sans-serif",
                                    fontSize: '.7rem',
                                    fontWeight: 500,
                                    letterSpacing: '.14em',
                                    color: rose,
                                    textTransform: 'uppercase',
                                    marginBottom: '12px',
                                }}
                            >
                                About the Clinic
                            </p>
                            <h2
                                style={{
                                    fontFamily: "'Cormorant Garamond',serif",
                                    fontSize: 'clamp(2rem,4.5vw,3.2rem)',
                                    fontWeight: 400,
                                    lineHeight: 1.12,
                                    color: ink,
                                    marginBottom: '20px',
                                }}
                            >
                                Where Advanced
                                <br />
                                Skincare Meets
                                <br />
                                <em style={{ color: rose }}>
                                    Personalised Care
                                </em>
                            </h2>
                            <p
                                style={{
                                    fontFamily: "'DM Sans',sans-serif",
                                    fontSize: '.93rem',
                                    fontWeight: 300,
                                    lineHeight: 1.9,
                                    color: 'rgba(26,18,16,.62)',
                                    marginBottom: '18px',
                                }}
                            >
                                At Skin &amp; Cosmetic Clinic, we believe in
                                unlocking your natural beauty through a blend of
                                cutting-edge technology and expert
                                dermatological insight. We are more than just a
                                clinic — we are your partner in achieving
                                healthy, vibrant skin and renewed confidence.
                            </p>
                            <p
                                style={{
                                    fontFamily: "'DM Sans',sans-serif",
                                    fontSize: '.93rem',
                                    fontWeight: 300,
                                    lineHeight: 1.9,
                                    color: 'rgba(26,18,16,.62)',
                                    marginBottom: '32px',
                                }}
                            >
                                Nestled in the heart of Kankarbagh, Patna, our
                                clinic combines the warmth of personalised care
                                with world-class cosmetic dermatology — tailored
                                to every unique skin type and concern.
                            </p>

                            {[
                                'Cutting-edge technology & advanced equipment',
                                'Fully personalised treatment plans for every skin',
                                'Warm, welcoming clinic environment',
                                'Perfect 5.0 ★ — 38 verified Google reviews',
                            ].map((f, i) => (
                                <div
                                    key={i}
                                    style={{
                                        display: 'flex',
                                        gap: '12px',
                                        alignItems: 'flex-start',
                                        marginBottom: '12px',
                                    }}
                                >
                                    <span
                                        style={{
                                            width: '18px',
                                            height: '18px',
                                            borderRadius: '50%',
                                            border: `1.5px solid rgba(196,122,107,.5)`,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            flexShrink: 0,
                                            marginTop: '2px',
                                        }}
                                    >
                                        <span
                                            style={{
                                                width: '6px',
                                                height: '6px',
                                                background: rose,
                                                borderRadius: '50%',
                                                display: 'block',
                                            }}
                                        />
                                    </span>
                                    <span
                                        style={{
                                            fontFamily: "'DM Sans',sans-serif",
                                            fontSize: '.88rem',
                                            fontWeight: 300,
                                            color: 'rgba(26,18,16,.65)',
                                            lineHeight: 1.6,
                                        }}
                                    >
                                        {f}
                                    </span>
                                </div>
                            ))}

                            <div
                                style={{
                                    marginTop: '32px',
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    gap: '12px',
                                }}
                            >
                                <button
                                    className="btn-rose"
                                    style={{
                                        background: roseD,
                                        color: '#fff',
                                        border: 'none',
                                        padding: '13px 28px',
                                        borderRadius: '50px',
                                        fontFamily: "'DM Sans',sans-serif",
                                        fontSize: '.85rem',
                                        fontWeight: 500,
                                    }}
                                >
                                    Book Consultation
                                </button>
                                <a
                                    href="tel:08797332400"
                                    style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        fontFamily: "'DM Sans',sans-serif",
                                        fontSize: '.85rem',
                                        fontWeight: 500,
                                        color: rose,
                                        textDecoration: 'none',
                                        padding: '13px 0',
                                    }}
                                >
                                    📞 087973 32400
                                </a>
                            </div>
                        </div>
                    </Up>
                </div>
            </section>

            {/* ══ SERVICES ══════════════════════════════════════ */}
            <section
                style={{
                    padding: `${mob ? '72px' : '112px'} ${mob ? '20px' : desk ? '90px' : '48px'}`,
                    background: warmBg,
                }}
            >
                <Up>
                    <div
                        style={{
                            textAlign: 'center',
                            marginBottom: mob ? '44px' : '64px',
                        }}
                    >
                        <p
                            style={{
                                fontFamily: "'DM Sans',sans-serif",
                                fontSize: '.7rem',
                                fontWeight: 500,
                                letterSpacing: '.14em',
                                color: rose,
                                textTransform: 'uppercase',
                                marginBottom: '10px',
                            }}
                        >
                            What We Offer
                        </p>
                        <h2
                            style={{
                                fontFamily: "'Cormorant Garamond',serif",
                                fontSize: 'clamp(2rem,5vw,3.4rem)',
                                fontWeight: 400,
                                color: ink,
                                lineHeight: 1.1,
                            }}
                        >
                            Our{' '}
                            <em style={{ color: rose, fontStyle: 'italic' }}>
                                Signature Treatments
                            </em>
                        </h2>
                    </div>
                </Up>

                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: mob
                            ? '1fr'
                            : desk
                              ? 'repeat(3,1fr)'
                              : 'repeat(2,1fr)',
                        gap: '18px',
                    }}
                >
                    {SERVICES.map((s, i) => (
                        <Up key={i} d={mob ? 0 : (i % 3) * 0.07}>
                            <div
                                className="svc-card"
                                style={{
                                    background: '#fff',
                                    border: '1px solid rgba(26,18,16,.07)',
                                    borderRadius: '16px',
                                    padding: mob ? '26px 22px' : '32px 28px',
                                    position: 'relative',
                                    height: '100%',
                                    boxShadow: '0 2px 14px rgba(26,18,16,.04)',
                                }}
                            >
                                {s.tag && (
                                    <span
                                        style={{
                                            position: 'absolute',
                                            top: '14px',
                                            right: '14px',
                                            background: `rgba(196,122,107,.12)`,
                                            border: `1px solid rgba(196,122,107,.25)`,
                                            color: rose,
                                            padding: '2px 10px',
                                            borderRadius: '50px',
                                            fontFamily: "'DM Sans',sans-serif",
                                            fontSize: '.58rem',
                                            fontWeight: 500,
                                            letterSpacing: '.08em',
                                            textTransform: 'uppercase',
                                        }}
                                    >
                                        {s.tag}
                                    </span>
                                )}
                                <div
                                    style={{
                                        fontSize: '1.6rem',
                                        marginBottom: '16px',
                                    }}
                                >
                                    {s.icon}
                                </div>
                                <h3
                                    style={{
                                        fontFamily:
                                            "'Cormorant Garamond',serif",
                                        fontSize: '1.3rem',
                                        fontWeight: 600,
                                        color: ink,
                                        marginBottom: '9px',
                                        lineHeight: 1.25,
                                    }}
                                >
                                    {s.title}
                                </h3>
                                <p
                                    style={{
                                        fontFamily: "'DM Sans',sans-serif",
                                        fontSize: '.83rem',
                                        fontWeight: 300,
                                        color: 'rgba(26,18,16,.55)',
                                        lineHeight: 1.8,
                                        marginBottom: '16px',
                                    }}
                                >
                                    {s.desc}
                                </p>
                                <span
                                    style={{
                                        fontFamily: "'DM Sans',sans-serif",
                                        fontSize: '.76rem',
                                        fontWeight: 500,
                                        color: rose,
                                        cursor: 'pointer',
                                    }}
                                >
                                    Learn more →
                                </span>
                            </div>
                        </Up>
                    ))}
                </div>
            </section>

            {/* ══ STATS BAND ════════════════════════════════════ */}
            <section
                style={{
                    background: ink,
                    padding: mob ? '48px 20px' : '64px 90px',
                }}
            >
                <Up>
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: mob
                                ? 'repeat(2,1fr)'
                                : 'repeat(4,1fr)',
                            gap: mob ? '32px' : '0',
                            textAlign: 'center',
                        }}
                    >
                        {[
                            ['5.0★', 'Google Rating'],
                            ['38+', 'Happy Patients'],
                            ['9+', 'Treatments'],
                            ['100%', 'Satisfaction'],
                        ].map(([n, l], i) => (
                            <div
                                key={i}
                                style={{
                                    borderRight:
                                        !mob && i < 3
                                            ? '1px solid rgba(255,255,255,.1)'
                                            : 'none',
                                    padding: '0 24px',
                                }}
                            >
                                <div
                                    style={{
                                        fontFamily:
                                            "'Cormorant Garamond',serif",
                                        fontSize: mob ? '2rem' : '2.6rem',
                                        fontWeight: 600,
                                        color: blush,
                                        lineHeight: 1,
                                    }}
                                >
                                    {n}
                                </div>
                                <div
                                    style={{
                                        fontFamily: "'DM Sans',sans-serif",
                                        fontSize: '.7rem',
                                        fontWeight: 400,
                                        color: 'rgba(255,255,255,.42)',
                                        letterSpacing: '.06em',
                                        marginTop: '6px',
                                        textTransform: 'uppercase',
                                    }}
                                >
                                    {l}
                                </div>
                            </div>
                        ))}
                    </div>
                </Up>
            </section>

            {/* ══ REVIEWS ══════════════════════════════════════ */}
            <section
                style={{
                    padding: `${mob ? '72px' : '112px'} ${mob ? '20px' : desk ? '90px' : '48px'}`,
                    background: '#fff',
                }}
            >
                <Up>
                    <div
                        style={{
                            display: mob ? 'block' : 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'flex-end',
                            marginBottom: mob ? '44px' : '60px',
                        }}
                    >
                        <div style={{ marginBottom: mob ? '16px' : '0' }}>
                            <p
                                style={{
                                    fontFamily: "'DM Sans',sans-serif",
                                    fontSize: '.7rem',
                                    fontWeight: 500,
                                    letterSpacing: '.14em',
                                    color: rose,
                                    textTransform: 'uppercase',
                                    marginBottom: '10px',
                                }}
                            >
                                Patient Reviews
                            </p>
                            <h2
                                style={{
                                    fontFamily: "'Cormorant Garamond',serif",
                                    fontSize: 'clamp(2rem,4.5vw,3.2rem)',
                                    fontWeight: 400,
                                    color: ink,
                                    lineHeight: 1.1,
                                }}
                            >
                                Real Results,
                                <br />
                                <em style={{ color: rose }}>Real Stories</em>
                            </h2>
                        </div>
                        <div
                            style={{
                                background: warmBg,
                                border: `1px solid rgba(196,122,107,.22)`,
                                borderRadius: '14px',
                                padding: '18px 26px',
                                textAlign: 'center',
                                flexShrink: 0,
                                boxShadow: '0 4px 20px rgba(26,18,16,.05)',
                            }}
                        >
                            <div
                                style={{
                                    fontFamily: "'Cormorant Garamond',serif",
                                    fontSize: '2.4rem',
                                    fontWeight: 600,
                                    color: rose,
                                    lineHeight: 1,
                                }}
                            >
                                5.0
                            </div>
                            <div
                                style={{
                                    color: '#f5a623',
                                    fontSize: '1rem',
                                    margin: '4px 0 3px',
                                }}
                            >
                                ★★★★★
                            </div>
                            <div
                                style={{
                                    fontFamily: "'DM Sans',sans-serif",
                                    fontSize: '.62rem',
                                    color: 'rgba(26,18,16,.4)',
                                    letterSpacing: '.06em',
                                }}
                            >
                                38 GOOGLE REVIEWS
                            </div>
                        </div>
                    </div>
                </Up>

                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: mob
                            ? '1fr'
                            : desk
                              ? 'repeat(3,1fr)'
                              : 'repeat(2,1fr)',
                        gap: '18px',
                    }}
                >
                    {REVIEWS.map((r, i) => (
                        <Up key={i} d={mob ? 0 : i * 0.09}>
                            <div
                                className="rev-card"
                                style={{
                                    background: warmBg,
                                    border: '1px solid rgba(26,18,16,.07)',
                                    borderRadius: '16px',
                                    padding: mob ? '26px 22px' : '32px 28px',
                                    height: '100%',
                                    boxShadow: '0 2px 14px rgba(26,18,16,.04)',
                                    position: 'relative',
                                }}
                            >
                                <div
                                    style={{
                                        position: 'absolute',
                                        top: '16px',
                                        right: '20px',
                                        fontFamily:
                                            "'Cormorant Garamond',serif",
                                        fontSize: '3.6rem',
                                        color: `rgba(196,122,107,.1)`,
                                        lineHeight: 1,
                                    }}
                                >
                                    "
                                </div>
                                <div
                                    style={{
                                        display: 'flex',
                                        gap: '2px',
                                        marginBottom: '14px',
                                    }}
                                >
                                    {[...Array(5)].map((_, j) => (
                                        <span
                                            key={j}
                                            style={{
                                                color: '#f5a623',
                                                fontSize: '.9rem',
                                            }}
                                        >
                                            ★
                                        </span>
                                    ))}
                                </div>
                                <p
                                    style={{
                                        fontFamily: "'DM Sans',sans-serif",
                                        fontSize: '.88rem',
                                        fontWeight: 300,
                                        color: 'rgba(26,18,16,.68)',
                                        lineHeight: 1.85,
                                        marginBottom: '20px',
                                    }}
                                >
                                    "{r.text}"
                                </p>
                                <div
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '11px',
                                        borderTop:
                                            '1px solid rgba(26,18,16,.07)',
                                        paddingTop: '16px',
                                    }}
                                >
                                    <div
                                        style={{
                                            width: '34px',
                                            height: '34px',
                                            borderRadius: '50%',
                                            background: `linear-gradient(135deg,${rose},${roseD})`,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontFamily: "'DM Sans',sans-serif",
                                            fontSize: '.8rem',
                                            fontWeight: 500,
                                            color: '#fff',
                                            flexShrink: 0,
                                        }}
                                    >
                                        {r.name[0]}
                                    </div>
                                    <div>
                                        <div
                                            style={{
                                                fontFamily:
                                                    "'DM Sans',sans-serif",
                                                fontSize: '.85rem',
                                                fontWeight: 500,
                                                color: ink,
                                            }}
                                        >
                                            {r.name}
                                        </div>
                                        <div
                                            style={{
                                                fontFamily:
                                                    "'DM Sans',sans-serif",
                                                fontSize: '.7rem',
                                                color: 'rgba(26,18,16,.38)',
                                                marginTop: '1px',
                                            }}
                                        >
                                            {r.loc}
                                        </div>
                                    </div>
                                    <div
                                        style={{
                                            marginLeft: 'auto',
                                            background: `rgba(196,122,107,.1)`,
                                            border: `1px solid rgba(196,122,107,.22)`,
                                            borderRadius: '50px',
                                            padding: '2px 10px',
                                            fontFamily: "'DM Sans',sans-serif",
                                            fontSize: '.55rem',
                                            fontWeight: 500,
                                            color: rose,
                                            letterSpacing: '.08em',
                                        }}
                                    >
                                        GOOGLE
                                    </div>
                                </div>
                            </div>
                        </Up>
                    ))}
                </div>
            </section>

            {/* ══ CTA ═══════════════════════════════════════════ */}
            <div
                style={{
                    padding: `0 ${mob ? '16px' : desk ? '90px' : '48px'}`,
                    marginBottom: mob ? '72px' : '112px',
                }}
            >
                <Up>
                    <div
                        style={{
                            borderRadius: '20px',
                            background: `linear-gradient(135deg,${roseD} 0%,#7d4438 100%)`,
                            padding: mob
                                ? '52px 24px'
                                : desk
                                  ? '80px 88px'
                                  : '72px 56px',
                            display: mob ? 'block' : 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '48px',
                            position: 'relative',
                            overflow: 'hidden',
                        }}
                    >
                        <div
                            style={{
                                position: 'absolute',
                                top: '-60px',
                                right: '-60px',
                                width: '300px',
                                height: '300px',
                                borderRadius: '50%',
                                background: 'rgba(255,255,255,.07)',
                                pointerEvents: 'none',
                            }}
                        />
                        <div
                            style={{
                                position: 'absolute',
                                bottom: '-80px',
                                left: '-40px',
                                width: '280px',
                                height: '280px',
                                borderRadius: '50%',
                                background: `rgba(255,255,255,.05)`,
                                pointerEvents: 'none',
                            }}
                        />

                        <div
                            style={{
                                position: 'relative',
                                zIndex: 1,
                                marginBottom: mob ? '28px' : '0',
                            }}
                        >
                            <p
                                style={{
                                    fontFamily: "'DM Sans',sans-serif",
                                    fontSize: '.7rem',
                                    fontWeight: 500,
                                    letterSpacing: '.14em',
                                    color: 'rgba(255,255,255,.6)',
                                    textTransform: 'uppercase',
                                    marginBottom: '12px',
                                }}
                            >
                                Book a Consultation
                            </p>
                            <h2
                                style={{
                                    fontFamily: "'Cormorant Garamond',serif",
                                    fontSize: 'clamp(2rem,4.5vw,3.2rem)',
                                    fontWeight: 400,
                                    color: '#fff',
                                    lineHeight: 1.1,
                                    marginBottom: '14px',
                                }}
                            >
                                Ready to Start Your
                                <br />
                                <em>Skin Journey?</em>
                            </h2>
                            <p
                                style={{
                                    fontFamily: "'DM Sans',sans-serif",
                                    fontSize: '.9rem',
                                    fontWeight: 300,
                                    color: 'rgba(255,255,255,.6)',
                                    lineHeight: 1.85,
                                    maxWidth: '440px',
                                }}
                            >
                                Visit us at Kali Mandir Rd, Kankarbagh or call
                                us directly. Your glowing skin is just one
                                appointment away.
                            </p>
                        </div>

                        <div
                            style={{
                                position: 'relative',
                                zIndex: 1,
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '12px',
                                flexShrink: 0,
                            }}
                        >
                            <button
                                className="btn-rose"
                                style={{
                                    background: '#fff',
                                    color: roseD,
                                    border: 'none',
                                    padding: '15px 36px',
                                    borderRadius: '50px',
                                    fontFamily: "'DM Sans',sans-serif",
                                    fontSize: '.88rem',
                                    fontWeight: 500,
                                    width: mob ? '100%' : 'auto',
                                }}
                            >
                                ✦ Book Appointment
                            </button>
                            <a
                                href="tel:08797332400"
                                style={{
                                    background: 'rgba(255,255,255,.12)',
                                    color: 'rgba(255,255,255,.85)',
                                    border: '1px solid rgba(255,255,255,.25)',
                                    padding: '15px 36px',
                                    borderRadius: '50px',
                                    fontFamily: "'DM Sans',sans-serif",
                                    fontSize: '.88rem',
                                    fontWeight: 400,
                                    textDecoration: 'none',
                                    textAlign: 'center',
                                    width: mob ? '100%' : 'auto',
                                    display: 'block',
                                }}
                            >
                                📞 087973 32400
                            </a>
                            <div
                                style={{
                                    textAlign: 'center',
                                    fontFamily: "'DM Sans',sans-serif",
                                    fontSize: '.62rem',
                                    color: 'rgba(255,255,255,.38)',
                                }}
                            >
                                Kankarbagh · Patna 800026 · Opens 5 PM
                            </div>
                        </div>
                    </div>
                </Up>
            </div>

            {/* ══ FOOTER ════════════════════════════════════════ */}
            <footer
                style={{
                    background: ink,
                    padding: mob
                        ? '52px 20px 28px'
                        : `68px ${desk ? '90px' : '48px'} 36px`,
                }}
            >
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: mob
                            ? '1fr'
                            : desk
                              ? '2fr 1fr 1fr 1fr'
                              : '1fr 1fr',
                        gap: mob ? '36px' : '52px',
                        marginBottom: mob ? '36px' : '52px',
                    }}
                >
                    <div>
                        <div
                            style={{
                                fontFamily: "'Cormorant Garamond',serif",
                                fontSize: '1.35rem',
                                fontWeight: 600,
                                color: '#fff',
                                marginBottom: '4px',
                            }}
                        >
                            Skin{' '}
                            <span style={{ color: blush, fontStyle: 'italic' }}>
                                &amp;
                            </span>{' '}
                            Cosmetic Clinic
                        </div>
                        <div
                            style={{
                                fontFamily: "'DM Sans',sans-serif",
                                fontSize: '.56rem',
                                color: 'rgba(255,255,255,.28)',
                                letterSpacing: '.12em',
                                textTransform: 'uppercase',
                                marginBottom: '14px',
                            }}
                        >
                            Kankarbagh · Patna, Bihar 800026
                        </div>
                        <p
                            style={{
                                fontFamily: "'DM Sans',sans-serif",
                                fontSize: '.82rem',
                                fontWeight: 300,
                                color: 'rgba(255,255,255,.36)',
                                lineHeight: 1.85,
                                maxWidth: '280px',
                            }}
                        >
                            Advanced skincare meets personalised care in the
                            heart of Kankarbagh, Patna.
                        </p>
                    </div>
                    {[
                        {
                            h: 'Treatments',
                            ls: [
                                'HydraFacial',
                                'Laser Therapy',
                                'Botox & Fillers',
                                'Chemical Peels',
                                'PRP Therapy',
                            ],
                        },
                        {
                            h: 'Clinic',
                            ls: [
                                'About Us',
                                'Our Services',
                                'Gallery',
                                'Testimonials',
                                'Contact',
                            ],
                        },
                        {
                            h: 'Visit Us',
                            ls: [
                                '📍 Kali Mandir Rd',
                                'Kankarbagh, Patna',
                                '📞 087973 32400',
                                '⏰ Opens 5 PM',
                                '🗺️ Get Directions',
                            ],
                        },
                    ].map((col) => (
                        <div key={col.h}>
                            <div
                                style={{
                                    fontFamily: "'DM Sans',sans-serif",
                                    fontSize: '.64rem',
                                    fontWeight: 500,
                                    letterSpacing: '.12em',
                                    color: blush,
                                    textTransform: 'uppercase',
                                    marginBottom: '16px',
                                }}
                            >
                                {col.h}
                            </div>
                            {col.ls.map((l) => (
                                <div
                                    key={l}
                                    className="fl"
                                    style={{
                                        fontFamily: "'DM Sans',sans-serif",
                                        fontSize: '.82rem',
                                        fontWeight: 300,
                                        color: 'rgba(255,255,255,.34)',
                                        marginBottom: '10px',
                                    }}
                                >
                                    {l}
                                </div>
                            ))}
                        </div>
                    ))}
                </div>

                <div
                    style={{
                        borderTop: '1px solid rgba(255,255,255,.07)',
                        paddingTop: '22px',
                        display: 'flex',
                        flexDirection: mob ? 'column' : 'row',
                        justifyContent: 'space-between',
                        alignItems: mob ? 'flex-start' : 'center',
                        gap: '8px',
                    }}
                >
                    <div
                        style={{
                            fontFamily: "'DM Sans',sans-serif",
                            fontSize: '.72rem',
                            color: 'rgba(255,255,255,.22)',
                        }}
                    >
                        © 2025 Skin &amp; Cosmetic Clinic · Kankarbagh, Patna ·
                        All rights reserved
                    </div>
                    <div
                        style={{
                            fontFamily: "'Cormorant Garamond',serif",
                            fontSize: '.82rem',
                            fontStyle: 'italic',
                            color: 'rgba(255,255,255,.22)',
                        }}
                    >
                        Unlocking your natural beauty ✦
                    </div>
                </div>
            </footer>
        </div>
    );
}
