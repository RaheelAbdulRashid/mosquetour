import React, { useEffect, useRef } from 'react';
import { Icon } from './icons.jsx';

/* Responsive photo: assets/<name>-<small>.webp and assets/<name>-<large>.webp */
export function Pic({ t, name, alt = '', sizes, small = 700, large = 1400 }) {
  const f = w => `${t.base}assets/${name}-${w}.webp`;
  return <img alt={alt} loading="lazy" decoding="async" sizes={sizes} srcSet={`${f(small)} ${small}w, ${f(large)} ${large}w`} src={f(large)}/>;
}

export function Brand({ t }) {
  return (
    <>
      <span className="brand-mark"><Icon.BrandMark/></span>
      <span><span className="brand-name">{t.brand1}</span><span className="brand-sub">{t.brand2}</span></span>
    </>
  );
}

/* Real links, so it works without scripts and search engines find every language. */
export function LangPicker({ t, page }) {
  const ref = useRef(null);
  useEffect(() => {
    const shut = e => {
      const d = ref.current;
      if (!d || !d.open) return;
      if (e.type === 'keydown' ? e.key === 'Escape' : !d.contains(e.target)) {
        d.open = false;
        if (e.type === 'keydown') d.firstChild.focus();
      }
    };
    document.addEventListener('click', shut);
    document.addEventListener('keydown', shut);
    return () => { document.removeEventListener('click', shut); document.removeEventListener('keydown', shut); };
  }, []);
  return (
    <details className="lang" ref={ref}>
      <summary aria-label={`${t.language}: ${t.name}`}><Icon.Globe/><span className="lang-full">{t.name}</span><span className="lang-short">{t.short}</span><Icon.ChevronDown/></summary>
      <div className="lang-list">
        {t.langs.map(l => (
          <a key={l.code} href={l[page]} lang={l.code} hrefLang={l.code} dir={l.dir} aria-current={l.code === t.code ? 'true' : undefined}>{l.name}</a>
        ))}
      </div>
    </details>
  );
}
