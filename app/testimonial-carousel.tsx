"use client";

import { TouchEvent, useEffect, useRef, useState } from "react";

const ROTATION_INTERVAL = 30_000;

const testimonials = [
  {
    quote:
      "Bronsen combines technical expertise with strong character and a genuine desire to serve. He is knowledgeable, efficient, trustworthy, and highly capable. I would gladly work with him again and confidently refer him to others.",
    name: "Pastor Kris Casey",
    church: "Adams Square Baptist Church",
    location: "Worcester, MA",
    date: "Recommendation · July 26, 2026",
    hasLetter: true,
  },
  {
    quote:
      "Bronsen was a blessing to our church. A few weeks before we purchased the equipment, he visited our church, evaluated our needs, and helped us determine the right solution. After we purchased the cameras, he returned and installed them. Our media department desperately needed an upgrade, and he helped us make it happen.",
    name: "Pastor Rob Deverell",
    church: "First Baptist Church of Medford",
    location: "Medford, NJ",
    hasLetter: false,
  },
  {
    quote:
      "Bronsen is very knowledgeable and has a servant’s heart. He was a tremendous help to our church in setting up our livestream. He also took the time to train one of our members on how to operate everything.",
    name: "Pastor Corey Woolner",
    church: "Delaware County Baptist Church",
    location: "Havertown, PA",
    hasLetter: false,
  },
  {
    quote:
      "Bronsen brought extensive expertise and a clear understanding of both the technical demands of a complete audio, video, and livestream refresh and the unique needs of a church. He helped us overhaul and optimize our systems, improving the in-person church experience while significantly raising the quality of what we present online. I could not recommend working with Bronsen and True Tones Tech highly enough.",
    name: "Pastor Joe Schmidley",
    church: "High Point Independent Baptist Church",
    location: "Elkridge, MD",
    hasLetter: false,
  },
];

export default function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [letterOpen, setLetterOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const current = testimonials[currentIndex];
  const shouldPause = userPaused || interacting || letterOpen || reducedMotion;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(media.matches);

    updatePreference();
    media.addEventListener("change", updatePreference);
    return () => media.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (shouldPause) {
      return;
    }

    const timer = window.setInterval(() => {
      setLetterOpen(false);
      setCurrentIndex((index) => (index + 1) % testimonials.length);
    }, ROTATION_INTERVAL);

    return () => window.clearInterval(timer);
  }, [shouldPause]);

  function showSlide(index: number) {
    setLetterOpen(false);
    setCurrentIndex((index + testimonials.length) % testimonials.length);
  }

  function showPrevious() {
    showSlide(currentIndex - 1);
  }

  function showNext() {
    showSlide(currentIndex + 1);
  }

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    const start = touchStartX.current;
    const end = event.changedTouches[0]?.clientX;
    touchStartX.current = null;

    if (start == null || end == null || Math.abs(end - start) < 45) {
      return;
    }

    if (end < start) {
      showNext();
    } else {
      showPrevious();
    }
  }

  return (
    <section
      aria-labelledby="testimonials-title"
      className="testimonial-carousel section"
      id="testimonials"
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setInteracting(false);
        }
      }}
      onFocusCapture={() => setInteracting(true)}
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
    >
      <div className="testimonial-carousel__heading">
        <div>
          <p className="eyebrow">What pastors are saying</p>
          <h2 id="testimonials-title">
            Trusted help for churches with real technical needs.
          </h2>
        </div>
        <p>
          Church leaders share how True Tones Tech helped their ministries move
          forward with clarity, reliable systems, and hands-on training.
        </p>
      </div>

      <div
        aria-label={`Testimonial ${currentIndex + 1} of ${testimonials.length}`}
        aria-roledescription="carousel"
        className="testimonial-carousel__viewport"
        onTouchEnd={handleTouchEnd}
        onTouchStart={handleTouchStart}
        role="region"
      >
        <article className="testimonial-carousel__slide">
          <span aria-hidden="true" className="testimonial-carousel__quote-mark">
            “
          </span>
          <blockquote>{current.quote}</blockquote>
          <footer className="testimonial-carousel__attribution">
            <p>
              <strong>{current.name}</strong>
              <span>{current.church}</span>
              <small>{current.location}</small>
            </p>
            {current.date && <span>{current.date}</span>}
          </footer>

          {current.hasLetter && (
            <details
              className="recommendation-letter"
              onToggle={(event) => setLetterOpen(event.currentTarget.open)}
            >
              <summary>
                Read the full recommendation <span aria-hidden="true">+</span>
              </summary>
              <div className="recommendation-letter__body">
                <div className="letter-heading">
                  <strong>Adams Square Baptist Church</strong>
                  <span>Loving God. Loving People. Preaching Christ.</span>
                  <a
                    href="https://adamssquarebaptist.com"
                    rel="noreferrer"
                    target="_blank"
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
          )}
        </article>
      </div>

      <div className="testimonial-carousel__controls">
        <div className="testimonial-carousel__buttons">
          <button onClick={showPrevious} type="button">
            <span aria-hidden="true">←</span> Previous
          </button>
          <button
            aria-pressed={userPaused}
            onClick={() => setUserPaused((paused) => !paused)}
            type="button"
          >
            {userPaused ? "Resume" : "Pause"}
          </button>
          <button onClick={showNext} type="button">
            Next <span aria-hidden="true">→</span>
          </button>
        </div>

        <div aria-label="Choose a testimonial" className="testimonial-carousel__dots">
          {testimonials.map((testimonial, index) => (
            <button
              aria-label={`Show testimonial from ${testimonial.name}`}
              aria-pressed={index === currentIndex}
              key={testimonial.name}
              onClick={() => showSlide(index)}
              type="button"
            />
          ))}
        </div>

        <span className="testimonial-carousel__counter">
          {String(currentIndex + 1).padStart(2, "0")} /{" "}
          {String(testimonials.length).padStart(2, "0")}
        </span>
      </div>
      <div className="section-action section-action--testimonial">
        <a className="button" href="#contact">
          Request help for your church <span aria-hidden="true">↘</span>
        </a>
      </div>
    </section>
  );
}