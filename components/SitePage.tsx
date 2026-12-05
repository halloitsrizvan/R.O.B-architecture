import type { PageSlug } from '../data/pages';
import type { ReactNode } from 'react';
import { pages } from '../data/pages';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import WhatsApp from './WhatsApp';
import Intro from './Intro';
import PageContent from './PageContent';
import SiteRuntime from './SiteRuntime';
import { pageSchema } from '../lib/metadata';

export default function SitePage({
  slug,
  content,
  structuredData,
}: {
  slug: PageSlug;
  content?: ReactNode;
  structuredData?: string;
}) {
  return (
    <>
      {slug === '' && <Intro />}
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      {slug === '' && (
        <aside className="home-topbar" aria-label="Studio information">
          <a className="home-topbar-brand" href="/" aria-label="R.O.B home">
            R.O.B ARCHITECTURAL STUDIO
          </a>
          <div className="home-topbar-details">
            <nav className="home-topbar-socials" aria-label="Social media">
              <a
                href="https://www.instagram.com/r.o.b_studio/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M14 22v-8h2.8l.4-3H14V9.1c0-.9.3-1.6 1.7-1.6h1.7V4.8c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H8v3h2.7v8H14Z" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M22 12c0 2.2-.2 3.8-.5 4.8-.2.7-.8 1.3-1.5 1.5-1.3.4-4.3.5-8 .5s-6.7-.1-8-.5a2.5 2.5 0 0 1-1.5-1.5C2.2 15.8 2 14.2 2 12s.2-3.8.5-4.8c.2-.7.8-1.3 1.5-1.5 1.3-.4 4.3-.5 8-.5s6.7.1 8 .5c.7.2 1.3.8 1.5 1.5.3 1 .5 2.6.5 4.8Zm-12.5 3.5 6-3.5-6-3.5v7Z" />
                </svg>
              </a>
            </nav>
          </div>
        </aside>
      )}
      <SiteHeader slug={slug} />
      {content ?? <PageContent name={pages[slug].component} />}
      <SiteFooter />
      <WhatsApp />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData ?? pageSchema(slug) }}
      />
      <SiteRuntime key={slug} bodyClass={pages[slug].bodyClass} />
    </>
  );
}
