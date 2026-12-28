import React, { useState, useEffect, useRef } from 'react';
import { Icon } from './icons.jsx';
import { CONTACT, VIDEO_URL, MAP_URL, GALLERY } from './content.js';
import { Brand, LangPicker, Pic } from './shared.jsx';

const BOOK = 'Register.html';

/* "a|b" is a line break, "*word*" is the emphasised word. */
const lines = s => s.split('|').map((l, i) => (
  <React.Fragment key={i}>{i > 0 && <br/>}{l.split('*').map((x, j) => (j % 2 ? <em key={j}>{x}</em> : x))}</React.Fragment>
));

function SectionTitle({ children, lead }) {
  return (
    <div className="section-head">
      <div className="section-title"><Icon.Diamond/><h2>{children}</h2><Icon.Diamond/></div>
      {lead && <p className="section-lead">{lead}</p>}
    </div>
  );
}

const NAV = ['experience', 'gallery', 'mosque', 'journey', 'visitor', 'faq'];

/* Locks page scroll, closes on Escape and returns focus while an overlay is open. */
function useOverlay(open, close, focusRef) {
  useEffect(() => {
    if (!open) return;
    const back = document.activeElement;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    /* Wait for the panel to become visible, otherwise it cannot take focus. */
    const t = setTimeout(() => focusRef.current && focusRef.current.focus({ preventScroll: true }), 60);
    const onKey = e => {
      if (e.key === 'Escape') close();
      if (e.key !== 'Tab') return;
      const box = focusRef.current && focusRef.current.closest('[role=dialog]');
      const f = box ? [...box.querySelectorAll('a[href],button,video')] : [];
      if (!f.length) return;
      const edge = e.shiftKey ? f[0] : f[f.length - 1];
      if (document.activeElement === edge || !box.contains(document.activeElement)) {
        e.preventDefault(); (e.shiftKey ? f[f.length - 1] : f[0]).focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      if (back && back.focus) back.focus({ preventScroll: true });
    };
  }, [open]);
}

/* =================== Header =================== */
function Header({ t }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const closeRef = useRef(null);
  const close = () => setMenuOpen(false);
  useOverlay(menuOpen, close, closeRef);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      /* Highlight the section that is under the header. */
      let now = '';
      for (const n of NAV) {
        const el = document.getElementById(n);
        if (el && el.getBoundingClientRect().top <= 180) now = n;
      }
      setActive(now);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const mq = window.matchMedia('(min-width: 1200px)');
    const onWide = e => { if (e.matches) setMenuOpen(false); };
    mq.addEventListener('change', onWide);
    return () => { window.removeEventListener('scroll', onScroll); mq.removeEventListener('change', onWide); };
  }, []);

  /* The open menu locks scrolling, so close it first and then move. */
  const go = (e, id) => {
    e.preventDefault();
    close();
    setTimeout(() => { document.getElementById(id).scrollIntoView(); history.replaceState(null, '', '#' + id); }, 160);
  };
  const cur = id => (active === id ? 'true' : undefined);

  return (
    <>
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-bar">
        <a href="#top" className="brand"><Brand t={t}/></a>
        <nav className="nav" aria-label={t.menu}>
          {NAV.map(n => (
            <a key={n} href={`#${n}`} aria-current={cur(n)} className={active === n ? 'active' : ''}>{t['n_' + n]}</a>
          ))}
        </nav>
        <div className="header-actions">
          <LangPicker t={t} page="home"/>
          <a className="btn-book" href={BOOK}>{t.book_s}</a>
          <button className="menu-btn" aria-label={t.menu} aria-expanded={menuOpen}
                  aria-controls="menu" onClick={() => setMenuOpen(true)}><Icon.Menu/></button>
        </div>
        </div>
      </header>

      <div id="menu" className={`mobile-menu ${menuOpen ? 'open' : ''}`} role="dialog" aria-modal="true" aria-label={t.menu}>
        <div className="nav-bar">
          <span className="brand"><Brand t={t}/></span>
          <button ref={closeRef} className="menu-btn" aria-label={t.close} onClick={close}><Icon.Close/></button>
        </div>
        <nav className="mobile-menu-links" aria-label={t.menu}>
          {NAV.map(n => (
            <a key={n} href={`#${n}`} aria-current={cur(n)} className={`m-link ${active === n ? 'active' : ''}`} onClick={e => go(e, n)}>{t['n_' + n]}</a>
          ))}
          <a className="btn-book" href={BOOK}>{t.book}</a>
          <a className="m-directions" href={MAP_URL} target="_blank" rel="noopener">{t.directions}</a>
          <ContactLines br/>
        </nav>
      </div>
    </>
  );
}

