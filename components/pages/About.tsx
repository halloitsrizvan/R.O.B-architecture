import Image from 'next/image';
import studioImage from '../../public/assets/about-image.png';
import philosophyPortrait from '../../public/assets/studio-portrait.png';

export default function About() {
  return (
    <main id="main">
      <section className="page-heading">
        <span className="eyebrow reveal">{'ROB Arch Studio / Kannur, Kerala'}</span>
        <h1 className="reveal">
          {'Art, nature,'}
          <br />
          {'and everyday life.'}
        </h1>
        <p className="reveal">
          {
            'ROB Arch Studio is a unique architectural firm based in Kannur, Kerala, specializing in residential, commercial, and interior design. Our design approach focuses on creating an emotional connection between people and nature through architecture, transforming spaces into timeless works of art that inspire, connect, and enrich everyday living.'
          }
        </p>
      </section>
      <Image
        className="wide-image reveal"
        src={studioImage}
        sizes="100vw"
        loading="lazy"
        alt="A considered balance of built form and nature"
      />
      <section className="editorial section-pad">
        <div className="philosophy-profile reveal">
          <span className="eyebrow">{'Our philosophy'}</span>
          <Image
            className="philosophy-architecture"
            src={philosophyPortrait}
            sizes="(max-width: 800px) 100vw, 33vw"
            loading="lazy"
            alt="Robin Joseph, founder and principal designer of ROBARCH STUDIO"
          />
        </div>
        <div className="philosophy-copy reveal">
          <h2>
            {'Shaping spaces.'}
            <br />
            {'Connecting people.'}
          </h2>
          <p>
            {
              'At ROB Architectural Studio, we see architecture as an art of shaping spaces, connecting people, and embracing nature.'
            }
          </p>
          <p>
            {
              'We create distinctive designs inspired by people, places, and the way we live. Every project is a unique expression of creativity, context, and purpose.'
            }
          </p>
          <p className="founder-summary">
            <span>
              {
                'Founded by Robin Joseph, ROB STUDIO brings seven years of experience in architecture and interiors. His approach connects people and nature through thoughtful, functional, and sustainable design.'
              }
            </span>
          </p>
        </div>
      </section>
      <section className="about-vision section-pad">
        <div className="vision-marker reveal">
          <span className="eyebrow">{'Our vision'}</span>
          <div className="vision-eye" aria-hidden="true">
            <svg viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <radialGradient id="vision-iris" cx="0" cy="0" r="1">
                  <stop offset="0" stopColor="#f3f2e9" />
                  <stop offset=".45" stopColor="#a9b69c" />
                  <stop offset="1" stopColor="#273229" />
                </radialGradient>
                <clipPath id="vision-eye-clip">
                  <path d="M28 90C62 42 105 24 160 24s98 18 132 66c-34 48-77 66-132 66S62 138 28 90Z" />
                </clipPath>
              </defs>
              <path
                className="vision-eye-glow"
                d="M28 90C62 42 105 24 160 24s98 18 132 66c-34 48-77 66-132 66S62 138 28 90Z"
                fill="#dce4b4"
              />
              <g className="vision-eye-core">
                <path
                  className="vision-eye-outline"
                  d="M28 90C62 42 105 24 160 24s98 18 132 66c-34 48-77 66-132 66S62 138 28 90Z"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <g className="vision-iris">
                  <circle cx="160" cy="90" r="48" stroke="currentColor" strokeOpacity=".28" />
                  <circle
                    cx="160"
                    cy="90"
                    r="38"
                    fill="url(#vision-iris)"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <circle
                    className="vision-iris-orbit"
                    cx="160"
                    cy="90"
                    r="31"
                    stroke="#f3f2e9"
                    strokeOpacity=".55"
                    strokeDasharray="2 7"
                  />
                </g>
                <g className="vision-pupil">
                  <circle cx="160" cy="90" r="14" fill="#171916" />
                  <circle cx="154" cy="84" r="4" fill="#fff" fillOpacity=".9" />
                </g>
                <rect
                  className="vision-eye-scan"
                  x="72"
                  y="18"
                  width="30"
                  height="145"
                  fill="#fff"
                  fillOpacity=".16"
                  clipPath="url(#vision-eye-clip)"
                />
              </g>
              <path
                d="M160 8V18M160 162V172M8 90H18M302 90H312"
                stroke="currentColor"
                strokeOpacity=".35"
              />
            </svg>
          </div>
        </div>
        <div className="about-vision-copy reveal">
          <h2>
            {'Beyond buildings.'}
            <br />
            {'Timeless spaces.'}
          </h2>
          <p>
            {
              'To create meaningful architecture that goes beyond buildings, blending art, nature, and human experiences into timeless spaces that inspire and enrich lives.'
            }
          </p>
          <p>
            {
              'We don’t just design spaces. We create experiences that feel meaningful, timeless, and alive.'
            }
          </p>
        </div>
      </section>
      <section className="process section-pad">
        <span className="eyebrow">{'Our approach'}</span>
        <div className="process-grid">
          <article className="reveal">
            <span className="eyebrow">{'01'}</span>
            <h3>{'Observe'}</h3>
            <p>{'Listening to you. Understanding the site, its light, and the life around it.'}</p>
          </article>
          <article className="reveal">
            <span className="eyebrow">{'02'}</span>
            <h3>{'Explore'}</h3>
            <p>{'Turning ideas into spatial possibilities through sketches and dialogue.'}</p>
          </article>
          <article className="reveal">
            <span className="eyebrow">{'03'}</span>
            <h3>{'Refine'}</h3>
            <p>
              {'Resolving proportions, materials, and the details that make a place feel right.'}
            </p>
          </article>
          <article className="reveal">
            <span className="eyebrow">{'04'}</span>
            <h3>{'Realise'}</h3>
            <p>{'Bringing the vision together with care, from drawing to built form.'}</p>
          </article>
        </div>
      </section>
      <section className="project-cta section-pad">
        <div>
          <span className="eyebrow">{'Work with our studio'}</span>
          <h2>
            {"Let's shape "}
            {'your vision.'}
          </h2>
        </div>
        <a
          className="cta "
          href="https://wa.me/918921533894"
          target="_blank"
          rel="noopener noreferrer"
        >
          {'Start a project'}
          <span aria-hidden="true">{'↗'}</span>
        </a>
      </section>
    </main>
  );
}
