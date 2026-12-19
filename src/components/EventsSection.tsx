import { ArrowUpRight } from 'lucide-react';
import celebrationImage from '../../Events We Conduct Photos/1.jpeg';
import schoolImage from '../../photos/4.jpeg';
import teamImage from '../../photos/3.jpeg';

const experiences = [
  {
    number: '01',
    eyebrow: 'For the big little days',
    title: 'Celebrations',
    description: 'Add a hands-on clay activity to birthdays, family gatherings and festive occasions.',
    image: celebrationImage,
    alt: 'A family celebrating together at a clay art event',
  },
  {
    number: '02',
    eyebrow: 'For curious young hands',
    title: 'Schools & kids',
    description: 'A playful way for children to explore shapes, stories and making things by hand.',
    image: schoolImage,
    alt: 'Children and families making clay pieces at an outdoor workshop',
  },
  {
    number: '03',
    eyebrow: 'For teams that make things happen',
    title: 'Workplaces & groups',
    description: 'Bring people together with a relaxed, creative team session they can take part in.',
    image: teamImage,
    alt: 'An artist guiding a participant through a clay activity',
  },
];

export function EventsSection() {
  return (
    <section id="events" className="experiences-section section-space">
      <div className="section-container">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">Gather around the clay</p>
            <h2 className="section-title">Good things happen<br /><em>when hands get busy.</em></h2>
          </div>
          <p className="section-intro">
            We bring the materials and gentle guidance. You bring the people and the occasion.
            Together, you make the memory.
          </p>
        </div>

        <div className="experience-grid">
          {experiences.map((experience) => (
            <article className="experience-card" key={experience.number}>
              <div className="experience-image">
                <img
                  src={experience.image}
                  alt={experience.alt}
                  loading="lazy"
                  decoding="async"
                />
                <span className="experience-number">{experience.number}</span>
              </div>
              <div className="experience-copy">
                <p className="eyebrow">{experience.eyebrow}</p>
                <h3>{experience.title}</h3>
                <p>{experience.description}</p>
                <a
                  className="experience-link"
                  href="https://wa.me/919916607655"
                  aria-label={`Ask about ${experience.title.toLowerCase()} workshops on WhatsApp`}
                >
                  Ask us about it <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
