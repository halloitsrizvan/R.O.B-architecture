import ContactForm from '../ContactForm';
export default function Contact() {
  return (
    <main id="main">
      <section className="page-heading">
        <span className="eyebrow reveal">{'Start a Conversation'}</span>
        <h1 className="reveal">{'Contact R.O.B Architectural Studio'}</h1>
      </section>
      <section className="contact-grid section-pad">
        <div className="contact-info reveal">
          <span className="eyebrow">{'Find us'}</span>
          <p>
            {'R.O.B Architectural Studio'}
            <br />
            {'Kannur, Kerala'}
            <br />
            {'India, 670673'}
          </p>
          <span className="eyebrow">{'Write to us'}</span>
          <a href="mailto:robarchstudio@gmail.com">{'robarchstudio@gmail.com ↗︎'}</a>
          <br />
          <a href="https://wa.me/918921533894" target="_blank" rel="noopener noreferrer">
            {'+91 89215 33894 ↗︎'}
          </a>
          <p className="contact-note">{'Architecture · Interiors · Landscape'}</p>
        </div>
        <ContactForm />
      </section>
    </main>
  );
}
