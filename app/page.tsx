import Image from 'next/image';
import portrait from '../public/ahad-mohammadi-cutout.webp';
import { copy, liveProjects, profile } from '../lib/content';
import { preferences } from '../lib/preferences';
import { setPreference } from './preferences';
import { CallbackForm } from './callback-form';

function Arrow({ external = false }: { external?: boolean }) {
  return <svg className={external ? 'arrow-external' : 'arrow-forward'} aria-hidden="true" viewBox="0 0 24 24" fill="none" width="19" height="19"><path d={external ? 'M6 18 18 6M8 6h10v10' : 'M4 12h15m-6-6 6 6-6 6'} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

export default async function Portfolio() {
  const { locale } = await preferences();
  const t = copy[locale];
  return <>
    <a className="skip" href="#content">{t.skip}</a>
    <header className="site-header">
      <div className="frame header-inner">
        <a className="wordmark" href="#top" aria-label={t.name.join(' ')}>{locale === 'fa' ? 'احد' : 'AM'}<span>.</span></a>
        <nav aria-label={t.navigation}><a href="#work">{t.work}</a><a href="#about">{t.about}</a><a href="#contact">{t.contact}</a></nav>
        <div className="preferences">
          <form action={setPreference}><button className="language" name="language" value={locale === 'en' ? 'fa' : 'en'} lang={locale === 'en' ? 'fa' : 'en'}>{locale === 'en' ? 'فارسی' : 'English'}</button></form>
          <form action={setPreference} aria-label={t.theme}>
            <button className="theme theme-to-dark" name="theme" value="dark" aria-label={locale === 'fa' ? 'پوسته تیره' : 'Switch to dark theme'}><svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none"><path d="M20.5 15A8.6 8.6 0 0 1 9 3.5 8.8 8.8 0 1 0 20.5 15Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/></svg></button>
            <button className="theme theme-to-light" name="theme" value="light" aria-label={locale === 'fa' ? 'پوسته روشن' : 'Switch to light theme'}><svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg></button>
          </form>
        </div>
      </div>
    </header>
    <div id="top" className="top-anchor" />
    <main id="content">
      <section className="hero-field" aria-labelledby="hero-title"><div className="frame hero">
        <figure className="portrait">
          <Image src={portrait} alt={t.name.join(' ')} preload sizes="(max-width: 720px) 15rem, 21rem" />
          <figcaption>{t.location}</figcaption>
        </figure>
        <div className="hero-copy">
          <h1 id="hero-title">{t.name[0]} <span>{t.name[1]}</span></h1>
          <p className="role">{t.role}</p>
          <p className="intro">{t.intro}</p>
          <a className="button primary" href="#contact">{t.callback}<Arrow /></a>
        </div>
      </div></section>
      <section id="work" className="work" aria-labelledby="work-title"><div className="frame">
        <div className="section-head"><h2 id="work-title">{t.workTitle}</h2><p>{t.workIntro}</p></div>
        <h3 className="work-heading" id="live-work">{t.liveWork}</h3>
        <ul className="live-projects" aria-labelledby="live-work">
          {liveProjects.map(({ slug, url, name, kind }) => <li key={slug}>
            <a className="live-project" href={url}>
              <span className="live-project-image">
                <Image src={`/projects/${slug}.jpg`} alt="" fill unoptimized />
              </span>
              <span className="live-project-caption">
                <span><strong>{name[locale]}</strong><span className="live-project-kind">{kind[locale]}</span></span>
                <span className="live-project-action"><span className="visually-hidden">{t.visitSite}</span><Arrow external /></span>
              </span>
            </a>
          </li>)}
        </ul>
        <h3 className="work-heading" id="case-studies">{t.caseStudies}</h3>
        <fieldset className="bench">
          <legend className="visually-hidden">{t.chooseProject}</legend>
          <div className="project-switch">
            <label><input type="radio" name="project" value="material" defaultChecked />{t.material.title}</label>
            <label><input type="radio" name="project" value="wiki" />{t.wiki.title}</label>
          </div>
          <div className="bench-panel bench-material">
            <h2>{t.material.proof}</h2>
            <div className="bench-graphic architecture">
              <svg aria-hidden="true" viewBox="0 0 360 228" fill="none">
                <path className="schematic-guide" d="M180 11v209M21 112h318M51 46l258 132M51 178L309 46" />
                <path className="schematic-layer" d="M51 151l129-48 129 48-129 48zv12l129 48 129-48v-12M180 199v12" />
                <path className="schematic-layer" d="M51 103l129-48 129 48-129 48zv12l129 48 129-48v-12M180 151v12" />
                <path className="schematic-focus" d="M51 55L180 7l129 48-129 48zv12l129 48 129-48V55M180 103v12M93 55l87-32 87 32-87 32zM137 55l43-16 43 16-43 16z" />
              </svg>
              <ol>{t.material.diagram.map((label) => <li key={label}>{label}</li>)}</ol>
            </div>
            <a className="bench-link" href="#material-bank">{t.readProject}<Arrow /></a>
          </div>
          <div className="bench-panel bench-wiki">
            <h2>{t.wiki.proof}</h2>
            <div className="bench-graphic bench-bars">
              <div className="bar before">{t.wiki.before}</div>
              <div className="bar after">{t.wiki.after}</div>
            </div>
            <a className="bench-link" href="#wikiq">{t.readProject}<Arrow /></a>
          </div>
        </fieldset>
        <div className="project-list">
          <article id="material-bank" className="project"><div><h3>{t.material.title}</h3><p className="category">{t.material.kind}</p></div><div className="project-copy"><p>{t.material.body}</p><p className="tech" dir="ltr">Next.js <span>·</span> TypeScript <span>·</span> PostgreSQL <span>·</span> tRPC</p></div></article>
          <article id="wikiq" className="project"><div><h3>{t.wiki.title}</h3><p className="category">{t.wiki.kind}</p></div><div className="project-copy"><p>{t.wiki.body}</p></div></article>
        </div>
      </div></section>
      <section id="about" className="about" aria-labelledby="about-title"><div className="frame about-inner"><h2 id="about-title">{t.aboutTitle}</h2><div><p className="bio">{t.bio}</p><p className="category">{t.stack}</p><p className="tech" dir="ltr">TypeScript <span>·</span> React <span>·</span> Next.js <span>·</span> Node.js <span>·</span> PostgreSQL</p></div></div></section>
      <section id="contact" className="frame contact" aria-labelledby="contact-title"><div><h2 id="contact-title">{t.contactTitle}</h2><p>{t.contactBody}</p><ul className="contact-links" dir="ltr"><li><a href={`mailto:${profile.email}`}>{profile.email}<Arrow /></a></li><li><a href={profile.linkedin}>LinkedIn<Arrow /></a></li><li><a href={profile.github}>GitHub<Arrow /></a></li>{profile.telegram ? <li><a href={profile.telegram}>Telegram<Arrow /></a></li> : null}</ul></div><CallbackForm locale={locale} /></section>
    </main>
    <footer className="frame footer"><p>{t.name.join(' ')}</p><p>{t.role}</p></footer>
  </>;
}
