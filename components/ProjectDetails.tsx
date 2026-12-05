import { Fragment } from 'react';
import PortfolioImage from './PortfolioImage';
import type { ProjectDetailsData, ProjectImage } from '../data/projects';

function formatOverview(project: ProjectDetailsData) {
  const lines = project.description
    .replace(/\s+(?=📍|🏡|📐|👨‍👩‍👧‍👦|Design by)/gu, '\n')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  const embeddedFacts: ProjectDetailsData['facts'] = [];
  const paragraphs: string[] = [];

  for (const line of lines) {
    if (line.startsWith('📍')) {
      embeddedFacts.push({ label: 'Location', value: line.replace(/^📍\s*/u, '') });
    } else if (line.startsWith('🏡')) {
      embeddedFacts.push({ label: 'Project type', value: line.replace(/^🏡\s*/u, '') });
    } else if (line.startsWith('📐')) {
      embeddedFacts.push({ label: 'Area', value: line.replace(/^📐\s*/u, '') });
    } else if (line.startsWith('👨‍👩‍👧‍👦')) {
      embeddedFacts.push({
        label: 'Client',
        value: line.replace(/^👨‍👩‍👧‍👦\s*(?:Client:\s*)?/u, ''),
      });
    } else if (/^Design by\s*/i.test(line)) {
      continue;
    } else {
      paragraphs.push(line);
    }
  }

  const seen = new Set<string>();
  const facts = [...embeddedFacts, ...project.facts].filter((fact) => {
    if (fact.label.toLowerCase() === 'design') return false;
    const key = `${fact.label.toLowerCase()}:${fact.value.toLowerCase()}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  return { paragraphs, facts };
}

function ProjectFigure({
  image,
  index,
  total,
  title,
}: {
  image: ProjectImage;
  index: number;
  total: number;
  title: string;
}) {
  return (
    <figure
      id={index === 1 ? 'project-details-views' : undefined}
      className="project-detail-figure reveal"
    >
      <PortfolioImage
        image={image}
        sizes={index === 0 ? '90vw' : '(max-width: 600px) 90vw, 45vw'}
        eager={index === 0}
      />
      <figcaption>
        <span>{title}</span>
        <span>
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </figcaption>
    </figure>
  );
}

export default function ProjectDetails({ project }: { project: ProjectDetailsData }) {
  const overview = formatOverview(project);
  return (
    <main id="main">
      <section className="project-detail-heading section-pad">
        <a className="text-link" href="/projects">
          &larr; All projects
        </a>
        <div className="project-detail-title">
          <span className="eyebrow reveal">{project.label}</span>
          <h1 className="reveal">{project.title}</h1>
        </div>
      </section>
      <section
        className="project-detail-gallery section-pad"
        aria-label={`${project.title} image gallery`}
      >
        {project.images.map((image, index) => (
          <Fragment key={image.src}>
            <ProjectFigure
              image={image}
              index={index}
              total={project.images.length}
              title={project.title}
            />
            {index === 0 && (
              <aside className="project-lead-note reveal">
                <div className="project-overview-heading">
                  <span className="eyebrow">Project overview</span>
                  <h2>A closer look.</h2>
                </div>
                <div className="project-overview-copy">
                  {overview.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                {overview.facts.length > 0 && (
                  <div className="project-overview-details">
                    <span className="eyebrow">Project details</span>
                    <dl>
                      {overview.facts.map((fact) => (
                        <div key={`${fact.label}-${fact.value}`}>
                          <dt>{fact.label}</dt>
                          <dd>{fact.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}
                <a
                  className="cta"
                  href={project.inquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Discuss a similar project <span aria-hidden="true">&#8599;</span>
                </a>
              </aside>
            )}
          </Fragment>
        ))}
      </section>
      <nav className="project-detail-navigation section-pad" aria-label="Browse projects">
        <a href={project.previous.href}>
          <span className="eyebrow">&larr; Previous project</span>
          <span>{project.previous.title}</span>
        </a>
        <a href={project.next.href}>
          <span className="eyebrow">Next project &rarr;</span>
          <span>{project.next.title}</span>
        </a>
      </nav>
    </main>
  );
}
