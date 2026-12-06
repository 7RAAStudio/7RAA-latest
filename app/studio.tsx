'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { FormEvent, KeyboardEvent, MouseEvent as ReactMouseEvent } from 'react';
import type { SiteContent } from './content';
import { languages, site, type Locale } from './site-details';

const sections = ['#capabilities', '#seven', '#about', '#solutions', '#contact'];

export function Header({ locale, ui, processLabel, projectLabel }: {
  locale: Locale;
  ui: SiteContent['ui'];
  processLabel: string;
  projectLabel: string;
}) {
  const links = [ui.services, processLabel, ui.studio, ui.audience];
  const [panel, setPanel] = useState<'navigation' | 'language' | null>(null);
  const open = panel === 'navigation';
  const languageOpen = panel === 'language';
  const [active, setActive] = useState('');
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const languagePicker = useRef<HTMLDivElement>(null);
  const languageToggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const destinations = sections
      .map((href) => document.getElementById(href.slice(1)))
      .filter((section) => section !== null)
      .reverse();
    let frame = 0;

    function updateActive() {
      frame = 0;
      const marker = Math.min(160, window.innerHeight * 0.32);
      const current = destinations.find((section) => section.getBoundingClientRect().top <= marker);
      setActive(current ? '#' + current.id : '');
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateActive);
    }

    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('hashchange', scheduleUpdate);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('hashchange', scheduleUpdate);
    };
  }, []);

  useEffect(() => {
    if (!panel) return;
    const boundary = panel === 'language' ? languagePicker.current : header.current;
    const focusTarget = panel === 'language' ? '.language-option[aria-current="true"]' : '.navigation a';
    boundary?.querySelector<HTMLElement>(focusTarget)?.focus({ preventScroll: true });

    function closeFromOutside(event: PointerEvent) {
      if (event.target instanceof Node && !boundary?.contains(event.target)) setPanel(null);
    }

    document.addEventListener('pointerdown', closeFromOutside);
    return () => document.removeEventListener('pointerdown', closeFromOutside);
  }, [panel]);

  function followSection(event: ReactMouseEvent<HTMLAnchorElement>) {
    if (!open || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const hash = event.currentTarget.hash;
    setPanel(null);
    window.requestAnimationFrame(() => {
      const destination = document.getElementById(hash.slice(1));
      destination?.focus({ preventScroll: true });
      if (location.hash === hash) destination?.scrollIntoView();
      else location.hash = hash;
    });
  }

  function handleKey(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== 'Escape' || !panel) return;
    setPanel(null);
    (languageOpen ? languageToggle.current : toggle.current)?.focus();
  }

  function navigateLanguages(event: KeyboardEvent<HTMLDivElement>) {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    if (!languageOpen) {
      setPanel('language');
      return;
    }

    const options = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('.language-option'));
    const current = options.findIndex((option) => option === document.activeElement);
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? options.length - 1
      : (current + (event.key === 'ArrowDown' ? 1 : -1) + options.length) % options.length;
    options[next]?.focus();
  }

  function chooseLanguage(next: Locale) {
    if (next === locale) {
      setPanel(null);
      languageToggle.current?.focus();
      return;
    }

    const destination = new URL(window.location.href);
    destination.searchParams.set('lang', next);
    window.location.assign(destination);
  }

  return (
    <header id="top" ref={header} className="site-header" onKeyDown={handleKey}>
      <div className="shell header-layout">
        <a className="brand header-brand" href="#top" aria-label={ui.home} onClick={() => setPanel(null)}>
          <Image src="/assets/wordmark-navy.webp" width={125} height={36} unoptimized alt="" />
        </a>
        <div className="header-actions">
          <div className="language-picker" ref={languagePicker} onKeyDown={navigateLanguages} onBlur={(event) => {
            if (languageOpen && !event.currentTarget.contains(event.relatedTarget)) setPanel(null);
          }}>
            <button
              className="language-trigger"
              ref={languageToggle}
              type="button"
              aria-label={ui.language + ' · ' + languages.find(([code]) => code === locale)?.[1]}
              aria-expanded={languageOpen}
              aria-controls="language-options"
              onClick={() => setPanel(languageOpen ? null : 'language')}
            >
              <span className="language-globe" aria-hidden="true" />
              <span aria-hidden="true">{locale.toUpperCase()}</span>
              <span className="language-chevron" aria-hidden="true" />
            </button>
            <ul className="language-options" id="language-options" hidden={!languageOpen} aria-label={ui.language}>
              {languages.map(([code, name]) => (
                <li key={code}>
                  <button
                    className="language-option"
                    type="button"
                    data-language={code}
                    aria-current={code === locale ? 'true' : undefined}
                    onClick={() => chooseLanguage(code)}
                  >
                    <bdi lang={code}>{name}</bdi>
                    <span className="language-code" aria-hidden="true">{code.toUpperCase()}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <button ref={toggle} className="menu-toggle" aria-controls="navigation" aria-expanded={open} type="button" onClick={() => setPanel(open ? null : 'navigation')}>
            <span>{open ? ui.closeMenu : ui.menu}</span><i aria-hidden="true" />
          </button>
          <a href="#contact" className="desktop-contact" onClick={followSection} aria-current={active === '#contact' ? 'location' : undefined}>{projectLabel} <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <nav className="navigation" id="navigation" hidden={!open}>
        <div className="shell navigation-grid">
          {links.map((label, index) => (
            <a key={sections[index]} href={sections[index]} aria-current={active === sections[index] ? 'location' : undefined} onClick={followSection}>
              <span>{label}</span><span aria-hidden="true">↘</span>
            </a>
          ))}
          <a href="#contact" className="mobile-contact" aria-current={active === '#contact' ? 'location' : undefined} onClick={followSection}>
            <span>{projectLabel}</span><span aria-hidden="true">↗</span>
          </a>
        </div>
      </nav>
    </header>
  );
}

export function MotionControls({ pauseLabel, resumeLabel }: { pauseLabel: string; resumeLabel: string }) {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    try {
      if (localStorage.getItem('7raa-studio-motion') === 'paused') {
        html.dataset.motion = 'paused';
        setPaused(true);
      }
    } catch {}

    const studioImage = document.querySelector<HTMLElement>('.studio-image');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;

    function updateScroll() {
      frame = 0;
      const height = window.innerHeight;

      if (reducedMotion.matches || html.dataset.motion === 'paused') return;

      const studioBounds = studioImage?.getBoundingClientRect();
      if (studioImage && studioBounds && studioBounds.bottom > 0 && studioBounds.top < height) {
        const progress = (height - studioBounds.top) / (height + studioBounds.height);
        studioImage.style.setProperty('--studio-travel', ((progress - 0.5) * 58).toFixed(2) + 'px');
      }
    }

    function scheduleScroll() {
      if (!frame) frame = window.requestAnimationFrame(updateScroll);
    }

    updateScroll();
    window.addEventListener('scroll', scheduleScroll, { passive: true });
    window.addEventListener('resize', scheduleScroll);
    reducedMotion.addEventListener('change', scheduleScroll);

    const cleanup = () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scheduleScroll);
      window.removeEventListener('resize', scheduleScroll);
      reducedMotion.removeEventListener('change', scheduleScroll);
    };

    if (!('IntersectionObserver' in window)) return cleanup;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -7%' });

    const elements = Array.from(document.querySelectorAll('[data-reveal]'));
    elements.forEach((element) => {
      if (element.getBoundingClientRect().top < window.innerHeight) element.classList.add('is-visible');
      else observer.observe(element);
    });
    html.classList.add('has-motion');

    return () => {
      cleanup();
      observer.disconnect();
      html.classList.remove('has-motion');
    };
  }, []);

  function toggle() {
    const next = !paused;
    setPaused(next);
    document.documentElement.dataset.motion = next ? 'paused' : 'playing';
    window.dispatchEvent(new Event('scroll'));
    try { localStorage.setItem('7raa-studio-motion', next ? 'paused' : 'playing'); } catch {}
  }

  return <button type="button" className="motion-toggle" onClick={toggle}>{paused ? resumeLabel : pauseLabel}</button>;
}

