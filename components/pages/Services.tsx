import './services.css';

const services = [
  {
    title: 'Architecture',
    description:
      'Homes and buildings shaped by your life, the climate, and the character of the site.',
  },
  {
    title: 'Interior Design',
    description: 'Thoughtful interiors shaped through materials, light, furniture, and daily life.',
  },
  {
    title: 'Landscape Design',
    description: 'Gardens and outdoor spaces that connect architecture with its natural setting.',
  },
];

export default function Services() {
  return (
    <main id="main" className="services-page">
      <section className="page-heading services-heading">
        <span className="eyebrow reveal">{'Services'}</span>
        <h1 className="reveal">{'Architecture, Interior and Landscape Design'}</h1>
        <p className="reveal">{'Thoughtful spaces designed with clarity, context, and care.'}</p>
      </section>

      <section className="service-list section-pad" aria-label="Design services">
        {services.map((service, index) => (
          <article className="service-row reveal" key={service.title}>
            <span className="eyebrow">{String(index + 1).padStart(2, '0')}</span>
            <h2>{service.title}</h2>
            <p>{service.description}</p>
          </article>
        ))}
      </section>

      <div className="services-contact section-pad">
        <a
          className="text-link"
          href="https://wa.me/918921533894"
          target="_blank"
          rel="noopener noreferrer"
        >
          {'Discuss your project ↗︎'}
        </a>
      </div>
    </main>
  );
}
