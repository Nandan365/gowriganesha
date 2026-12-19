import { ArrowUpRight, Hand, Heart, Sparkles } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Heart,
    title: 'Tell us about your day',
    description: 'Share the occasion, age group and kind of gathering you have in mind.',
  },
  {
    number: '02',
    icon: Hand,
    title: 'We bring the clay',
    description: 'We arrive with the materials and guide everyone through a hands-on activity.',
  },
  {
    number: '03',
    icon: Sparkles,
    title: 'Make something yours',
    description: 'Enjoy the process, make a keepsake and take home a moment you shaped yourself.',
  },
];

export function WhyChooseSection() {
  return (
    <section className="process-section section-space">
      <div className="section-container">
        <div className="process-heading">
          <p className="eyebrow">Easy to plan, lovely to remember</p>
          <h2 className="section-title">From first hello<br /><em>to hands full of clay.</em></h2>
          <p>
            A thoughtful little workshop can fit right into your event. We’ll help make the
            planning simple and the making memorable.
          </p>
          <a className="button button-light" href="https://wa.me/919916607655">
            Start a conversation <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>

        <div className="process-steps">
          {steps.map((step) => {
            const StepIcon = step.icon;
            return (
              <article className="process-step" key={step.number}>
                <div className="process-step-top">
                  <span>{step.number}</span>
                  <StepIcon size={22} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
