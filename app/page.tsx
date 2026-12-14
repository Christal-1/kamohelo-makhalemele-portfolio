
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowDown,
  ArrowUpRight,
  Compass,
  Lightbulb,
  MoveUpRight,
  Target,
  Sparkles,
  BriefcaseBusiness,
  Mail
} from 'lucide-react';

import {
  capabilities,
  experience,
  linkedin,
  email,
  mindset,
  projects
} from '@/lib/content';
import { ContactForm } from '@/components/contact-form';

export default function Home() {
  return (
    <main id="main">
      <section className="hero hero-editorial">
        <div className="hero-topline">
          <span>INDEPENDENT THINKING. COMMERCIAL PERSPECTIVE.</span>
          <span>JOHANNESBURG, SOUTH AFRICA <i>✳</i></span>
        </div>

        <div className="hero-editorial-grid">
          <div className="hero-copy-new">
            <p className="eyebrow">
              <span className="eyebrow-line" /> MARKETING · BRAND · COMMERCE
            </p>

            <p className="hero-name">Kamohelo<br />Makhalemele</p>

            <h1>
              Turn customer insight
              <br />
              <em>into clear</em>
              <br />
              <span>brand opportunities.</span>
            </h1>

            <p className="hero-lede">
              I connect customer understanding, product value and commercial
              reality to help brands make a more relevant choice.
            </p>

            <div className="hero-actions">
              <a className="button button-dark" href="#work">
                Explore my work <ArrowDown size={16} />
              </a>

              <a
                className="text-button"
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Connect with Kamohelo on LinkedIn (opens in a new tab)"
              >
                Connect on LinkedIn <ArrowUpRight size={16} />
              </a>

              <a
                className="text-button hero-resume-link"
                href="/Kamohelo-Makhalemele-Resume.pdf"
                download
                aria-label="Download Kamohelo Makhalemele's résumé PDF"
              >
                Download résumé <ArrowDown size={16} />
              </a>
            </div>
          </div>

          <div className="hero-portrait-wrap">
            <div className="hero-portrait-index" aria-hidden="true">KM / 01</div>
            <div className="hero-portrait">
              <Image
                src="/images/kamohelo-profile.webp"
                alt="Kamohelo Makhalemele standing in front of the HP logo"
                fill
                priority
                quality={90}
                sizes="(max-width: 560px) 68vw, (max-width: 800px) 360px, (max-width: 1100px) 300px, 380px"
              />
            </div>


            <div className="portrait-caption">
              <span>KAMOHELO MAKHALEMELE</span>
              <span>MARKETING / COMMERCE</span>
            </div>

            <div className="portrait-side-note">
              CURIOUS BY NATURE · COMMERCIAL BY EXPERIENCE
            </div>
          </div>

          <aside className="hero-positioning" aria-label="Professional positioning">
            <p className="hero-positioning-kicker">COMMERCIAL PERSPECTIVE / 01</p>
            <h2>
              Where marketing
              <br />
              meets <em>value.</em>
            </h2>
            <p className="hero-positioning-copy">
              Building on practical experience across products, partners and
              commercial markets, with a developing focus on brand and digital
              marketing.
            </p>
            <ul className="hero-focus-list" aria-label="Professional focus areas">
              <li><span>01</span> Product strategy</li>
              <li><span>02</span> Commercial thinking</li>
              <li><span>03</span> Brand development</li>
              <li><span>04</span> Digital marketing</li>
            </ul>
            <div className="hero-positioning-actions">
              <a className="button button-dark" href={`mailto:${email}`}>
                Start a conversation <Mail size={16} />
              </a>
              <a className="inline-link" href="#experience">
                Explore experience <ArrowDown size={15} />
              </a>
            </div>
          </aside>
        </div>

        <div className="hero-bottomline">
          <span>MARKETING THINKING</span>
          <span>PRODUCT UNDERSTANDING</span>
          <span>COMMERCIAL VALUE</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      <section className="manifesto-section section-pad" id="story" data-reveal>
        <div className="section-kicker">
          01 / THE BRAND STORY <span>WHO I AM</span>
        </div>

        <div className="manifesto-grid">
          <div>
            <p className="micro-label">A DIFFERENT WAY TO LOOK AT VALUE</p>
            <h2>
              Good marketing
              <br />
              starts with <em>understanding.</em>
            </h2>
          </div>

          <div className="manifesto-copy">
            <p className="lead-copy">
              I’m interested in why people choose one product, brand or
              experience over another — and how businesses can make that
              choice meaningful.
            </p>

            <p>
              My marketing-focused academic background at North-West
              University shaped my interest in customers, brands and markets.
              Professionally, my experience at HP and my current role at
              Tarsus Distribution have given me a practical view of product
              portfolios, pricing, reseller relationships and the commercial
              decisions behind getting products to market.
            </p>

            <p>
              I’m building on that foundation as I develop further in
              marketing, brand development and digital strategy. I bring
              curiosity about people and markets, alongside an understanding
              of the realities that connect marketing ideas to business
              outcomes.
            </p>

            <a
              className="inline-link"
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Kamohelo's professional background on LinkedIn (opens in a new tab)"
            >
              Explore my professional background <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <div className="manifesto-ribbon">
          <span>MARKETING MINDSET</span>
          <strong>
            Insight <i>×</i> Positioning <i>×</i> Relevance <i>×</i> Commercial
            impact
          </strong>
          <span>KM / 2026</span>
        </div>
      </section>

      <section className="mindset-section section-pad" id="mindset" data-reveal>
        <div className="section-kicker">
          02 / MARKETING MINDSET <span>HOW I THINK</span>
        </div>

        <div className="section-heading-row">
          <h2>
            From customer
            <br />
            understanding to <em>value.</em>
          </h2>

          <p>
            Marketing is not a collection of channels. It is a connected way
            of understanding people, shaping an offer and creating a reason
            to choose.
          </p>
        </div>

        <div className="mindset-grid">
          {mindset.map((m, i) => (
            <article
              className={`mindset-card mindset-${i + 1}`}
              key={m.number}
              data-reveal
            >
              <div className="mindset-top">
                <span>{m.number} / 04</span>
                {i === 0 ? (
                  <Target />
                ) : i === 1 ? (
                  <Compass />
                ) : i === 2 ? (
                  <Lightbulb />
                ) : (
                  <Sparkles />
                )}
              </div>

              <p>{m.tag}</p>
              <h3>{m.title}</h3>

              <div className="mindset-bottom">
                <span>{m.text}</span>
                <b>↗</b>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        className="experience-section section-pad experience-new"
        id="experience"
        data-reveal
      >
        <div className="section-kicker">
          03 / PROFESSIONAL EXPERIENCE <span>WHERE I’VE LEARNED</span>
        </div>

        <div className="section-heading-row">
          <h2>
            Commercial roots.
            <br />
            <em>Marketing direction.</em>
          </h2>

          <p>
            My experience has put me close to products, partners and the
            commercial decisions that influence how value reaches customers.
          </p>
        </div>

        <div className="timeline">
          {experience.map((job, i) => (
            <article className="timeline-item" key={job.company}>
              <div className="timeline-index">
                0{i + 1}
                <span />
              </div>

              <div className="timeline-main">
                <div className="job-heading">
                  <div>
                    <p className="job-period">{job.label}</p>
                    <h3>{job.company}</h3>
                    <p className="job-role">
                      {job.role} <span>·</span> {job.focus}
                    </p>
                  </div>

                  <BriefcaseBusiness size={22} strokeWidth={1.4} />
                </div>

                <p className="job-summary">{job.summary}</p>

                <ul className="responsibility-list">
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <p className="experience-link-note">
          For a fuller employment history and career details, visit{' '}
          <a
            className="inline-link"
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            my LinkedIn profile <ArrowUpRight size={14} />
          </a>
          .
        </p>
      </section>

      <section
        className="expertise-section section-pad expertise-new"
        id="expertise"
        data-reveal
      >
        <div className="section-kicker">
          04 / SKILLS & EXPERTISE <span>WHAT I BRING</span>
        </div>

        <div className="section-heading-row">
          <h2>
            A toolkit for
            <br />
            <em>meaningful growth.</em>
          </h2>

          <p>
            A mix of academic marketing grounding, professional commercial
            exposure and capabilities I’m actively developing.
          </p>
        </div>

        <div className="capability-grid">
          {capabilities.map((c) => (
            <article className="capability" key={c.n}>
              <span className="cap-number">{c.n}</span>
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
              <small>{c.level}</small>
              <MoveUpRight size={17} />
            </article>
          ))}
        </div>
      </section>

      <section className="work-section section-pad work-new"       id="work"
      data-reveal>
        <div className="section-kicker">
          05 / SELECTED THINKING <span>IDEAS IN PROGRESS</span>
        </div>

        <div className="section-heading-row">
          <h2>
            Curiosity made
            <br />
            <em>tangible.</em>
          </h2>

          <p>
            These portfolio exercises show how I approach marketing and
            commercial questions. Each is clearly labelled as a concept rather
            than a completed client project.
          </p>
        </div>

        <div className="project-grid">
          {projects.map((p, i) => (
            <article
              className={`project-card project-${i + 1}`}
              key={p.slug}
              data-reveal
            >
              <div className={`project-art project-art-${i + 1}`}>
                <div className="art-top">
                  <span>
                    {p.number} / {p.kind}
                  </span>
                  <ArrowUpRight size={18} />
                </div>

                {i === 0 ? (
                  <div className="art-brand">
                    <div className="art-brand-map">
                      <span>CLEAR</span>
                      <i />
                      <b>POSITION</b>
                      <i />
                      <span>RELEVANT</span>
                    </div>
                    <div className="art-brand-promise">
                      <span>Audience</span>
                      <strong>Needs</strong>
                      <span>Benefit</span>
                    </div>
                  </div>
                ) : i === 1 ? (
                  <div className="art-journey">
                    <div className="journey-stage">
                      <span>01</span><b>Discover</b><i>Attention</i>
                    </div>
                    <i className="journey-arrow">→</i>
                    <div className="journey-stage">
                      <span>02</span><b>Consider</b><i>Relevance</i>
                    </div>
                    <i className="journey-arrow">→</i>
                    <div className="journey-stage">
                      <span>03</span><b>Choose</b><i>Action</i>
                    </div>
                  </div>
                ) : (
                  <div className="art-data">
                    <div className="art-data-heading">
                      <span>Insight board</span>
                      <b>DATA → DECISION</b>
                    </div>
                    <div className="art-data-grid">
                      <div><span>Signal</span><strong>01</strong></div>
                      <div><span>Pattern</span><strong>02</strong></div>
                      <div><span>Action</span><strong>03</strong></div>
                    </div>
                  </div>
                )}

                <small>STRATEGY IN MOTION</small>
              </div>

              <div className="project-info">
                <div className="project-type">
                  {p.type} <span>·</span> {p.status}
                </div>

                <h3>{p.title}</h3>
                <p>{p.summary}</p>

                <Link href={`/work/${p.slug}`} className="inline-link">
                  Explore the thinking <ArrowUpRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        className="education-section section-pad education-new"
        id="education"
      >
        <div className="section-kicker">
          06 / EDUCATION & DEVELOPMENT <span>THE FOUNDATION</span>
        </div>

        <div className="education-card">
          <div>
            <span className="education-index">ACADEMIC FOUNDATION / 01</span>
            <h2>
              Marketing starts
              <br />
              with <em>the why.</em>
            </h2>
          </div>

          <div>
            <p className="education-school">
              North-West University <span>· NWU</span>
            </p>

            <p>
              Marketing-focused academic studies provided the foundation for
              my interest in brands, customers, markets and the role of
              marketing in business.
            </p>

            <a
              className="inline-link"
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Kamohelo's LinkedIn profile in a new tab"
            >
              View my professional profile <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </section>

      <section
        className="contact-section section-pad contact-new"
        id="contact"
      >
        <div className="section-kicker">
          07 / LET’S CONNECT <span>THE NEXT CHAPTER</span>
        </div>

        <div className="contact-layout">
          <div>
            <p className="contact-overline">
              OPEN TO MARKETING & COMMERCIAL OPPORTUNITIES
            </p>

            <h2>
              Let’s create
              <br />
              <em>what’s next.</em>
            </h2>

            <p className="contact-copy">
              I’m interested in opportunities where I can contribute my
              commercial perspective, keep developing my marketing
              capabilities and help brands connect more meaningfully with
              customers.
            </p>

            <div className="hero-actions">
              <a className="button button-light" href={`mailto:${email}`}>
                Email Kamohelo <Mail size={16} />
              </a>

              <a
                className="text-button"
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Connect with Kamohelo on LinkedIn in a new tab"
              >
                Connect on LinkedIn <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <div className="contact-aside">
            <span className="contact-symbol">KM.</span>
            <strong>
              MARKETING THINKING.
              <br />
              COMMERCIAL UNDERSTANDING.
              <br />
              ROOM TO GROW.
            </strong>
            <ContactForm />
            <a href={`mailto:${email}`}>
              {email} <Mail size={15} />
            </a>
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Kamohelo's LinkedIn profile in a new tab"
            >
              LinkedIn profile <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
