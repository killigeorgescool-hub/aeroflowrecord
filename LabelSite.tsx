import cover from './more-than-addicted.webp'
import portrait from './zane-karter.webp'
import studio from './studio.webp'
import vinyl from './vinyle.webp'
const images: Record<string,string> = {'/img/more-than-addicted.webp': cover, '/img/zane-karter.webp': portrait, '/img/studio.webp': studio, '/img/vinyle.webp': vinyl}
import { useEffect, useRef, useState } from 'react'
import { artists, news, releases, site } from './site'
import { ContactForm } from './ContactForm'
import { BrandMark, Icon } from './Icon'

const navigation = [
  { href: '#sorties', label: 'Sorties' },
  { href: '#artistes', label: 'Artistes' },
  { href: '#label', label: 'Le label' },
  { href: '#actualites', label: 'Actualités' },
] as const

const featuredImageSizes =
  '(max-width: 520px) calc(100vw - 48px), (max-width: 1023px) 44vw, 440px'
const gridImageSizes =
  '(max-width: 520px) calc(100vw - 48px), (max-width: 760px) 44vw, 33vw'

type Selection =
  | { kind: 'release'; entry: (typeof releases)[number] }
  | { kind: 'artist'; entry: (typeof artists)[number] }

function SiteImage({
  path,
  widths,
  sizes,
  alt = '',
  priority = false,
}: {
  path: string
  widths: number[]
  sizes: string
  alt?: string
  priority?: boolean
}) {
  const imageUrl = images[path]
  return (
    <img
      src={imageUrl}
      sizes={sizes}
      width={widths[widths.length - 1]}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding={priority ? undefined : 'async'}
    />
  )
}

function Brand() {
  return (
    <a className="brand" href="#accueil" aria-label={`${site.name}, accueil`}>
      <BrandMark />
      <span>{site.name}</span>
    </a>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !menuOpen) return
        setMenuOpen(false)
        event.currentTarget.querySelector('button')?.focus()
      }}
    >
      <div className="container header-inner">
        <Brand />
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? 'Fermer' : 'Menu'}
          <span aria-hidden="true" className="menu-symbol" />
        </button>
        <nav
          id="main-navigation"
          aria-label="Navigation principale"
          className={menuOpen ? 'main-nav is-open' : 'main-nav'}
        >
          {navigation.map(({ href, label }) => (
            <a href={href} key={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <a
            href="#contact"
            className="nav-contact"
            onClick={() => setMenuOpen(false)}
          >
            Contact <Icon name="up-right" />
          </a>
        </nav>
      </div>
    </header>
  )
}

function FeatureDialog({
  selection,
  onClose,
}: {
  selection: Selection | null
  onClose: () => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const element = dialog.current
    if (selection && element && !element.open) element.showModal()
  }, [selection])

  const entry = selection?.entry
  const release = selection?.kind === 'release' ? selection.entry : null
  const metadata = [release?.artist, entry?.category]
    .filter(Boolean)
    .join(' · ')

  return (
    <dialog
      ref={dialog}
      aria-labelledby="feature-title"
      className="detail-dialog"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close()
      }}
    >
      {entry && (
        <article className="detail-panel">
          <button
            type="button"
            className="detail-close"
            aria-label="Fermer la fiche"
            onClick={() => dialog.current?.close()}
          >
            <Icon name="close" />
          </button>
          <div
            className={release ? 'detail-image detail-cover' : 'detail-image'}
          >
            <SiteImage
              path={entry.image}
              widths={[300, 490, 880]}
              sizes="(max-width: 520px) calc(100vw - 30px), 370px"
            />
          </div>
          <div className="detail-copy">
            <p className="eyebrow">
              {release?.format ?? 'Artiste'}
              {entry.example && ' · Exemple'}
            </p>
            <h2 id="feature-title">{entry.title}</h2>
            {metadata && <p className="detail-meta">{metadata}</p>}
            {entry.description && <p>{entry.description}</p>}
            {entry.links?.map(({ label, url }) => (
              <a
                className="text-link"
                key={url}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {label} <Icon name="up-right" />
              </a>
            ))}
          </div>
        </article>
      )}
    </dialog>
  )
}

