import { useEffect, useRef } from 'react'
import { content } from '../content'
import StrategyChart from './StrategyChart'

const pad = (n) => String(n).padStart(2, '0')

const Arrow = () => (
  <svg className="arrow" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
)

// Adds `.in` to each `.reveal` child as it scrolls into view.
function useReveal() {
  const ref = useRef()
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }),
      { rootMargin: '0px 0px -8% 0px' },
    )
    ref.current.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return ref
}

const Tags = ({ items }) => (
  <ul className="tags">
    {items.map((t) => (
      <li key={t}>{t}</li>
    ))}
  </ul>
)

function Flagship({ f, index }) {
  return (
    <article className={`flag reveal${f.below.length ? '' : ' flag-slim'}`} id={f.id}>
      <header className="flag-head">
        <span className="flag-num">{pad(index + 1)}</span>
        <span className="flag-kind">{f.kind}</span>
        <span className="flag-status">
          <span className="dot" />
          {f.status}
        </span>
      </header>

      <div className="flag-body">
        <div className="flag-main">
          <h3>{f.title}</h3>
          <p className="flag-summary">{f.summary}</p>
          <Tags items={f.tags} />
          {f.link && (
            <a className="text-link" href={f.link} target="_blank" rel="noreferrer">
              Source on GitHub <Arrow />
            </a>
          )}
          {f.chart && <StrategyChart />}
        </div>

        {f.below.length > 0 && (
          <div className="berg">
            <p className="berg-surface">
              <span className="berg-label">What you see</span>
              {f.surface}
            </p>
            <div className="waterline" aria-hidden="true" />
            <p className="berg-label">What is underneath</p>
            <ol className="berg-list">
              {f.below.map(([title, text]) => (
                <li key={title}>
                  <h4>{title}</h4>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </article>
  )
}

export function Builds() {
  const ref = useReveal()
  return (
    <section id="builds" className="page" ref={ref}>
      <p className="eyebrow reveal">Current projects</p>
      <h2 className="reveal">What I'm working on</h2>
      <p className="section-lede reveal">
        For each project: what it does, and the work underneath that makes it run.
      </p>
      {content.flagships.map((f, i) => (
        <Flagship key={f.id} f={f} index={i} />
      ))}
    </section>
  )
}

export function Method() {
  const ref = useReveal()
  return (
    <section id="method" className="page" ref={ref}>
      <p className="eyebrow reveal">Approach</p>
      <h2 className="reveal">How I work</h2>
      <ol className="principles">
        {content.principles.map((p, i) => (
          <li key={p.title} className="reveal" style={{ '--d': `${i * 90}ms` }}>
            <span className="principle-num">{pad(i + 1)}</span>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </li>
        ))}
      </ol>

      <p className="eyebrow muted reveal sub-eyebrow">Things I built by hand to learn how they work</p>
      <ul className="rows">
        {content.fundamentals.map((f, i) => {
          const inner = (
            <>
              <span className="row-title">{f.title}</span>
              <span className="row-note">{f.note}</span>
              {f.link ? <Arrow /> : <span />}
            </>
          )
          return (
            <li key={f.title} className="reveal" style={{ '--d': `${i * 70}ms` }}>
              {f.link ? (
                <a href={f.link} target="_blank" rel="noreferrer">
                  {inner}
                </a>
              ) : (
                <div>{inner}</div>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export function Work() {
  const ref = useReveal()
  return (
    <section id="work" className="page" ref={ref}>
      <p className="eyebrow reveal">Other projects</p>
      <h2 className="reveal">More things I have built</h2>
      <div className="grid">
        {content.projects.map((p, i) => (
          <a
            key={p.title}
            className="card reveal"
            style={{ '--d': `${(i % 3) * 90}ms` }}
            href={p.link}
            target="_blank"
            rel="noreferrer"
          >
            <div className="card-top">
              <span className="card-kind">{p.kind}</span>
              <Arrow />
            </div>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            {p.badge && <p className="badge">{p.badge}</p>}
            <Tags items={p.tags} />
          </a>
        ))}
      </div>
    </section>
  )
}

export function Stack() {
  const ref = useReveal()
  return (
    <section className="page page-tight" ref={ref}>
      <p className="eyebrow reveal">Tools I use</p>
      <ul className="tags tags-large reveal">
        {content.stack.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </section>
  )
}

export function Awards() {
  const ref = useReveal()
  return (
    <section id="awards" className="page page-tight" ref={ref}>
      <p className="eyebrow reveal">Hackathons</p>
      <ul className="awards">
        {content.awards.map((a, i) => (
          <li key={a.title + a.where} className="reveal" style={{ '--d': `${i * 90}ms` }}>
            <span className="award-place">{a.place}</span>
            <span className="award-title">{a.title}</span>
            <span className="award-where">{a.where}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Contact() {
  const { email, links } = content.contact
  const ref = useReveal()
  return (
    <section id="contact" className="page contact" ref={ref}>
      <p className="eyebrow reveal">Contact</p>
      <h2 className="reveal">Get in touch</h2>
      {email ? (
        <a className="email" href={`mailto:${email}`}>
          {email}
        </a>
      ) : (
        <a className="email" href={links[0].href} target="_blank" rel="noreferrer">
          @{content.handle}
        </a>
      )}
      <ul className="links">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} target="_blank" rel="noreferrer">
              {l.label} <Arrow />
            </a>
          </li>
        ))}
      </ul>
      <footer>
        <span>
          © {new Date().getFullYear()} {content.name}
        </span>
        <span>{content.handle}</span>
      </footer>
    </section>
  )
}
