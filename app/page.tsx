import ContactForm from "./contact-form";
import ServiceRequestLink from "./service-request-link";
import TestimonialCarousel from "./testimonial-carousel";

const services = [
  {
    number: "01",
    title: "Audio",
    icon: "/assets/icons/01_audio.svg",
    description:
      "Clear, dependable sound—from troubleshooting and tuning to thoughtful upgrades and team training.",
    details: ["Mixers & microphones", "Speaker systems", "Operator training"],
    formValue: "Audio",
  },
  {
    number: "02",
    title: "Video",
    icon: "/assets/icons/02_video.svg",
    description:
      "Projection, displays, and signal routing that help every person in the room stay connected.",
    details: ["Screens & projection", "Video distribution", "Presentation systems"],
    formValue: "Video",
  },
  {
    number: "03",
    title: "Livestreaming",
    icon: "/assets/icons/03_livestreaming.svg",
    description:
      "Reliable streaming systems that carry the message beyond the walls without adding weekly stress.",
    details: ["Cameras & switchers", "Audio integration", "Workflow reliability"],
    formValue: "Livestreaming",
  },
  {
    number: "04",
    title: "Networking",
    icon: "/assets/icons/04_networking.svg",
    description:
      "Organized, church-ready networks with the coverage and stability your people and systems need.",
    details: ["Church Wi-Fi", "Structured cabling", "Rack organization"],
    formValue: "Networking",
  },
  {
    number: "05",
    title: "Security",
    icon: "/assets/icons/05_security.svg",
    description:
      "Practical camera and monitoring solutions designed to support safer, more aware church facilities.",
    details: ["Camera systems", "Remote monitoring", "Technology planning"],
    formValue: "Security",
  },
  {
    number: "06",
    title: "Church Websites",
    icon: null,
    description:
      "Clear, welcoming websites that help people find your church, know what to expect, and take a next step.",
    details: ["New church websites", "Content & design refreshes", "Ongoing guidance"],
    formValue: "Church website",
    new: true,
  },
];

const values = [
  {
    number: "01",
    title: "Practical solutions",
    copy: "Start with the problem in front of you, then build only what genuinely helps.",
  },
  {
    number: "02",
    title: "Honest recommendations",
    copy: "Straight answers, clear priorities, and no pressure to buy equipment you do not need.",
  },
  {
    number: "03",
    title: "Church-focused support",
    copy: "Technology decisions shaped by ministry goals, volunteer teams, and real-world budgets.",
  },
];

const process = [
  ["Listen", "Understand the church’s needs, challenges, goals, and budget."],
  ["Evaluate", "Inspect what is already working and identify the most useful improvements."],
  ["Build", "Install, configure, test, document, and equip the church team to move forward."],
];

const pastorQuotes = [
  {
    quote:
      "Bronsen was a blessing to our church. A few weeks before we purchased the equipment, he visited our church, evaluated our needs, and helped us determine the right solution. After we purchased the cameras, he returned and installed them. Our media department desperately needed an upgrade, and he helped us make it happen.",
    name: "Pastor Rob Deverell",
    church: "First Baptist Church of Medford",
    location: "Medford, NJ",
  },
  {
    quote:
      "Bronsen is very knowledgeable and has a servant’s heart. He was a tremendous help to our church in setting up our livestream. He also took the time to train one of our members on how to operate everything.",
    name: "Pastor Corey Woolner",
    church: "Delaware County Baptist Church",
    location: "Havertown, PA",
  },
  {
    quote:
      "Bronsen brought extensive expertise and a clear understanding of both the technical demands of a complete audio, video, and livestream refresh and the unique needs of a church. He helped us overhaul and optimize our systems, improving the in-person church experience while significantly raising the quality of what we present online. I could not recommend working with Bronsen and True Tones Tech highly enough.",
    name: "Pastor Joe Schmidley",
    church: "High Point Independent Baptist Church",
    location: "Elkridge, MD",
  },
];

function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`wordmark ${compact ? "wordmark--compact" : ""}`}>
      <img
        src="/assets/logos/ttt-horizontal-reverse.svg"
        alt="True Tones Tech"
      />
    </div>
  );
}