export function LabelSite() {
  const [selected, setSelected] = useState<Selection | null>(null)

  return (
    <div id="accueil">
      <a className="skip-link" href="#contenu">
        Aller au contenu
      </a>
      <Header />
      <main id="contenu" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-photo">
            <SiteImage
              path="/img/vinyle.webp"
              widths={[640, 1000, 1344]}
              sizes="100vw"
              priority
            />
          </div>
          <div className="container hero-inner">
            <p className="eyebrow hero-kicker">
              <span aria-hidden="true" />
              Label musical indépendant
            </p>
            <h1 id="hero-title">
              Là où le son
              <br />
              prend son envol.
            </h1>
            <p className="hero-description">
              Aeroflowrecord accompagne les artistes qui forgent leur propre
              son.
            </p>
            <a href="#sorties" className="button button-light">
              Explorer les sorties <Icon name="up-right" />
            </a>
          </div>
          <a
            className="hero-next"
            href="#sorties"
            aria-label="Défiler vers les sorties"
          >
            <Icon name="down" />
          </a>
        </section>

        <section
          id="sorties"
          className="section container"
          aria-labelledby="release-title"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">Catalogue</p>
              <h2 id="release-title">Dernières sorties</h2>
            </div>
            {releases.some((entry) => entry.example) && (
              <p className="section-note">Sélection de démonstration</p>
            )}
          </div>
          <div className="releases-grid">
            {releases.map((entry) => (
              <article key={entry.id} className="release">
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => setSelected({ kind: 'release', entry })}
                >
                  <span className="release-art">
                    <SiteImage
                      path={entry.image}
                      widths={[250, 440, 640, 880]}
                      sizes={
                        releases.length === 1
                          ? featuredImageSizes
                          : gridImageSizes
                      }
                    />
                  </span>
                  <span className="release-info">
                    <span>
                      <span className="eyebrow release-type">
                        {entry.format}
                        {entry.category && ` / ${entry.category}`}
                      </span>
                      <span className="release-name">{entry.title}</span>
                      <span className="release-artist">{entry.artist}</span>
                    </span>
                    <span className="circle-icon">
                      <Icon name="up-right" />
                    </span>
                  </span>
                </button>
              </article>
            ))}
          </div>
        </section>

        <section
          id="artistes"
          className="section artist-section"
          aria-labelledby="artist-title"
        >
          <div className="container">
            <div className="section-heading">
              <h2 id="artist-title">Artistes</h2>
              {artists.some((entry) => entry.example) && (
                <p className="section-note">Profils de démonstration</p>
              )}
            </div>
            <div className="artists-grid">
              {artists.map((entry) => (
                <article className="artist" key={entry.id}>
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => setSelected({ kind: 'artist', entry })}
                  >
                    <span className="artist-photo">
                      <SiteImage
                        path={entry.image}
                        widths={[300, 440, 640, 880]}
                        sizes={
                          artists.length === 1
                            ? featuredImageSizes
                            : gridImageSizes
                        }
                      />
                    </span>
                    <span className="artist-text">
                      <span>
                        <span className="artist-name">{entry.title}</span>
                        {entry.category && (
                          <span className="eyebrow">{entry.category}</span>
                        )}
                      </span>
                      <span className="circle-icon">
                        <Icon name="up-right" />
                      </span>
                    </span>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="label"
          className="label-section"
          aria-labelledby="label-title"
        >
          <div className="label-photo">
            <SiteImage
              path="/img/studio.webp"
              widths={[640, 960, 1152]}
              sizes="(max-width: 760px) 100vw, 50vw"
              alt="Console analogique dans un studio d’enregistrement"
            />
          </div>
          <div className="label-copy">
            <p className="eyebrow">Le label</p>
            <h2 id="label-title">
              Indépendant
              <br />
              par conviction.
            </h2>
            <p>
              Aeroflowrecord est un label indépendant dédié aux artistes qui
              développent leur propre univers sonore. Chaque sortie commence par
              une écoute et une conversation.
            </p>
            <p>
              Nous défendons une approche à taille humaine, où les artistes
              gardent la main sur leur musique et où chaque projet trouve sa
              place dans le catalogue.
            </p>
            <a href="#contact" className="text-link">
              Parlons de votre projet <Icon name="up-right" />
            </a>
          </div>
        </section>

        <section
          id="actualites"
          className="section container news-section"
          aria-labelledby="news-title"
        >
          <div className="section-heading">
            <h2 id="news-title">Actualités</h2>
          </div>
          <div className="news-list">
            {news.map((item) => (
              <details className="news-entry" key={item.id}>
                <summary>
                  <span className="eyebrow">{item.category}</span>
                  <span className="news-name">{item.title}</span>
                  <span className="circle-icon">
                    <Icon name="plus" />
                  </span>
                </summary>
                <div className="news-description">
                  <p>{item.description}</p>
                  {item.link && (
                    <a href={item.link.href} className="text-link">
                      {item.link.label} <Icon name="up-right" />
                    </a>
                  )}
                </div>
              </details>
            ))}
          </div>
        </section>

        <section
          id="contact"
          className="contact-section section"
          aria-labelledby="contact-title"
        >
          <div className="container contact-grid">
            <div className="contact-copy">
              <p className="eyebrow">Démos &amp; contact</p>
              <h2 id="contact-title">
                À votre
                <br />
                écoute.
              </h2>
              <p>
                Un morceau à nous faire écouter, une demande de presse ou de
                booking&nbsp;? Écrivez-nous.
              </p>
              <p>
                Pour une démo, ajoutez un lien d’écoute accessible et présentez
                votre projet en quelques mots.
              </p>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-nav">
            <Brand />
            <nav aria-label="Navigation de pied de page">
              {navigation.map(({ href, label }) => (
                <a href={href} key={href}>
                  {label}
                </a>
              ))}
              <a href="#contact">Contact</a>
            </nav>
            <a className="top-link" href="#accueil" aria-label="Retour en haut">
              <Icon name="up" />
            </a>
          </div>
          <div className="footer-wordmark" aria-hidden="true">
            {site.name}
          </div>
          <div className="footer-meta">
            <span>© {site.name}</span>
            <span>Label musical indépendant</span>
          </div>
        </div>
      </footer>
      <FeatureDialog selection={selected} onClose={() => setSelected(null)} />
    </div>
  )
}