function stageNumber(index: number) {
  return String(index + 1).padStart(2, '0');
}

export function Process({ stages, label }: { stages: SiteContent['stages']; label: string }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    function syncHash() {
      const match = location.hash.match(/^#stage-0([1-7])$/);
      if (match) setActive(Number(match[1]) - 1);
    }

    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  function handleTabKeys(event: KeyboardEvent<HTMLButtonElement>) {
    let next: number;

    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        next = (active + 1) % stages.length;
        break;
      case 'ArrowUp':
      case 'ArrowLeft':
        next = (active + stages.length - 1) % stages.length;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = stages.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="process-board" id="journey" data-reveal>
      <div className="process-tabs" role="tablist" aria-label={label}>
        {stages.map((stage, index) => {
          const number = stageNumber(index);
          return (
            <button type="button" key={stage.title} role="tab" id={'stage-' + number} aria-controls={'stage-panel-' + number} aria-selected={index === active} aria-label={number + ' ' + stage.title}
              tabIndex={index === active ? 0 : -1} onClick={() => setActive(index)} onKeyDown={handleTabKeys} ref={(button) => { tabs.current[index] = button; }}>
              <span className="tab-number">{number}</span><span className="tab-name">{stage.title}</span>
            </button>
          );
        })}
      </div>
      <div className="process-panels">
        {stages.map((stage, index) => {
          const number = stageNumber(index);
          return (
            <div className="process-panel" key={stage.title} role="tabpanel" id={'stage-panel-' + number} aria-labelledby={'stage-' + number} hidden={index !== active} tabIndex={0}>
              <div className="process-watermark" aria-hidden="true">{number}</div>
              <p className="kicker"><span className="kicker-mark" aria-hidden="true" /> {stage.title}</p>
              <h3>{stage.summary}</h3>
              <p className="process-description">{stage.detail}</p>
              <ul>{stage.deliverables.map((deliverable) => <li key={deliverable}>{deliverable}</li>)}</ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function Enquiry({ contact, ui }: { contact: SiteContent['contact']; ui: SiteContent['ui'] }) {
  const [audience, setAudience] = useState('');
  const [draft, setDraft] = useState('');

  useEffect(() => {
    function prefill(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>('a[data-audience]');
      if (link?.dataset.audience) setAudience(link.dataset.audience);
    }

    document.addEventListener('click', prefill);
    return () => document.removeEventListener('click', prefill);
  }, []);

  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const selected = contact.options.find(({ value }) => value === data.get('type'));
    const body = [
      'Hello 7RAA, I would like a consultation.',
      'Name: ' + data.get('name'),
      'Email: ' + data.get('email'),
      'I am a: ' + (selected?.value ?? ''),
      '',
      data.get('message') || '',
    ].join('\n');
    const url = site.whatsapp + '?text=' + encodeURIComponent(body);
    setDraft(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  return (
    <form className="enquiry" id="enquiry" action="#contact" method="post" onSubmit={openDraft} data-reveal>
      <div className="form-row">
        <label>{contact.fields[0]}<input name="name" type="text" required autoComplete="name" /></label>
        <label>{contact.fields[1]}<input name="email" type="email" dir="ltr" required autoComplete="email" /></label>
      </div>
      <label>{contact.audience}
        <select name="type" value={audience} onChange={(event) => setAudience(event.target.value)} required>
          <option value="" disabled>{ui.chooseOption}</option>
          {contact.options.map(({ value, label }) => <option value={value} key={value}>{label}</option>)}
        </select>
      </label>
      <label>{contact.fields[2]}<textarea name="message" rows={3} /></label>
      <button className="button button-dark" type="submit">{ui.continueWhatsapp} <span aria-hidden="true">↗</span></button>
      <p className="form-note">{contact.note}</p>
      <p className="form-note" role="status">
        {draft && <a className="line-link" href={draft} target="_blank" rel="noopener noreferrer">{ui.whatsappNote} <span aria-hidden="true">↗</span></a>}
      </p>
    </form>
  );
}
