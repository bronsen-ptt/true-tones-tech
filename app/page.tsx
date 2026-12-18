import Image from "next/image";
import ContactForm from "./contact-form";
import Navigation from "./navigation";
import { contactEmail, facebook, onsite, plans, review, setup } from "./offer";
import ServiceRequestLink from "./service-request-link";
import TestimonialCarousel from "./testimonial-carousel";

const installation = [
  ["Sound systems & tuning", "I can tune your existing sound system for clearer speech and music, or install and configure new speakers, mixers and microphones."],
  ["Livestream systems", "I match cameras, switchers and streaming equipment to your space and volunteers, then connect the sound feed and test the broadcast."],
  ["Screens & presentations", "I set up computers, projectors and displays so your team can run lyrics, Scripture, slides and video from the booth."],
];
const questions = [
  ["Can we keep our existing website?", "Often, yes. I’ll check your platform, hosting and access before you sign up. Your church keeps its domain and accounts. If the site needs a migration or rebuild, I’ll quote it separately before any work begins."],
  ["Does the monthly price include hosting fees?", "I’ll review your hosting, handle routine maintenance and help you choose a provider if needed. Your church pays third-party hosting and domain fees directly. I’ll show those costs alongside my fees before you decide."],
  ["How do we send updates?", "Choose one person to email approved announcements, photos and links. I aim to finish routine edits within two business days after I receive everything. Your team handles urgent weekend announcements."],
  ["What happens when we have a special event?", "With Website + Outreach, you can swap two of your four monthly posts for a simple local ad campaign using approved content. We agree on dates, location and spending before launch. Your church pays the ad platform directly. I check delivery and report the results."],
  ["What if we need more work?", "I’ll let you know before going beyond your plan. You can move the request to next month or approve an estimate for extra remote work at $75 an hour, billed in 15-minute increments. Larger projects get their own quote."],
  ["Do we need a monthly plan for an installation?", "No. You can book an on-site project on its own. Share your location, current equipment and goals, and I’ll estimate the days needed and quote a daily rate based on the type of work."],
];

function Logo() {
  return (
    <a href="#top" className="brand" aria-label="True Tones Tech home">
      <Image src="/assets/logos/ttt-horizontal-reverse.svg" width={275} height={35} alt="True Tones Tech" />
    </a>
  );
}

function Icon({ index }: {index: number}) {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {index === 0 ? <>
        <rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 9h20M5 6.5h.1M8 6.5h.1M6 13h6M6 16h10"/>
      </> : <>
        <path d="M4.5 15.5a3.5 3.5 0 010-7H9c4 0 7-2 10-5v17c-3-3-6-5-10-5zM9 8.5v7M5 16l1.5 5H10l-1.5-5M22 10v4"/>
      </>}
    </svg>
  );
}

export default function Home() {
  return (
    <div id="top">
      <a className="skip-link" href="#main">Skip to main content</a>
      <header className="header">
        <div className="wrap bar">
          <Logo />
          <Navigation />
          <a className="button small" href="#contact">Get in touch <span aria-hidden="true">↗</span></a>
        </div>
      </header>

      <main id="main">
        <section className="hero">
          <Image className="scenery" src="/assets/images/church.webp" alt="" width={1923} height={818} preload />
          <div className="wrap hero-content">
            <p className="eyebrow">Monthly website &amp; social media care</p>
            <h1>Your church’s <em>Remote Tech Manager.</em></h1>
            <p className="lead">A first visit often starts online. I keep your website, Facebook updates and livestream links current so families know what to expect on Sunday.</p>
            <div className="actions">
              <a className="button" href="#plans">Compare monthly plans <span aria-hidden="true">↓</span></a>
              <a className="quiet" href="#av">Explore on-site AV <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>

        <section id="services" className="plans section">
          <div className="wrap" id="plans">
            <div className="center">
              <p className="eyebrow">Monthly plans</p>
              <h2>Choose your level of care.</h2>
              <p>Send your church news to one person. I’ll handle the updates and send you the links.</p>
            </div>
            <div className="plan-grid">
              {plans.map((plan, index) => (
                <article key={plan.name} className="plan">
                  <div className="plan-head">
                    <div className="plan-title"><span className="icon"><Icon index={index} /></span><h3>{plan.name}</h3></div>
                    <p className="price"><strong>{plan.price.toLocaleString("en-US", {style: "currency", currency: "USD", maximumFractionDigits: 0})}</strong> / month</p>
                  </div>
                  <p>{plan.intro}</p>
                  <ul>{plan.benefits.map(b => <li key={b}>{b}</li>)}</ul>
                  {plan.note && <p className="note">{plan.note}</p>}
                  <ServiceRequestLink service={plan.name} label={`Ask about ${plan.name}`} />
                </article>
              ))}
            </div>
            <p className="terms">Your church keeps its domain and accounts. Third-party hosting and domain fees are separate.</p>
            <div className="launch" id="review">
              <article>
                <h3>Already paying for a website?</h3>
                <p>What does your church get for that monthly bill? I’ll compare your hosting, subscriptions and fees for updates with the cost of managed care. We’ll look for savings and see which jobs I can take off your volunteers’ plates.</p>
                <ServiceRequestLink service={review} label="Compare my current costs" />
              </article>
              <article>
                <h3>Starting fresh or ready for a redesign?</h3>
                <p>I’ll help you choose hosting and build a site where visitors can find service times, directions and recent sermons on a phone. One-time setup starts at $750 for a redesign or $1,200 for a new site with up to five pages.</p>
                <ServiceRequestLink service={setup} label="Discuss your website" />
              </article>
            </div>
          </div>
        </section>

        <section id="av" className="av section">
          <div className="wrap">
            <p className="eyebrow">On-site services</p>
            <h2>Church AV installation <em>&amp; integration.</em></h2>
            <p className="lead">I build, tune and connect the systems your church uses every Sunday, then walk your volunteers through a service from start to finish.</p>
            <div className="systems">
              {installation.map(([name, copy], i) => (
                <article key={name}>
                  <Image alt="" width={52} height={52} src={`/assets/icons/${["01_audio","03_livestreaming","02_video"][i]}.svg`} />
                  <h3>{name}</h3><p>{copy}</p>
                </article>
              ))}
            </div>
            <div className="rate">
              <div><h3>Each project has its own rate.</h3>
              <p>The day rate depends on the work, from tuning a room to installing a complete system. Your quote covers labor, equipment and travel as needed. No monthly plan required.</p></div>
              <ServiceRequestLink label="Request a project quote" service={onsite} />
            </div>
          </div>
        </section>

        <TestimonialCarousel />

        <section className="section faq" id="faq">
          <div className="wrap split">
            <div><p className="eyebrow">FAQ</p><h2>Before we start</h2></div>
            <div>{questions.map(([q, a]) => <details key={q}>
              <summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p>
            </details>)}</div>
          </div>
        </section>

        <section className="section contact" id="contact">
          <div className="wrap split">
            <div id="about">
              <p className="eyebrow">Get in touch</p>
              <h2>Let’s talk about <em>your church.</em></h2>
              <p>I’m Bronsen Hartley, founder of True Tones Tech. I’ll personally review your request. We can start with a 20-minute call about your website or a walkthrough of your on-site needs.</p>
              <address>
                <a href="tel:+12072175724">(207) 217-5724</a>
                <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
                <a href={facebook}>Find True Tones Tech on Facebook ↗</a>
              </address>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="wrap bar">
          <Logo /><p>Serving churches in the Northeast and beyond</p>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}
