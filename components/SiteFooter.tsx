export default function SiteFooter() {
  return (
    <footer>
      <div className="footer-top">
        <a className="footer-name" href="/">
          <img src="/logo-white.png" alt="R.O.B" />
          <span>{'ARCHITECTURAL STUDIO'}</span>
        </a>
        <div>
          <span className="eyebrow">{'Visit the studio'}</span>
          <p>
            {'Peravoor, Kannur, Kerala'}
            <br />
            {'India, 670673'}
          </p>
        </div>
        <div>
          <span className="eyebrow">{'New inquiries'}</span>
          <div className="footer-contact-links">
            <a href="mailto:robarchstudio@gmail.com">{'robarchstudio@gmail.com ↗'}</a>
            <a href="https://wa.me/918921533894" target="_blank" rel="noopener noreferrer">
              {'+91 89215 33894 ↗'}
            </a>
          </div>
        </div>
        <div>
          <span className="eyebrow">{'Follow us'}</span>
          <nav className="footer-socials" aria-label="Social media">
            <a
              href="https://www.instagram.com/r.o.b_studio/"
              target="_blank"
              rel="noopener noreferrer"
            >
              {'Instagram ↗'}
            </a>
            <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer">
              {'Facebook ↗'}
            </a>
            <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer">
              {'YouTube ↗'}
            </a>
          </nav>
        </div>
      </div>
      <div className="footer-bottom">
        <span>{'© 2026 R.O.B Architectural Studio'}</span>
        <span>{'Art + Architecture · Interior + Landscape'}</span>
        <a href="#top">{'Back to top ↑'}</a>
      </div>
    </footer>
  );
}
