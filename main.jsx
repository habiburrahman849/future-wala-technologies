import React, { useLayoutEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig, motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import shopImage from './assets/shop-to-online.webp';
import './styles.css';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    name: 'E-commerce',
    icon: '◈',
    tone: 'lime',
    summary: 'Take your shop online and set up the operations behind every order.',
    items: ['Shopify and WooCommerce storefronts', 'Catalog and marketplace setup', 'Checkout, cash on delivery and couriers'],
  },
  {
    name: 'Software development',
    icon: '</>',
    tone: 'lavender',
    summary: 'Build software around the way your team actually works.',
    items: ['Websites and business applications', 'Internal dashboards and portals', 'Workflow and API integrations'],
  },
  {
    name: 'AI and automation',
    icon: '✦',
    tone: 'pink',
    summary: 'Reduce repetitive work and respond to customers sooner.',
    items: ['Website and WhatsApp chatbots', 'Lead follow-up and routing', 'Reporting and workflow automation'],
  },
];

const channel = 'https://www.youtube.com/@FutureWalaPK';

function ProjectBrief({ service, setService }) {
  const [feedback, setFeedback] = useState('');

  function downloadBrief(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const name = fields.get('name').trim();
    const details = fields.get('details').trim();

    if (!name || !details) {
      setFeedback('Enter your name and project details before downloading.');
      form.elements.namedItem(name ? 'details' : 'name').focus();
      return;
    }

    const brief = [
      'Future Wala Technologies — Project Brief',
      '',
      'Name: ' + name,
      'Email: ' + fields.get('email'),
      'Service: ' + fields.get('service'),
      '',
      'Project details',
      details,
      '',
    ].join('\n');

    const url = URL.createObjectURL(new Blob([brief], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'future-wala-project-brief.txt';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setFeedback('Your project brief is ready. Check your downloads.');
  }

  return (
    <form onSubmit={downloadBrief} onInput={() => setFeedback('')}>
      <div className="form-row">
        <label>Name<input name="name" autoComplete="name" required maxLength={120} /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
      </div>
      <label>Service
        <select name="service" required value={service} onChange={(event) => setService(event.target.value)}>
          <option value="">Choose a service</option>
          {services.map(({name}) => <option key={name}>{name}</option>)}
          <option>Help me decide</option>
        </select>
      </label>
      <label>Project details
        <textarea name="details" rows={4} required maxLength={4000} placeholder="What would you like to build? Include your target launch date if you have one." />
      </label>
      <button className="button" type="submit">Download project brief</button>
      <p className="feedback" role="status">{feedback}</p>
    </form>
  );
}

function App() {
  const page = useRef(null);
  const reducedMotion = useReducedMotion();
  const [goal, setGoal] = useState('');
  const [service, setService] = useState('');

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('[data-hero-copy] > *', { y: 24, opacity: 0, duration: .66, stagger: .09, ease: 'power2.out' });
      gsap.from('[data-hero-image]', { scale: 1.05, duration: 1.1, ease: 'power2.out' });

      gsap.utils.toArray('[data-reveal]').forEach((element) => {
        gsap.from(element, {
          y: 24,
          opacity: 0,
          duration: .65,
          ease: 'power2.out',
          scrollTrigger: { trigger: element, start: 'top 94%', once: true },
        });
      });
    }, page);

    return () => media.revert();
  }, []);

  function chooseService(name) {
    setService(name);
  }

  return (
    <MotionConfig reducedMotion="user">
      <div ref={page}>
        <a className="skip" href="#main">Skip to content</a>
        <header className="header">
          <div className="wrap header-inner">
            <a className="brand" href="./"><span className="mark" aria-hidden="true">FW</span><span>Future Wala<small>Technologies</small></span></a>
            <nav aria-label="Main navigation">
              <a href="#services">Services</a>
              <a href="#process">Process</a>
              <a href="#academy">Academy</a>
              <a className="button compact" href="#brief">Start a project</a>
            </nav>
          </div>
        </header>
        <main id="main">
          <section className="hero wrap" aria-labelledby="hero-title">
            <div data-hero-copy>
              <p className="eyebrow">Based in Pakistan · Working worldwide</p>
              <h1 id="hero-title">Grow your business <em>online.</em></h1>
              <p className="intro">Launch an online store, build software for your team, or automate the work that slows you down.</p>
              <form className="goal-picker" onSubmit={(event) => {
                event.preventDefault();
                chooseService(goal);
                window.location.hash = 'brief';
                document.querySelector('#brief-title').focus({ preventScroll: true });
              }}>
                <label htmlFor="goal">What would you like to build?</label>
                <div className="goal-row">
                  <select id="goal" required value={goal} onChange={(event) => setGoal(event.target.value)}>
                    <option value="">Choose your goal</option>
                    <option value="E-commerce">Sell products online</option>
                    <option value="Software development">Build custom software</option>
                    <option value="AI and automation">Automate a workflow</option>
                    <option>Help me decide</option>
                  </select>
                  <motion.button className="button" type="submit" whileTap={reducedMotion ? undefined : { scale: .97 }}>Get started</motion.button>
                </div>
              </form>
            </div>
            <figure className="hero-art">
              <img data-hero-image src={shopImage} alt="A shopkeeper checks a phone while packing an online order with help from Future Wala." fetchPriority="high" />
            </figure>
          </section>

          <section className="services section" id="services" aria-labelledby="services-title">
            <div className="wrap">
              <div data-reveal><p className="eyebrow">Services</p><h2 id="services-title">What we can build for you</h2></div>
              <div className="cards">
                {services.map(({ name, icon, tone, summary, items }) => (
                  <div data-reveal key={name}>
                    <motion.article className={`card ${tone}`} whileHover={reducedMotion ? undefined : { y: -6 }} transition={{ type: 'spring', stiffness: 330, damping: 23 }}>
                      <span className="service-icon" aria-hidden="true">{icon}</span>
                      <h3>{name}</h3>
                      <p>{summary}</p>
                      <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
                      <a href="#brief" onClick={() => chooseService(name)}>Discuss this service</a>
                    </motion.article>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="section wrap" id="process" aria-labelledby="process-title">
            <div data-reveal><p className="eyebrow">Our process</p><h2 id="process-title">From your idea to launch</h2></div>
            <ol className="process">
              <li data-reveal><h3>Define the project</h3><p>We discuss your business, who will use the solution, and what the first version needs to do.</p></li>
              <li data-reveal><h3>Build and review</h3><p>We build around your priorities and refine the work with your feedback.</p></li>
              <li data-reveal><h3>Launch and hand over</h3><p>We walk your team through the finished work and how to use it.</p></li>
            </ol>
          </section>

          <section className="wrap academy" id="academy" aria-labelledby="academy-title" data-reveal>
            <div>
              <p className="eyebrow">Learn with us</p>
              <h2 id="academy-title">Future Wala PK Academy</h2>
              <p>Practical tutorials for sellers, creators, and anyone learning to use digital tools for their business.</p>
              <a className="button" href={channel}>Visit the YouTube channel</a>
            </div>
            <ul className="topics">
              <li><strong>Shopify &amp; e-commerce</strong><span>Store setup, products, payments and delivery</span></li>
              <li><strong>AI tools</strong><span>Workflows for creators and sellers</span></li>
              <li><strong>YouTube</strong><span>Channel setup, branding and search basics</span></li>
            </ul>
          </section>

          <section className="section brief" id="brief" aria-labelledby="brief-title">
            <div className="wrap brief-grid">
              <div data-reveal>
                <p className="eyebrow">Start a project</p>
                <h2 id="brief-title" tabIndex={-1}>Tell us what you want to build.</h2>
                <p>Download a copy of your project brief to share when you’re ready.</p>
              </div>
              <ProjectBrief service={service} setService={setService} />
            </div>
          </section>
        </main>
        <footer className="wrap footer"><strong>Future Wala Technologies</strong><a href={channel}>Future Wala PK on YouTube</a></footer>
      </div>
    </MotionConfig>
  );
}

createRoot(document.getElementById('root')).render(<App />);
