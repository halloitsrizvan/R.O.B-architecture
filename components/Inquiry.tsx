export default function Inquiry() {
  return (
    <section className="inquiry reveal">
      <span className="eyebrow">{'A conversation is where it begins'}</span>
      <a
        className="inquiry-title"
        href="https://wa.me/918921533894"
        target="_blank"
        rel="noopener noreferrer"
      >
        {'Let’s make room'}
        <br />
        {'for '}
        {'something meaningful.'}
        <span className="inquiry-arrow">{'↗︎'}</span>
      </a>
      <a
        className="cta "
        href="https://wa.me/918921533894"
        target="_blank"
        rel="noopener noreferrer"
      >
        {'Start a project'}
        <span aria-hidden="true">{'↗︎'}</span>
      </a>
    </section>
  );
}
