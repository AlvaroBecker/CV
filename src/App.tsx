import { useEffect, useState, type ReactNode } from 'react'
import {
  ArrowUp, ArrowUpRight, ChevronDown, Github, Globe, Linkedin, Mail,
  MapPin, Moon, Phone, Printer, Sun,
} from 'lucide-react'
import { contact, copy, credentials, jobs, projects, ratings, technologies, type Language } from './resume'
import terrain from './terrain.webp'

function Disclosure({ id, label, closeLabel, context, children }: {
  id: string
  label: string
  closeLabel?: string
  context?: string
  children: ReactNode
}) {
  const [open, setOpen] = useState(false)
  const action = open && closeLabel ? closeLabel : label
  return (
    <div className="disclosure">
      <button type="button" aria-controls={id} aria-expanded={open} onClick={() => setOpen(!open)}
        aria-label={context ? `${action} · ${context}` : undefined}>
        {action} <ChevronDown size={17} aria-hidden="true" />
      </button>
      {/* Keep the content in the document so print never depends on the screen state. */}
      <div className="extra" id={id} hidden={!open}>{children}</div>
    </div>
  )
}

function Heading({ children, number }: { children: ReactNode; number: string }) {
  return <h2><span aria-hidden="true">{number}</span>{children}</h2>
}

function ProfileLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="profile-link" href={href} target="_blank" rel="noopener noreferrer">
      {children} <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  )
}

function Profile({ lang }: { lang: Language }) {
  return (
    <div className="profile">
      <div className="wrap introduction">
        <div className="identity">
          <div className="location">
            <span><MapPin size={17} aria-hidden="true" /> Santiago, Chile</span>
            <a href={'tel:' + contact.phone.replace(/\s/g, '')}><Phone size={15} aria-hidden="true" /> {contact.phone}</a>
          </div>
          <h1>Álvaro Becker Ruiz</h1>
          <p className="role" lang="en">System Engineer</p>
          <p className="bio">{copy[lang].intro}</p>
          <address>
            <a className="mail" href={'mailto:' + contact.email}><Mail size={18} aria-hidden="true" />{contact.email}</a>
            <ProfileLink href={contact.linkedin}><Linkedin size={19} aria-hidden="true" />LinkedIn</ProfileLink>
            <ProfileLink href={contact.github}><Github size={20} aria-hidden="true" />GitHub</ProfileLink>
          </address>
        </div>
        <div className="map" aria-hidden="true">
          <img src={terrain} width="640" height="465" alt="" />
        </div>
      </div>
    </div>
  )
}

function Experience({ lang }: { lang: Language }) {
  const t = copy[lang]
  return (
    <section id="experiencia" tabIndex={-1}>
      <Heading number="01">{t.experience}</Heading>
      <div className="timeline">
        {jobs[lang].map(job => (
          <article key={job.id}>
            <header>
              <p className="period">{job.period}</p>
              <div>
                <h3 lang="en">{job.position}</h3>
                <p className="employer">{job.employer}</p>
              </div>
            </header>
            <div className="contributions">
              {job.highlights.map(({ client, text }) => (
                <p key={client || job.id}>
                  {client && <><strong>{client}</strong> <span className="separator">·</span>{' '}</>}
                  {text}
                </p>
              ))}
              <Disclosure id={job.id} label={t.more} closeLabel={t.less} context={job.position}>
                <ul>{job.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
              </Disclosure>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Skills({ lang }: { lang: Language }) {
  const t = copy[lang]
  return (
    <section id="tecnologias" tabIndex={-1}>
      <Heading number="02">{t.tech}</Heading>
      <dl className="skills">
        {technologies.map(group => (
          <div key={group.en}>
            <dt>{group[lang]}</dt>
            <dd>{group.tools}</dd>
          </div>
        ))}
      </dl>
      <Disclosure id="niveles" label={t.ratings}>
        <dl className="scores">
          {ratings.map(skill => (
            <div key={skill.en}><dt>{skill[lang]}</dt><dd>{skill.score}%</dd></div>
          ))}
        </dl>
      </Disclosure>
    </section>
  )
}

function Education({ lang }: { lang: Language }) {
  const t = copy[lang]
  return (
    <>
      <section id="formacion" tabIndex={-1}>
        <Heading number="03">{t.education}</Heading>
        <div className="degree">
          <p className="period">Mar 2019 – Nov 2022</p>
          <div>
            <h3>{t.degree}</h3>
            <p className="employer">{t.institute}</p>
            <p>{t.major} · Santiago, Chile</p>
          </div>
        </div>
        <h3 className="subheading">{t.academic}</h3>
        {projects.map(project => (
          <div key={project.title} className="project">
            <p className="period">{project[lang].period}</p>
            <div>
              <h4>{project.title} <span>· {project.institution}</span></h4>
              <p>{project[lang].text}</p>
            </div>
          </div>
        ))}
      </section>
      <section id="cursos" tabIndex={-1}>
        <Heading number="04">{t.courses}</Heading>
        <ul className="credentials">
          {credentials.map(item => (
            <li key={item.en}>
              <span className="year">{item.year}</span>
              <span>{item[lang]}</span>
              {item.issuer && <span className="issuer">{item.issuer === 'Udemy' && t.course + ' · '}{item.issuer}</span>}
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

export default function App() {
  const [lang, setLang] = useState<Language>('es')
  const [dark, setDark] = useState(true)
  const t = copy[lang]
  useEffect(() => {
    document.documentElement.lang = lang
    document.title = `Álvaro Becker Ruiz | System Engineer · ${lang === 'es' ? 'Currículum' : 'Resume'}`
  }, [lang])

  return (
    <div id="inicio" className={dark ? 'cv' : 'cv light'}>
      <a className="skip" href="#perfil">{t.skip}</a>
      <header className="masthead">
        <div className="wrap bar">
          <a className="brand" href="#inicio" aria-label="AB · Álvaro Becker Ruiz">
            <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
              <path d="M2 11 18 3l16 8-16 8z" fill="currentColor"/>
              <path d="m2 18 16 8 16-8M2 25l16 8 16-8" stroke="currentColor" strokeWidth="2.8" strokeLinejoin="round"/>
            </svg>
            AB
          </a>
          <nav aria-label={t.nav}>
            <a href="#experiencia">{t.experience}</a>
            <a href="#tecnologias">{t.tech}</a>
            <a href="#formacion">{t.education}</a>
          </nav>
          <div className="actions">
            <button type="button" className="language" onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
              aria-label={(lang === 'es' ? 'EN · ' : 'ES · ') + t.language} title={t.language}>
              <Globe size={17} aria-hidden="true" />{lang === 'es' ? 'EN' : 'ES'}
            </button>
            <button type="button" className="theme" onClick={() => setDark(!dark)}
              aria-label={dark ? t.light : t.dark} title={dark ? t.light : t.dark}>
              {dark ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
            </button>
            <button type="button" className="print" onClick={() => window.print()}>
              <Printer size={17} aria-hidden="true" />{t.print}
            </button>
          </div>
        </div>
      </header>
      <main id="perfil" tabIndex={-1}>
        <Profile lang={lang} />
        <div className="wrap">
          <Experience lang={lang} />
          <Skills lang={lang} />
          <Education lang={lang} />
        </div>
      </main>
      <footer className="wrap">
        <a href={'mailto:' + contact.email}><Mail size={17} aria-hidden="true" /> {contact.email}</a>
        <a href="#inicio">{t.back} <ArrowUp size={16} aria-hidden="true" /></a>
      </footer>
    </div>
  )
}
