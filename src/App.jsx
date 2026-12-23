import { useState } from 'react'
import Controls from './Controls.jsx'
import Engine from './Engine.jsx'
import { email, profiles, figures, jill, drawings, builds, web, sites, services } from './content.js'

const img = name => `${import.meta.env.BASE_URL}img/${name}`
const filters = ['All', 'Built', 'In progress', 'Planning']

function Plate({ src, w, h, alt, children, className = '' }) {
  return (
    <figure className={`plate ${className}`}>
      <div className="frame"><img src={img(src)} width={w} height={h} alt={alt} loading="lazy" /></div>
      <figcaption>{children}</figcaption>
    </figure>
  )
}

function Builds() {
  const [show, setShow] = useState('All')
  return (
    <>
      <div className="filters" role="group" aria-label="Filter builds by status">
        {filters.map(f => <button key={f} id={`filter-${f.replace(' ', '-').toLowerCase()}`} aria-pressed={show === f} onClick={() => setShow(f)}>{f}</button>)}
      </div>
      <ul className="ledger">
        {builds.filter(b => show === 'All' || b[1] === show).map(([name, status, text]) => (
          <li key={name}><h3>{name}</h3><p>{text}</p><span className="status" data-s={status}>{status}</span></li>
        ))}
      </ul>
    </>
  )
}

