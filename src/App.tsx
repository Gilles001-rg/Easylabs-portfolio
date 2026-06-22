import { I18nProvider, useI18n } from './i18n'
import { Section } from './components/Section'
import { LangToggle } from './components/LangToggle'

const CONTACT_HREF = 'mailto:Easygroupe12@gmail.com'

function Topbar() {
  const { t } = useI18n()
  return (
    <header className="topbar">
      <a className="brand" href="#top" aria-label="EASY LABS, accueil">
        <img
          className="brand__logo"
          src="/easylabs-logo.webp"
          alt="EASY LABS"
          width="667"
          height="160"
        />
      </a>
      <nav className="nav" aria-label="Navigation">
        <a href="#work">{t.nav.work}</a>
        <a href="#offers">{t.nav.offers}</a>
        <a href="#why">{t.nav.why}</a>
        <a href="#contact">{t.nav.contact}</a>
      </nav>
      <LangToggle />
    </header>
  )
}

function Hero() {
  const { t } = useI18n()
  return (
    <section className="hero" id="top">
      <div className="hero__grid" aria-hidden="true" />
      <div className="section__grid">
        <aside className="rail rail--hero" aria-hidden="true">
          <span className="rail__tag">x:00 / hero</span>
          <span className="rail__coord">01°06′N</span>
        </aside>

        <div className="section__content">
          <div className="hero__frame">
            <span className="reg reg--tl" aria-hidden="true" />
            <span className="reg reg--tr" aria-hidden="true" />
            <span className="reg reg--bl" aria-hidden="true" />
            <span className="reg reg--br" aria-hidden="true" />

            <p className="hero__eyebrow">{t.hero.eyebrow}</p>

            <div className="cote" aria-hidden="true">
              <span className="cote__line" />
              <span className="cote__label">{t.hero.sequenceLabel}</span>
            </div>

            <h1 className="hero__title">
              {t.hero.titleLead}
              <span className="accent">{t.hero.titleAccent}</span>
            </h1>

            <p className="hero__sub">{t.hero.sub}</p>

            <div className="hero__cta">
              <a className="btn btn--solid" href="#work">
                {t.hero.cta1} <span aria-hidden="true">→</span>
              </a>
              <a className="btn btn--ghost" href={CONTACT_HREF}>
                {t.hero.cta2}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Offers() {
  const { t } = useI18n()
  return (
    <Section id="offers" rail="§ offres" coord="3 modes">
      <h2 className="section__title">{t.offers.title}</h2>
      <ol className="offers">
        {t.offers.items.map((o) => (
          <li key={o.index} className={`offer${o.badge ? ' offer--lead' : ''}`}>
            <div className="offer__head">
              <span className="offer__index">{o.index}</span>
              <h3 className="offer__name">{o.name}</h3>
              {o.badge && <span className="offer__badge">{o.badge}</span>}
            </div>
            <p className="offer__body">{o.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function Work() {
  const { t } = useI18n()
  return (
    <Section id="work" rail="§ réalisations" coord="prod.">
      <h2 className="section__title">{t.work.title}</h2>
      <div className="works">
        {t.work.items.map((w, i) => (
          <article key={w.code} className={`work${i % 2 === 1 ? ' work--flip' : ''}`}>
            <figure className="shot">
              <div className="shot__frame">
                <span className="reg reg--tl" aria-hidden="true" />
                <span className="reg reg--tr" aria-hidden="true" />
                <span className="reg reg--bl" aria-hidden="true" />
                <span className="reg reg--br" aria-hidden="true" />
                <img
                  className="shot__img"
                  src={w.image}
                  alt={`${w.name}, ${w.kind}`}
                  loading="lazy"
                  decoding="async"
                />
                {w.demoOnly && <span className="shot__watermark">{t.work.demoTag}</span>}
              </div>
              <figcaption className="shot__meta">
                <span className="shot__dim">{w.code}-001</span>
              </figcaption>
            </figure>

            <div className="work__body">
              <p className="work__kind">{w.kind}</p>
              <h3 className="work__name">{w.name}</h3>
              <p className="work__desc">{w.body}</p>
              <p className="work__stack">{w.stack}</p>
              {w.url && (
                <a
                  className="work__link"
                  href={`https://${w.url}`}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  {t.work.visit} {w.url} <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

function Why() {
  const { t } = useI18n()
  return (
    <Section id="why" rail="§ pourquoi" coord="méthode">
      <div className="why">
        <div className="why__intro">
          <h2 className="section__title">{t.why.title}</h2>
          <p className="why__lead">{t.why.lead}</p>
        </div>
        <ul className="why__points">
          {t.why.points.map((p) => (
            <li key={p.label} className="why__point">
              <span className="why__mark" aria-hidden="true" />
              <span>
                <strong>{p.label}</strong> : {p.text}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

function Cta() {
  const { t } = useI18n()
  return (
    <Section id="contact" rail="§ contact" coord="x:fin" className="section--cta">
      <div className="cta">
        <h2 className="cta__title">{t.cta.title}</h2>
        <p className="cta__text">{t.cta.text}</p>
        <a className="btn btn--solid btn--lg" href={CONTACT_HREF}>
          {t.cta.button} <span aria-hidden="true">→</span>
        </a>
      </div>
    </Section>
  )
}

function Footer() {
  const { t } = useI18n()
  return (
    <footer className="footer">
      <div className="section__grid">
        <aside className="rail" aria-hidden="true">
          <span className="rail__tag">06°08′N</span>
        </aside>
        <div className="section__content footer__content">
          <div className="footer__brand">
            <img
              className="footer__logo"
              src="/easylabs-logo.webp"
              alt="EASY LABS"
              width="667"
              height="160"
            />
            <p className="footer__founder">{t.footer.founder}</p>
            <p className="footer__loc">{t.footer.location}</p>
          </div>
          <ul className="footer__contact">
            {t.footer.contact.map((c) => (
              <li key={c.label}>
                <span className="footer__clabel">{c.label}</span>
                {c.href ? (
                  <a
                    className="footer__cval footer__cval--link"
                    href={c.href}
                    {...(c.href.startsWith('http')
                      ? { target: '_blank', rel: 'noreferrer noopener' }
                      : {})}
                  >
                    {c.value}
                  </a>
                ) : (
                  <span className="footer__cval">{c.value}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}

function Page() {
  return (
    <div className="page">
      <a className="skip" href="#work">
        Aller au contenu
      </a>
      <Topbar />
      <main>
        <Hero />
        <Offers />
        <Work />
        <Why />
        <Cta />
      </main>
      <Footer />
    </div>
  )
}

export function App() {
  return (
    <I18nProvider>
      <Page />
    </I18nProvider>
  )
}
