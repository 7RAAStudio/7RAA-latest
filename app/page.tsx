import Image from 'next/image';
import { Enquiry, Header, MotionControls, Process } from './studio';
import { SeaHero } from './sea-hero';
import { ReachMap } from './reach-map';
import './global-reach.css';
import { getSiteContent } from './content';
import { languages, site, socials } from './site-details';

const groupStages = [[0, 1], [2, 3], [4], [5, 6]];
const stageLabels = ['01–02', '03–04', '05', '06–07'];

export default async function Home() {
  const { locale, copy } = await getSiteContent();
  const { ui, stages, capabilities, process, beliefs, about, why, stories, audience, faq, contact, hero, stats } = copy;
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': site.url + '/#organization',
        name: '7RAA',
        alternateName: '7RAA Brand & Technology Development',
        url: site.url + '/',
        logo: site.url + '/assets/logo-wordmark.webp',
        image: site.url + '/assets/seas-social.jpg',
        description: copy.metadata.description,
        email: site.email,
        telephone: site.phone,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Maradana Road',
          addressLocality: 'Colombo',
          postalCode: '01000',
          addressCountry: 'LK',
        },
        areaServed: 'Worldwide',
        contactPoint: { '@type': 'ContactPoint', telephone: site.phone, email: site.email, contactType: 'customer service' },
        sameAs: socials.map(([, url]) => url),
      },
      {
        '@type': 'WebSite',
        '@id': site.url + '/#website',
        url: site.url + '/',
        name: '7RAA',
        description: hero.title.join(' '),
        publisher: { '@id': site.url + '/#organization' },
        inLanguage: languages.map(([code]) => code),
      },
      {
        '@type': 'FAQPage',
        inLanguage: locale,
        mainEntity: faq.items.map(([name, text]) => ({
          '@type': 'Question',
          name,
          acceptedAnswer: { '@type': 'Answer', text },
        })),
      },
      {
        '@type': 'ItemList',
        name: process.label,
        itemListOrder: 'https://schema.org/ItemListOrderAscending',
        numberOfItems: stages.length,
        itemListElement: stages.map((stage, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: stage.title,
        })),
      },
    ],
  };

  return (
    <>
      <a className="skip-link" href="#main">{ui.skip}</a>
      <Header locale={locale} ui={ui} processLabel={process.label} projectLabel={hero.cta} />
      <main id="main" tabIndex={-1}>
        <SeaHero hero={hero} location={ui.heroLocation} services={ui.services} />

        <section className="section capabilities" id="capabilities" tabIndex={-1}>
          <div className="shell capabilities-layout">
            <div className="capabilities-intro" data-reveal>
              <p className="kicker section-kicker">{capabilities.label}</p>
              <h2>{capabilities.title}</h2>
              <p>{capabilities.detail}</p>
              <a className="line-link" href="#growth">{why.label} <span aria-hidden="true">↘</span></a>
            </div>
            <div className="capability-list">
              {capabilities.groups.map(({ name, detail }, group) => (
                <article className="capability-row" key={group} data-reveal>
                  <span className="capability-number" aria-hidden="true">{stageLabels[group]}</span>
                  <div>
                    <h3>{name}</h3>
                    <p>{detail}</p>
                    <div className="capability-links">
                      {groupStages[group].map((index) => (
                        <a key={index} href={'#stage-' + String(index + 1).padStart(2, '0')}>{stages[index].title} <span aria-hidden="true">↗</span></a>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section process" id="seven" tabIndex={-1}>
          <div className="shell">
            <div className="section-heading" data-reveal>
              <div><p className="kicker section-kicker">{process.label}</p><h2>{process.title}</h2></div>
              <p>{process.detail}</p>
            </div>
            <Process stages={stages} label={process.label} />
          </div>
        </section>

        <section className="beliefs" id="raa" aria-labelledby="raa-title">
          <div className="shell" data-reveal>
            <h2 id="raa-title" className="sr-only">{beliefs.words.join('. ')}.</h2>
            <div className="belief-grid" aria-hidden="true">{beliefs.words.map((word) => <span key={word}>{word}.</span>)}</div>
            <p>{beliefs.detail}</p>
          </div>
        </section>

        <section className="studio-section" id="about" tabIndex={-1}>
          <div className="shell studio-grid">
            <div className="studio-image" data-reveal>
              <Image src="/assets/seas/coral.webp" alt="" fill unoptimized sizes="(max-width: 760px) 100vw, 55vw" />
              <span className="kicker">{ui.coralSea}</span>
            </div>
            <div className="studio-copy" data-reveal>
              <p className="kicker section-kicker">{about.label}</p>
              <h2>{about.displayTitle}</h2>
              <p className="studio-lead">{about.title}</p>
              <p>{about.detail}</p>
              <div className="studio-links">
                <a className="line-link" href="#reach">{ui.exploreReach} <span aria-hidden="true">↘</span></a>
                <a className="line-link" href={site.map} target="_blank" rel="noopener">{ui.findColombo} <span aria-hidden="true">↗</span></a>
              </div>
            </div>
          </div>
        </section>

        <section className="section research-section" id="growth" tabIndex={-1}>
          <div className="shell">
            <div className="section-heading" data-reveal>
              <div><p className="kicker section-kicker">{why.label}</p><h2>{why.title}</h2></div>
              <p>{why.detail}</p>
            </div>
            <div className="editorial-grid">
              {why.blocks.map((block) => (
                <article className="editorial-card research-card" key={block.title} data-reveal>
                  <p className="kicker">{block.label}</p>
                  <h3>{block.title}</h3>
                  <p>{block.detail}</p>
                </article>
              ))}
            </div>
            <a className="line-link editorial-link" href="#stories">{ui.exploreStories} <span aria-hidden="true">↘</span></a>
          </div>
        </section>

        <section className="global-reach" id="reach" aria-labelledby="reach-title" tabIndex={-1}>
          <div className="shell">
            <div className="reach-heading" data-reveal>
              <div>
                <p className="kicker section-kicker">{ui.globalReach}</p>
                <h2 id="reach-title">{ui.further}</h2>
              </div>
              <p>{ui.worldwide}</p>
            </div>
            <div className="reach-layout">
              <ReachMap ui={ui} details={copy.reachDetails} projectLabel={hero.cta} />
              <dl className="reach-facts">
                <div><dt>07</dt><dd>{stats[0]}</dd></div>
                <div><dt>03</dt><dd>{stats[1]}</dd></div>
              </dl>
            </div>
          </div>
        </section>

        <section className="section solutions" id="solutions" tabIndex={-1}>
          <div className="shell">
            <div className="section-heading" data-reveal>
              <div><p className="kicker section-kicker">{audience.label}</p><h2>{audience.title}</h2></div>
              <p>{audience.detail}</p>
            </div>
            <div className="audience-list">
              {audience.groups.map((group) => (
                <a className="audience-card" key={group.value} href="#contact" data-audience={group.value} data-reveal>
                  <span className="kicker">{group.name}</span>
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                  <span className="audience-arrow" aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="section stories-section" id="stories" tabIndex={-1}>
          <div className="shell">
            <div className="section-heading" data-reveal>
              <div><p className="kicker section-kicker">{stories.label}</p><h2>{stories.title}</h2></div>
              <p>{stories.detail}</p>
            </div>
            <div className="editorial-grid">
              {stories.blocks.map((block) => (
                <article className="editorial-card story-card" key={block.title} data-reveal>
                  <p className="kicker story-status">{stories.status}</p>
                  <h3>{block.title}</h3>
                  <p>{block.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section faq-section" id="faq">
          <div className="shell faq-grid">
            <div data-reveal><p className="kicker section-kicker">{faq.label}</p><h2>{faq.title}</h2></div>
            <div className="faq-list" data-reveal>
              {faq.items.map(([question, answer]) => (
                <details key={question} name="faq">
                  <summary>{question}<span aria-hidden="true" /></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="contact" id="contact" tabIndex={-1}>
          <div className="shell contact-grid">
            <div className="contact-info" data-reveal>
              <p className="kicker section-kicker">{contact.label}</p>
              <h2>{contact.title[0]}<br />{contact.title[1]}</h2>
              <p>{contact.detail}</p>
              <a className="line-link" href={'mailto:' + site.email}><bdi>{site.email}</bdi> <span aria-hidden="true">↗</span></a>
              <a className="line-link" href={site.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp <span aria-hidden="true">↗</span></a>
              <a className="line-link" href={'tel:' + site.phone}><bdi>{site.phoneDisplay}</bdi> <span aria-hidden="true">↗</span></a>
              <a className="line-link" href={site.map} target="_blank" rel="noopener">{contact.address} <span aria-hidden="true">↗</span></a>
            </div>
            <Enquiry contact={contact} ui={ui} />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="shell">
          <div className="footer-main">
            <div>
              <a className="brand footer-brand" href="#top" aria-label={ui.home}><Image src="/assets/wordmark-white.webp" width={125} height={36} unoptimized alt="" /></a>
              <address>{contact.address}<br /><a href={'tel:' + site.phone}><bdi>{site.phoneDisplay}</bdi></a></address>
            </div>
            <nav className="footer-nav" aria-labelledby="footer-menu-label">
              <p className="kicker footer-label" id="footer-menu-label">{ui.menu}</p>
              <a href="#capabilities">{ui.services}</a>
              <a href="#seven">{process.label}</a>
              <a href="#about">{ui.studio}</a>
              <a href="#reach">{ui.globalReach}</a>
              <a href="#stories">{stories.label}</a>
              <a href="#contact">{ui.contact}</a>
            </nav>
            <nav className="footer-nav" aria-labelledby="footer-social-label">
              <p className="kicker footer-label" id="footer-social-label">{ui.social}</p>
              {socials.map(([name, url]) => <a key={name} href={url} target="_blank" rel="noopener">{name} <span aria-hidden="true">↗</span></a>)}
            </nav>
          </div>
          <div className="footer-bottom">
            <small>© 2026 7RAA</small>
            <small>{ui.siteBy} <a href="https://bfoundr.com" target="_blank" rel="noopener">bfoundr</a></small>
            <MotionControls pauseLabel={ui.pause} resumeLabel={ui.resume} />
            <a className="line-link footer-top" href="#top">{ui.top} <span aria-hidden="true">↑</span></a>
          </div>
        </div>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    </>
  );
}