function CopyEmail() {
  const [label, setLabel] = useState('Copy address')
  const copy = async () => {
    try { await navigator.clipboard.writeText(email); setLabel('Copied') }
    catch { setLabel('Copy failed, select it above') }
    setTimeout(() => setLabel('Copy address'), 2500)
  }
  return <button id="copy-email" className="btn line" onClick={copy} aria-live="polite">{label}</button>
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header>
        <a className="name" href="#top"><span className="vent"><i /><i /><i /><i /><img src={`${import.meta.env.BASE_URL}gear.svg`} alt="" width="30" height="30" /></span>Jason Loveday</a>
        <nav aria-label="Main"><a href="#jill">Jill</a><a href="#builds">Builds</a><a href="#web">Web</a><a href="#shop">Shop</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
        <Controls />
      </header>

      <main id="main">
        <section className="band hero" id="top">
          <div>
            <h1>Aircraft mechanic turned robot builder</h1>
            <p className="lead">I’m Jason Loveday. I kept Army aircraft flying for 24 years. Now I run Bohica Robotics in Asheville, North Carolina, designing machines, printing the parts and writing the code that moves them.</p>
            <div className="row"><a className="btn" href="#builds">See the builds</a><a className="btn line" href="#contact">Start a project</a></div>
          </div>
          <Engine />
        </section>

        <section className="band brass figures" aria-label="Key figures">
          <dl>{figures.map(([n, t]) => <div key={n}><dt>{n}</dt><dd>{t}</dd></div>)}</dl>
        </section>

        <section className="band leather" id="jill">
          <div className="split">
            <div>
              <h2>Jill, a humanoid with her brain in my shop</h2>
              <p className="lead">Jill is a life-size robot based on the open-source InMoov design. She listens, talks, recognizes faces and remembers people.</p>
              <p>A Raspberry Pi 5 runs her senses and servos. My first local AI server, a desktop with two older graphics cards, runs her language model. A larger second server is in progress. Her thinking happens on hardware I own, not in somebody else’s cloud.</p>
              <ul className="checks">{jill.map(([s, t]) => <li key={t}><span className="status" data-s={s}>{s}</span>{t}</li>)}</ul>
            </div>
            <Plate src="servo-board.webp" w="1000" h="1008" alt="Render of a green circuit board with eight servo channels">Shoulder power board I’m designing for her arms: eight servo channels, each with its own indicator light. Design render.</Plate>
          </div>
        </section>

        <section className="band paper" id="drawings">
          <h2>On the drawing board</h2>
          <p className="lead">Designs prove themselves on screen before they cost me material.</p>
          <div className="plates">
            {drawings.map(d => <Plate key={d.img} src={d.img} w={d.w} h={d.h} alt={`Render: ${d.title}`} className={d.wide ? 'wide' : ''}><h3>{d.title}</h3>{d.text}</Plate>)}
          </div>
        </section>

        <section className="band paper" id="builds">
          <h2>In the workshop</h2>
          <p className="lead">What’s running, what’s in pieces and what’s next.</p>
          <Builds />
        </section>

        <section className="band" id="web">
          <div className="split top">
            <div>
              <h2>Web development, learned in order</h2>
              <p className="lead">Machines need control panels, and shops need websites. I’m learning to build both.</p>
              <p>I’m working up from the page itself to the database behind it, and finishing each layer before I start the next.</p>
            </div>
            <ol className="stack">{web.map(([name, status, text]) => <li key={name}><h3>{name}</h3><span className="status" data-s={status}>{status}</span><p>{text}</p></li>)}</ol>
          </div>
          <div className="plates">
            {sites.map(s => (
              <Plate key={s.title} src={s.img} w={s.w} h={s.h} alt={`Screenshot of ${s.title}`}>
                <h3>{s.title}</h3>{s.text}
                <span className="row">
                  <a className="btn" href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${s.title}`}>Open it</a>
                  <a className="btn line" href={s.code} target="_blank" rel="noopener noreferrer" aria-label={`Code for ${s.title} on GitHub`}>See the code</a>
                </span>
              </Plate>
            ))}
          </div>
        </section>

        <section className="band brass" id="shop">
          <div className="split top">
            <div>
              <h2>Bohica Robotics</h2>
              <p className="lead">My one-man, veteran-owned shop. The person who quotes your part is the person who designs it, prints it and answers for it.</p>
              <a className="btn shop" href={email ? `mailto:${email}?subject=Quote%20request` : '#contact'}>Ask for a quote</a>
            </div>
            <dl className="services">{services.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
          </div>
        </section>

        <section className="band" id="research">
          <div className="split top">
            <div>
              <h2>Trading research, tested until it breaks</h2>
              <p>I treat a trading idea like an aircraft part: assume it’s bad until inspection says otherwise. I build scanners, market-regime filters and AI agents, then backtest them with costs included.</p>
              <p>The agents trade on paper only. Real money takes a human decision.</p>
              <p className="small">Personal research, not investment advice.</p>
            </div>
            <div className="verdict">
              <p><strong>Failed</strong>Breakouts, momentum, catalyst and earnings-drift signals. None held up.</p>
              <p><strong>Survived</strong>One defined-risk options strategy, now being checked in a paper account.</p>
            </div>
          </div>
        </section>

        <section className="band leather" id="about">
          <div className="split portrait">
            <div className="frame"><img src={img('jason-portrait.webp')} width="864" height="1152" alt="Jason Loveday in a steampunk workshop, wearing a leather top hat, brass goggles and a leather vest, with an airship outside the window" loading="lazy" /></div>
            <div>
              <h2>The man behind the bench</h2>
              <p>I grew up in Bellingham, Washington, and spent 24 years as an Army aircraft mechanic. That work teaches you to follow the book, check it twice and sign your name only to what you’d fly on.</p>
              <p>These days I homeschool my two sons, and a fair amount of school happens around an engine or a robot. I’m a Christian. Faith and family decide which projects are worth the time.</p>
              <p>Off the bench I’m on the ham radio bands, pointing a camera at the night sky or learning to fish from a kayak. Science fiction explains more of my project list than I’d like to admit.</p>
            </div>
          </div>
        </section>

        <section className="band" id="contact">
          <div className="split">
            <div>
              <h2>Got something that needs building?</h2>
              <p className="lead">Send a sketch, a photo or a half-formed idea.</p>
              {email
                ? <><a className="mail" href={`mailto:${email}`}>{email}</a><CopyEmail /></>
                : <p>Shop email coming soon.</p>}
            </div>
            <div className="frame"><img src={img('workshop-chimp.webp')} width="864" height="1152" alt="A chimpanzee in brass goggles and a leather apron hammering together a small clockwork robot at a steampunk workbench" loading="lazy" /></div>
          </div>
        </section>
      </main>
      <footer><span>Jason Loveday, Bohica Robotics</span><span>Asheville, North Carolina</span>{profiles.filter(([, url]) => url).map(([name, url]) => <a key={name} href={url} target="_blank" rel="noopener noreferrer">{name}</a>)}<a href="#top">Back to top</a></footer>
    </>
  )
}