export default function Home() {
  return (
    <>
      <div id="desktop-preview" className="capture-target" aria-hidden="true" />
      <div id="mobile-preview" className="capture-target" aria-hidden="true" />
      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      <header className="site-header">
        <a className="brand-link" href="#top" aria-label="True Tones Tech home">
          <Wordmark compact />
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#testimonials">Testimonials</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="button button--small" href="#contact">
          Request help <span aria-hidden="true">↗</span>
        </a>

        <details className="mobile-nav">
          <summary aria-label="Open navigation">Menu</summary>
          <nav aria-label="Mobile navigation">
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#testimonials">Testimonials</a>
            <a href="#contact">Contact</a>
          </nav>
        </details>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-copy">
            <p className="eyebrow">Church technology · Northeast & beyond</p>
            <h1>
              Helping churches be <em>seen, heard,</em> and connected.
            </h1>
            <p className="hero-intro">
              Practical audio, video, livestreaming, networking, security, and
              website solutions—built to support ministry, not distract from it.
            </p>
            <div className="hero-actions">
              <a className="button" href="#contact">
                Request church technology help <span aria-hidden="true">↗</span>
              </a>
              <a className="text-link" href="#services">
                Explore services <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <div className="hero-visual" aria-label="Church stage illuminated in True Tones Tech green">
            <div className="hero-image-brand">
              <img
                src="/assets/logos/ttt-primary-reverse.svg"
                alt="True Tones Tech"
              />
              <p>Church technology that supports the mission.</p>
            </div>
            <p className="visual-caption">
              <span>Sound</span>
              <span>Vision</span>
              <span>Connection</span>
            </p>
          </div>

          <div className="hero-proof">
            <p>Technology that works quietly, so ministry can speak clearly.</p>
            <span aria-hidden="true">TTT / 2026</span>
          </div>
        </section>

        <section className="services section section--dark" id="services">
          <div className="section-heading split-heading">
            <div>
              <p className="eyebrow">What we help with</p>
              <h2>Church technology, made understandable.</h2>
            </div>
            <p>
              From one stubborn microphone to a complete system plan, the next
              step should feel clear and manageable.
            </p>
          </div>

          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <div className="service-card__top">
                  {service.icon ? (
                    <img className="service-icon" src={service.icon} alt="" />
                  ) : (
                    <span className="service-icon service-icon--web" aria-hidden="true">
                      WWW
                    </span>
                  )}
                  {service.new && <span className="new-label">New service</span>}
                </div>
                <span className="service-number">{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul>
                  {service.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
                <ServiceRequestLink
                  label={
                    service.title === "Church Websites"
                      ? "Request website help"
                      : `Request ${service.title.toLowerCase()} help`
                  }
                  service={service.formValue}
                />
              </article>
            ))}
          </div>
        </section>

        <section className="values section">
          <div className="section-heading split-heading">
            <div>
              <p className="eyebrow">A better approach</p>
              <h2>Technology should support the ministry—not become the ministry.</h2>
            </div>
            <p>
              True Tones Tech prioritizes what your church actually needs,
              respects realistic ministry budgets, and avoids unnecessary
              complexity.
            </p>
          </div>
          <div className="value-grid">
            {values.map((value) => (
              <article className="value-card" key={value.title}>
                <span>{value.number}</span>
                <h3>{value.title}</h3>
                <p>{value.copy}</p>
              </article>
            ))}
          </div>
          <div className="section-action">
            <a className="button" href="#contact">
              Talk through your church&apos;s needs{" "}
              <span aria-hidden="true">↘</span>
            </a>
          </div>
        </section>

        <section className="process section">
          <div className="section-heading split-heading">
            <div>
              <p className="eyebrow">How it works</p>
              <h2>A thoughtful path from problem to dependable.</h2>
            </div>
            <p>
              No oversized proposal before anyone understands the need. Every
              project starts by listening.
            </p>
          </div>
          <ol className="process-list">
            {process.map(([title, copy], index) => (
              <li key={title}>
                <span>0{index + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="section-action">
            <a className="button" href="#contact">
              Start a technology request <span aria-hidden="true">↘</span>
            </a>
          </div>
        </section>

        <TestimonialCarousel />
        {false && (
          <>
        <section className="testimonial section" id="legacy-testimonials">
          <div className="quote-mark" aria-hidden="true">“</div>
          <blockquote>
            Bronsen was dependable, honest, respectful, and committed to doing
            the job right. It is rare to find someone who combines technical
            expertise with both character and a genuine desire to serve the
            customer well.
          </blockquote>
          <div className="quote-footer">
            <p>
              <strong>Pastor Kris Casey</strong>
              <span>Adams Square Baptist Church · Worcester, Massachusetts</span>
            </p>
            <span className="recommendation-date">Recommendation · July 26, 2026</span>
          </div>
          <details className="recommendation-letter">
            <summary>
              Read the full recommendation <span aria-hidden="true">+</span>
            </summary>
            <div className="recommendation-letter__body">
              <div className="letter-heading">
                <strong>Adams Square Baptist Church</strong>
                <span>Loving God. Loving People. Preaching Christ.</span>
                <a
                  href="https://adamssquarebaptist.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  adamssquarebaptist.com ↗
                </a>
              </div>
              <p>To Whom It May Concern:</p>
              <p>
                It is my pleasure to recommend Bronsen for his exceptional work
                installing and bringing our church sound system fully online.
                From the beginning of the project through its completion,
                Bronsen demonstrated the skill, professionalism, and steady
                attention to detail that gave us complete confidence in his
                work.
              </p>
              <p>
                Bronsen is extremely knowledgeable in sound-system installation
                and setup. He not only understood the equipment, wiring, and
                technical requirements, but he also knew how to make the entire
                system function properly in a real church setting. He worked
                quickly without cutting corners, solved problems efficiently,
                and made sure the system was operating correctly before
                considering the job complete.
              </p>
              <p>
                What impressed me most was his work ethic and integrity. Bronsen
                was dependable, honest, respectful, and committed to doing the
                job right. He worked hard, used his time wisely, and conducted
                himself with professionalism throughout the entire process. It
                is rare to find someone who combines technical expertise with
                both character and a genuine desire to serve the customer well.
              </p>
              <p>
                Our church is very pleased with the finished sound system and
                with the service Bronsen provided. I recommend him without
                hesitation to any church, business, organization, or individual
                looking for someone who is knowledgeable, efficient,
                trustworthy, and highly capable. I would gladly work with him
                again and confidently refer him to others.
              </p>
              <p className="letter-signature">
                Sincerely,
                <strong>Pastor Kris Casey</strong>
                <span>Adams Square Baptist Church</span>
              </p>
            </div>
          </details>
        </section>

        <section className="pastor-voices section" aria-labelledby="pastor-voices-title">
          <div className="pastor-voices__heading">
            <p className="eyebrow">What pastors are saying</p>
            <h2 id="pastor-voices-title">
              Trusted help for churches with real technical needs.
            </h2>
            <p>
              Church leaders share how True Tones Tech helped their ministries
              move forward with clarity, reliable systems, and hands-on training.
            </p>
          </div>
          <div className="pastor-voices__grid">
            {pastorQuotes.map((testimonial) => (
              <article className="pastor-quote" key={testimonial.name}>
                <span className="pastor-quote__mark" aria-hidden="true">
                  “
                </span>
                <blockquote>{testimonial.quote}</blockquote>
                <footer>
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.church}</span>
                  <small>{testimonial.location}</small>
                </footer>
              </article>
            ))}
          </div>
        </section>

          </>
        )}

        <section className="about section" id="about">
          <div className="portrait-placeholder">
            <span>BH</span>
            <p>Founder portrait placeholder</p>
          </div>
          <div className="about-copy">
            <p className="eyebrow">Meet the founder</p>
            <h2>Church technology with a ministry heart.</h2>
            <p className="founder-title">Bronsen Hartley, servant / founder</p>
            <p>
              True Tones Tech was created by Bronsen Hartley to help churches
              solve the technical challenges that can stand between a ministry
              and the people it is trying to reach.
            </p>
            <p>
              Every recommendation balances technical skill, stewardship, and
              respect for the church’s mission—because a reliable system should
              help people focus on the message, not the equipment.
            </p>
            <a className="button" href="#contact">
              Start a conversation <span aria-hidden="true">↘</span>
            </a>
          </div>
        </section>

        <section className="cta" id="contact">
          <div>
            <p className="eyebrow">Ready for the next practical step?</p>
            <h2>Let’s make your church technology easier to trust.</h2>
          </div>
          <div className="cta-copy">
            <p>
              Poor sound, an unreliable livestream, weak Wi-Fi, an aging
              website, or a system no one fully understands—bring the problem.
              We’ll help you find a sensible way forward.
            </p>
            <div className="contact-placeholder">
              <div>
                <span>Phone / text</span>
                <a href="tel:+12072175724">(207) 217-5724</a>
              </div>
              <div>
                <span>Email</span>
                <a href="mailto:bronsendh@gmail.com">bronsendh@gmail.com</a>
              </div>
            </div>
            <p className="placeholder-note">Prefer to talk directly? Call or text Bronsen.</p>
          </div>
          <ContactForm />
        </section>
      </main>

      <footer>
        <Wordmark />
        <p className="footer-tagline">
          Helping churches be seen, heard, and connected.
        </p>
        <address className="footer-contact">
          <strong>Bronsen Hartley, servant / founder</strong>
          <a href="tel:+12072175724">(207) 217-5724</a>
          <a href="mailto:bronsendh@gmail.com">bronsendh@gmail.com</a>
        </address>
        <nav aria-label="Footer navigation">
          <a href="#top">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#testimonials">Testimonials</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="footer-bottom">
          <span>Servicing the Northeast and beyond!</span>
          <span>© 2026 True Tones Tech</span>
        </div>
      </footer>
    </>
  );
}