function ContactLines({ br }) {
  const out = [];
  if (CONTACT.email) out.push(<a key="e" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>);
  if (CONTACT.phone) out.push(<a key="p" href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>{CONTACT.phone}</a>);
  return out.map((x, i) => br ? <React.Fragment key={i}><br/>{x}</React.Fragment> : <li key={i}>{x}</li>);
}

/* =================== Hero =================== */
function Hero({ t, onWatch }) {
  return (
    <section id="top" className="hero">
      <picture>
        <source media="(max-width: 768px)" sizes="100vw" srcSet={`${t.base}assets/hero-phone-800.webp 800w, ${t.base}assets/hero-phone-1400.webp 1400w`}/>
        <img className="hero-photo" sizes="100vw" fetchpriority="high"
             srcSet={`${t.base}assets/hero-1400.webp 1400w, ${t.base}assets/hero-2400.webp 2400w`}
             src={`${t.base}assets/hero-1400.webp`} alt={t.s3}/>
      </picture>
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <div className="hero-text">
          <span className="eyebrow">{t.eyebrow}</span>
          <h1 className="hero-h1">{lines(t.h1)}</h1>
          <p className="hero-p">{t.intro}</p>
          <div className="hero-ctas">
            <a className="btn btn-primary" href={BOOK}>{t.book} <Icon.Arrow/></a>
            {VIDEO_URL ? (
              <button className="watch-btn" onClick={onWatch}><span className="play"><Icon.Play/></span>{t.see_gallery}</button>
            ) : (
              <a className="watch-btn" href="#gallery"><span className="play"><Icon.Image/></span>{t.see_gallery}</a>
            )}
          </div>
          <p className="hero-line">{t.line}</p>
        </div>
        <ul className="hero-card">
          {[[Icon.Clock, t.k1, t.k1p], [Icon.Users, t.k2, t.k2p], [Icon.Globe, t.k3, t.k3p], [Icon.Gift, t.k4, t.k4p]].map(([Ic, a, b]) => (
            <li key={a} className="hero-card-row">
              <span className="hero-card-icon"><Ic/></span>
              <span className="hero-card-label"><strong>{a}</strong>{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* =================== Experience =================== */
function Authentic({ t }) {
  const cards = [
    { img: 'hospitality', Ic: Icon.GroupSmall, h: t.c1, p: t.c1p },
    { img: 'gift', Ic: Icon.Gift, h: t.c2, p: t.c2p },
    { img: 'qahwa', Ic: Icon.CoffeeCup, h: t.c3, p: t.c3p },
    { img: 'dates', Ic: Icon.Palm, h: t.c4, p: t.c4p },
  ];
  return (
    <section id="experience" className="s-authentic">
      <div className="container authentic-grid">
        <div>
          <span className="eyebrow">{t.e_eyebrow}</span>
          <h2 className="authentic-h">{lines(t.e_h)}</h2>
          <p className="authentic-p">{t.e_p}</p>
          <a href="#expect" className="btn-arrow">{t.e_link} <Icon.Arrow/></a>
        </div>
        <div className="card-row">
          {cards.map(c => (
            <div key={c.img} className="feature-card">
              <div className="img"><Pic t={t} name={c.img} alt="" sizes="(max-width: 640px) 104px, (max-width: 1080px) 46vw, 210px" small={400} large={900}/></div>
              <div className="feature-icon"><c.Ic/></div>
              <h3>{c.h}</h3>
              <p>{c.p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =================== What to Expect =================== */
function Expect({ t }) {
  const items = [
    { Ic: Icon.Mosque, h: t.x1, p: t.x1p },
    { Ic: Icon.Book, h: t.x2, p: t.x2p },
    { Ic: Icon.Chat, h: t.x3, p: t.x3p },
    { Ic: Icon.Books, h: t.x4, p: t.x4p },
  ];
  return (
    <section id="expect" className="s-expect">
      <div className="container">
        <SectionTitle>{t.x_h}</SectionTitle>
        <div className="expect-grid">
          {items.map(({ Ic, h, p }) => (
            <div key={h} className="expect-item">
              <div className="expect-icon"><Ic/></div>
              <h3>{h}</h3>
              <p>{p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =================== The Mosque =================== */
function MosqueSection({ t }) {
  const facts = [[t.f1, '2021'], [t.f2, t.f2v], [t.f3, t.f3v], [t.f4, <bdi>3,600 m²</bdi>]];
  return (
    <section id="mosque" className="s-mosque">
      <div className="container mosque-grid">
        <div className="mosque-img"><Pic t={t} name="mosque" alt={t.p8} sizes="(max-width: 900px) 100vw, 580px"/></div>
        <div>
          <span className="eyebrow">{t.n_mosque}</span>
          <h2 className="mosque-h">{t.foot_addr.split('|')[0]}</h2>
          <p className="mosque-p">{t.m_p1}</p>
          <p className="mosque-p">{t.m_p2}</p>
          <dl className="mosque-facts">
            {facts.map(([k, v]) => (
              <div key={k} className="mosque-fact"><dt className="mosque-fact-k">{k}</dt><dd className="mosque-fact-v">{v}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* =================== Gallery =================== */
function Gallery({ t }) {
  const [open, setOpen] = useState(-1);
  const [all, setAll] = useState(false);
  const n = GALLERY.length;
  const closeRef = useRef(null);
  const grid = useRef(null);
  const touch = useRef(0);
  const src = i => `${t.base}assets/gallery/${GALLERY[(i + n) % n].id}.webp`;
  const close = () => setOpen(-1);
  const move = d => setOpen(i => (i + d + n) % n);
  useOverlay(open >= 0, close, closeRef);

  /* As soon as the first screen has loaded, fetch the gallery, so photos are ready before you scroll to them. */
  useEffect(() => {
    const ready = () => grid.current && grid.current.querySelectorAll('img').forEach(i => { i.loading = 'eager'; });
    if (document.readyState === 'complete') ready();
    else { window.addEventListener('load', ready, { once: true }); return () => window.removeEventListener('load', ready); }
  }, []);
  useEffect(() => {
    if (open < 0) return;
    [1, -1].forEach(d => { new Image().src = src(open + d); });   /* next and previous open at once */
    const rtl = t.dir === 'rtl' ? -1 : 1;
    const onKey = e => { if (e.key === 'ArrowRight') move(rtl); if (e.key === 'ArrowLeft') move(-rtl); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
  const showAll = () => { setAll(true); setTimeout(() => grid.current.children[5].focus({ preventScroll: true }), 30); };

  const g = GALLERY[open];
  return (
    <section id="gallery" className="s-gallery">
      <div className="container">
        <SectionTitle lead={t.g_lead}>{t.n_gallery}</SectionTitle>
        <div ref={grid} className={`gallery-grid ${all ? 'all' : ''}`}>
          {GALLERY.map((p, i) => (
            <button key={p.id} className={`gallery-item ${p.size}`} style={{ backgroundColor: p.color }} onClick={() => setOpen(i)}>
              <img src={`${t.base}assets/gallery/${p.id}-sm.webp`} alt={t[`p${i + 1}`]} loading="lazy" decoding="async"/>
            </button>
          ))}
        </div>
        {!all && <button className="btn btn-outline gallery-more" onClick={showAll}>{t.g_all} ({n})</button>}
      </div>
      {g && (
        <div className="modal-backdrop gallery-view" role="dialog" aria-modal="true" aria-label={t.n_gallery} onClick={close}
             onTouchStart={e => { touch.current = e.touches[0].clientX; }}
             onTouchEnd={e => { const d = (e.changedTouches[0].clientX - touch.current) * (t.dir === 'rtl' ? -1 : 1); if (Math.abs(d) > 50) move(d < 0 ? 1 : -1); }}>
          <figure onClick={e => e.stopPropagation()}>
            <img key={g.id} src={src(open)} alt={t[`p${open + 1}`]}/>
            <figcaption>
              <button aria-label={t.prev} onClick={() => move(-1)}><Icon.Arrow className="flip"/></button>
              <span aria-live="polite">{t[`p${open + 1}`]}<small dir="ltr">{open + 1} / {n}</small></span>
              <button aria-label={t.next} onClick={() => move(1)}><Icon.Arrow/></button>
            </figcaption>
          </figure>
          <button ref={closeRef} className="gallery-close" aria-label={t.close} onClick={close}><Icon.Close/></button>
        </div>
      )}
    </section>
  );
}

/* =================== Journey =================== */
function Journey({ t }) {
  const STEPS = ['courtyard', 'minaret', 'prayer-hall', 'minbar', 'dome-calligraphy', 'qahwa'].map((img, i) => ({ img, h: t[`s${i + 1}`], p: t[`s${i + 1}p`] }));
  const [active, setActive] = useState(0);
  const s = STEPS[active];
  const pic = (x, sizes) => <Pic t={t} name={`steps/${x.img}`} alt={x.h} sizes={sizes} small={700} large={1400}/>;
  return (
    <section id="journey" className="s-journey">
      <div className="container journey-grid">
        <div>
          <span className="eyebrow">{t.j_eyebrow}</span>
          <h2 className="journey-h">{t.j_h.split(/(\S+-\S+)/).map((x, i) => (i % 2 ? <span key={i} className="nowrap">{x}</span> : x))}</h2>
          <p className="journey-sub">{t.j_p}</p>
          <ol className="steps">
            {STEPS.map((x, i) => (
              <li key={x.h} className={`step ${active === i ? 'active' : ''}`}>
                <button aria-pressed={active === i} onClick={() => setActive(i)}>
                  <span className="step-num">{i + 1}</span>
                  <span className="step-h">{x.h}</span>
                  <span className="step-p">{x.p}</span>
                </button>
                {active === i && <div className="step-photo">{pic(x, '100vw')}</div>}
              </li>
            ))}
          </ol>
          <a href={BOOK} className="btn btn-outline">{t.book}</a>
        </div>
        <div className="journey-img" key={s.img}>{pic(s, '(max-width: 1080px) 100vw, 580px')}</div>
      </div>
    </section>
  );
}

/* =================== Visitor Info =================== */
function VisitorInfo({ t }) {
  const cards = [
    { Ic: Icon.Calendar, h: t.v1, p: t.v1p },
    { Ic: Icon.Clock, h: t.v2, p: t.v2p },
    { Ic: Icon.Shirt, h: t.v3, p: t.v3p },
    { Ic: Icon.GroupSmall, h: t.v4, p: t.v4p },
    { Ic: Icon.Globe, h: t.v5, p: t.v5p },
    { Ic: Icon.Pin, h: t.v6, p: t.v6p, link: true },
  ];
  return (
    <section id="visitor" className="s-visitor">
      <div className="container">
        <SectionTitle lead={t.v_lead}>{t.v_h}</SectionTitle>
        <div className="visitor-grid">
          {cards.map(({ Ic, h, p, link }) => (
            <div key={h} className="visitor-card">
              <div className="visitor-icon"><Ic/></div>
              <div>
                <h3>{h}</h3>
                <p>{p}</p>
                {link && <a className="text-link" href={MAP_URL} target="_blank" rel="noopener">{t.directions}</a>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =================== Register =================== */
function Register({ t }) {
  return (
    <section id="register" className="s-register">
      <div className="register-img"><Pic t={t} name="register" alt={t.s4} sizes="(max-width: 1080px) 100vw, 44vw"/></div>
      <div className="register-content">
        <div>
          <span className="eyebrow">{t.r_eyebrow}</span>
          <h2 className="register-h">{t.r_h}<span className="accent">{t.r_accent}</span></h2>
          <p className="register-p">{t.r_p}</p>
          <div className="register-buttons">
            <a className="btn-register primary" href={BOOK}><Icon.Users style={{ width: 18, height: 18 }}/> {t.r_one}</a>
            <a className="btn-register outline" href={`${BOOK}?for=group`}><Icon.GroupSmall/> {t.r_group}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =================== About Us =================== */
function About({ t }) {
  const values = [
    { Ic: Icon.Star, h: t.a1, p: t.a1p },
    { Ic: Icon.GroupSmall, h: t.a2, p: t.a2p },
    { Ic: Icon.Book, h: t.a3, p: t.a3p },
  ];
  return (
    <section id="about" className="s-about">
      <div className="container about-grid">
        <div>
          <span className="eyebrow">{t.n_about}</span>
          <h2 className="about-h">{t.a_h}</h2>
          <p className="about-p">{t.a_p}</p>
        </div>
        <div className="about-values">
          {values.map(({ Ic, h, p }) => (
            <div key={h} className="about-value"><div className="about-value-icon"><Ic/></div><div><h3>{h}</h3><p>{p}</p></div></div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =================== FAQ =================== */
function FAQ({ t }) {
  return (
    <section id="faq" className="s-faq">
      <div className="container">
        <SectionTitle>{t.faq_h}</SectionTitle>
        <div className="faq-list">
          {[1, 2, 3, 4, 5, 6].map(n => ({ q: t[`q${n}`], a: t[`a_${n}`] })).map((x, i) => (
            <details key={x.q} className="faq-item" name="faq" open={i === 0}>
              <summary className="faq-q"><h3>{x.q}</h3><span className="faq-chev"><Icon.ChevronDown/></span></summary>
              <p>{x.a}</p>
            </details>
          ))}
        </div>
        <div className="faq-cta"><a className="btn btn-primary" href={BOOK}>{t.book} <Icon.Arrow/></a></div>
      </div>
    </section>
  );
}

/* =================== Footer =================== */
function Footer({ t }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="brand-block">
            <a href="#top" className="brand"><Brand t={t}/></a>
            <p>{t.foot_p}</p>
            <a className="btn btn-outline" href={BOOK}>{t.book}</a>
          </div>
          <div>
            <h2>{t.menu}</h2>
            <ul>{[...NAV, 'about'].map(n => <li key={n}><a href={`#${n}`}>{t['n_' + n]}</a></li>)}</ul>
          </div>
          <div>
            <h2>{t.language}</h2>
            <ul>{t.langs.map(l => <li key={l.code}><a href={l.home} lang={l.code}>{l.name}</a></li>)}</ul>
          </div>
          <div>
            <h2>{t.foot_find}</h2>
            <ul>
              <li>{lines(t.foot_addr)}</li>
              <li><a className="footer-link" href={MAP_URL} target="_blank" rel="noopener">{t.directions}</a></li>
              <ContactLines/>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span><bdi>© 2026 Masjid Badriya Tour.</bdi> {t.rights}</span>
          <span>{t.made}</span>
        </div>
      </div>
    </footer>
  );
}

function VideoModal({ t, onClose }) {
  const ref = useRef(null);
  useOverlay(true, onClose, ref);
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={t.n_experience} onClick={onClose}>
      <div className="modal video" onClick={e => e.stopPropagation()}>
        <button ref={ref} className="modal-close" aria-label={t.close} onClick={onClose}><Icon.Close/></button>
        <video src={VIDEO_URL} controls autoPlay playsInline/>
      </div>
    </div>
  );
}

export default function Home({ t }) {
  const [video, setVideo] = useState(false);
  return (
    <>
      <a className="skip-link" href="#main">{t.skip}</a>
      <Header t={t}/>
      <main id="main">
        <Hero t={t} onWatch={() => setVideo(true)}/>
        <Authentic t={t}/>
        <Gallery t={t}/>
        <Expect t={t}/>
        <MosqueSection t={t}/>
        <Journey t={t}/>
        <VisitorInfo t={t}/>
        <Register t={t}/>
        <About t={t}/>
        <FAQ t={t}/>
      </main>
      <Footer t={t}/>
      {video && <VideoModal t={t} onClose={() => setVideo(false)}/>}
    </>
  );
}