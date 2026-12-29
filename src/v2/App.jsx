/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from 'react'
import { ProjectsWorked, AboutMeInfo, certs, CV, extra, stack, layers } from './data'

const S = ({ id, title, children }) => <section id={id}><h2>{title}</h2>{children}</section>

function Terminal({ t, info }) {
  const cmds = {
    help: 'whoami, stack, projects, experience, contact, clear',
    whoami: 'Watter De Aza De Leon, Full-Stack Software Engineer',
    stack: Object.entries(stack).map(([k, v]) => `${k}: ${v.join(', ')}`).join('\n'),
    projects: ProjectsWorked.EN.map(p => p.Title).join('\n'),
    experience: info.works.map(w => `${w.fromTo}  ${w.companyName}`).join('\n'),
    contact: info.contactInfo.info.email,
  }
  const [log, setLog] = useState([['whoami', cmds.whoami]])
  const [v, setV] = useState('')
  const box = useRef()
  useEffect(() => { box.current.scrollTop = box.current.scrollHeight }, [log])
  const run = c => {
    const k = c.trim().toLowerCase()
    if (!k) return
    setLog(k === 'clear' ? [] : l => [...l, [k, cmds[k] || t('Unknown command. Type help.', 'Comando desconocido. Escribe help.')]])
    setV('')
  }
  return <div className="term">
    <div className="out" ref={box} aria-live="polite">{log.map(([c, o], i) => <pre key={i}><b>$ {c}</b>{'\n' + o}</pre>)}</div>
    <div className="chips">{['help', 'stack', 'projects', 'experience'].map(c => <button key={c} onClick={() => run(c)}>{c}</button>)}</div>
    <form onSubmit={e => { e.preventDefault(); run(v) }}><span>$</span><input aria-label="Terminal" value={v} onChange={e => setV(e.target.value)} placeholder="help" /></form>
  </div>
}

const builds = [
  ['Business systems', 'Sistemas empresariales', 'Billing, payroll, loans and vehicle repair apps.', 'Facturación, nómina, préstamos y reparaciones de vehículos.', 'UI → API → SQL'],
  ['APIs and integrations', 'APIs e integraciones', 'REST and SOAP services, plus third-party data such as CoinGecko.', 'Servicios REST y SOAP, y datos externos como CoinGecko.', 'App ⇄ API ⇄ Service'],
  ['Web interfaces', 'Interfaces web', 'Responsive single-page apps in Angular, React and Vue.', 'Aplicaciones SPA responsive en Angular, React y Vue.', 'State → Components → View'],
  ['Telecom provisioning', 'Aprovisionamiento telecom', 'Management and configuration features for service activation.', 'Funciones de gestión y configuración para activaciones.', 'Request → Configure → Activate'],
]

function GitHub({ t }) {
  const [s, set] = useState({ load: true, repos: [] })
  useEffect(() => {
    fetch('https://api.github.com/users/watter08/repos?sort=updated&per_page=30')
      .then(r => { if (!r.ok) throw Error(); return r.json() })
      .then(r => set({ repos: r.filter(x => !x.fork).slice(0, 6) }))
      .catch(() => set({ error: true, repos: [] }))
  }, [])
  return <>
    {s.load && <p>{t('Loading repositories…', 'Cargando repositorios…')}</p>}
    {s.error && <p>{t('GitHub is unavailable right now.', 'GitHub no está disponible ahora.')}</p>}
    <div className="grid">{s.repos.map(r => <a className="repo" key={r.id} href={r.html_url} target="_blank" rel="noreferrer"><strong>{r.name}</strong><span>{r.description}</span><small>{r.language}</small></a>)}</div>
    <a className="btn" href="https://github.com/watter08" target="_blank" rel="noreferrer">{t('View GitHub profile', 'Ver perfil de GitHub')}</a>
  </>
}

export default function App() {
  const [lang, setLang] = useState('EN')
  const [open, setOpen] = useState(null)
  const [layer, setLayer] = useState(0)
  const [menu, setMenu] = useState(false)
  const [light, setLight] = useState(false)
  useEffect(() => { document.documentElement.dataset.theme = light ? 'light' : 'dark' }, [light])
  const dlg = useRef()
  const t = (en, es) => lang === 'EN' ? en : es
  const info = AboutMeInfo[lang], c = info.contactInfo.info, projects = ProjectsWorked[lang]
  useEffect(() => { document.documentElement.lang = lang.toLowerCase() }, [lang])
  useEffect(() => { open === null ? dlg.current.close() : dlg.current.showModal() }, [open])
  const send = e => {
    e.preventDefault()
    const f = new FormData(e.target)
    location.href = `mailto:${c.email}?subject=${encodeURIComponent('Portfolio: ' + f.get('name'))}&body=${encodeURIComponent(f.get('msg'))}`
  }
  const nav = [['work', t('Work', 'Proyectos')], ['stack', 'Stack'], ['engineering', t('Engineering', 'Ingeniería')], ['journey', t('Journey', 'Trayectoria')], ['contact', t('Contact', 'Contacto')]]
  return <>
    <header>
      <a href="#top" className="logo">Watter De Aza</a>
      <button className="burger" aria-expanded={menu} onClick={() => setMenu(!menu)}>Menu</button>
      <nav className={menu ? 'open' : ''}>{nav.map(([i, l]) => <a key={i} href={'#' + i} onClick={() => setMenu(false)}>{l}</a>)}</nav>
      <button onClick={() => setLight(!light)} aria-pressed={light}>{t('Light', 'Claro')}</button>
      <button onClick={() => setLang(t('ES', 'EN'))} aria-label={t('Cambiar a español', 'Switch to English')}>{t('ES', 'EN')}</button>
    </header>
    <main id="top">
      <div className="hero">
        <div>
          <h1>Watter De Aza De Leon</h1>
          <p className="lead">{t('Senior Full-Stack Software Engineer with over 5 years of experience. I build business applications from the interface to the database, with .NET, Node.js, Angular, React and Vue.', 'Ingeniero de Software Senior Full-Stack con más de 5 años de experiencia. Construyo aplicaciones empresariales desde la interfaz hasta la base de datos, con .NET, Node.js, Angular, React y Vue.')}</p>
          <p>{t('Experience in telecom, finance, healthcare and logistics.', 'Experiencia en telecomunicaciones, finanzas, salud y logística.')}</p>
          <a className="btn primary" href="#work">{t('Explore projects', 'Ver proyectos')}</a>
          <a className="btn" href="#contact">{t('Contact me', 'Contactarme')}</a>
          <a className="btn" href={CV} target="_blank" rel="noreferrer">{t('Résumé', 'Currículum')}</a>
        </div>
        <Terminal t={t} info={info} />
      </div>
      <S id="work" title={t('Selected work', 'Proyectos')}>
        <div className="grid">{projects.map((p, i) => <button className="card" key={p.Title} onClick={() => setOpen(i)}>
          <img src={p.Image} alt={p.Title} loading="lazy" /><strong>{p.Title}</strong>
          <span className="tags">{extra[i].tags.map(x => <i key={x}>{x}</i>)}</span><small>{t('Read details', 'Ver detalles')}</small>
        </button>)}</div>
      </S>
      <S id="build" title={t('What I can build', 'Qué puedo desarrollar')}>
        {builds.map(b => <div className="build" key={b[0]}><h3>{t(b[0], b[1])}</h3><p>{t(b[2], b[3])}</p><code>{b[4]}</code></div>)}
      </S>
      <S id="stack" title={t('Tools I work with', 'Tecnologías')}>
        {Object.entries(stack).map(([k, v]) => <div className="row" key={k}><h3>{k}</h3><p className="tags">{v.map(x => <i key={x}>{x}</i>)}</p></div>)}
      </S>
      <S id="engineering" title={t('How I put software together', 'Cómo construyo software')}>
        <div className="flow">{layers.map((l, i) => <button key={l[0]} aria-pressed={layer === i} onClick={() => setLayer(i)}><strong>{l[0]}</strong><small>{l[1]}</small></button>)}</div>
        <ul>{layers[layer][lang === 'EN' ? 2 : 3].map(x => <li key={x}>{x}</li>)}</ul>
      </S>
      <S id="journey" title={t('Journey', 'Trayectoria')}>
        {[...info.works].reverse().map(w => <details key={w.companyName}><summary><strong>{w.companyName}</strong><span>{w.positions.join(', ')}</span><time>{w.fromTo}</time></summary><ul>{w.goals.map(g => <li key={g}>{g}</li>)}</ul></details>)}
        <details><summary><strong>{t('Education and languages', 'Formación e idiomas')}</strong></summary>
          <ul><li>{t('Application Design and Development, Infotep, 2018', 'Diseño y Desarrollo de Aplicaciones, Infotep, 2018')}</li>
          <li>{t('Database Design, IT Technician, Networking and Cabling, Infotep, 2018', 'Diseño de Base de Datos, Técnico en Informática, Redes y Cableado, Infotep, 2018')}</li>
          <li>{t('Spanish: native. English: technical reading.', 'Español: nativo. Inglés: lectura técnica.')}</li></ul></details>
        <details><summary><strong>{t('Certificates', 'Certificados')}</strong></summary><p className="tags">{certs[lang].filter(x => !/Resume|Profile/.test(x.Link)).map(x => <a key={x.Link} href={x.Link} target="_blank" rel="noreferrer">{x.Title}</a>)}</p></details>
      </S>
      <S id="github" title="GitHub"><GitHub t={t} /></S>
      <S id="contact" title={t("Have a project in mind? Let's build something great.", '¿Tienes un proyecto? Construyamos algo grande.')}>
        <form className="contact" onSubmit={send}>
          <input name="name" required placeholder={t('Your name', 'Tu nombre')} aria-label={t('Your name', 'Tu nombre')} />
          <textarea name="msg" required rows="4" placeholder={t('Your message', 'Tu mensaje')} aria-label={t('Your message', 'Tu mensaje')} />
          <button className="btn primary">{t('Open in your email app', 'Abrir en tu correo')}</button>
        </form>
        <p className="links"><a href={'mailto:' + c.email}>{c.email}</a><a href={c.linkdn}>LinkedIn</a><a href={c.github}>GitHub</a><a href={CV} download>{t('Download CV', 'Descargar CV')}</a></p>
      </S>
    </main>
    <dialog ref={dlg} onClose={() => setOpen(null)}>{open !== null && <>
      <img src={projects[open].Image} alt="" /><h3>{projects[open].Title}</h3><p>{projects[open].Details}</p>
      {extra[open].role && <p>{extra[open].role}</p>}
      {projects[open].SubTitle !== extra[open].repo && <a className="btn primary" href={projects[open].SubTitle} target="_blank" rel="noreferrer">{t('Open live site', 'Abrir sitio')}</a>}
      {extra[open].repo && <a className="btn" href={extra[open].repo} target="_blank" rel="noreferrer">{t('View code', 'Ver código')}</a>}
      <button className="btn" onClick={() => setOpen(null)}>{t('Close', 'Cerrar')}</button>
    </>}</dialog>
  </>
}
