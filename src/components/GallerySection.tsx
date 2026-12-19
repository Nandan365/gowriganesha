import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import greenSculpture from '../../photos/IMG_0697.jpg';
import colorfulSculptures from '../../photos/IMG_0713.jpg';
import pinkSculpture from '../../photos/IMG_0698.jpg';
import ganeshaSet from '../../photos/IMG_3653.jpg';
import puppySculpture from '../../photos/2.jpeg';
import eventCrafts from '../../photos/5.jpeg';
import childrenAtWheel from '../../photos/8.jpeg';
import outdoorWorkshop from '../../photos/9.jpeg';
import ganeshaPortrait from '../../photos/A.jpeg';
import clayCharacters from '../../photos/C.jpeg';
import clayBear from '../../photos/IMG_0701.jpg';
import clayIceCream from '../../photos/IMG_0702.jpg';
import clayBee from '../../photos/IMG_0704.jpg';
import clayRabbit from '../../photos/IMG_0705.jpg';
import clayFlowers from '../../photos/IMG_0711.jpg';
import workshopCreations from '../../photos/IMG_1097.jpg';
import handmadeDog from '../../photos/IMG_1098.jpg';
import detailedGanesha from '../../photos/IMG_3081.jpg';
import outdoorClayArt from '../../photos/1.jpeg';
import workshopMoment from '../../photos/6.jpeg';
import finishedPieces from '../../photos/7.jpeg';
import artistAtWork from '../../photos/3.jpeg';
import potteryMakers from '../../Events We Conduct Photos/2.jpeg';
import schoolWorkshopImage from '../../photos/4.jpeg';

const galleryImages = [
  {
    src: greenSculpture,
    alt: 'A small bright green clay character resting in a maker’s hand',
    caption: 'A little character, full of personality',
  },
  {
    src: puppySculpture,
    alt: 'A small handmade clay dog with an orange shirt',
    caption: 'A tiny friend, shaped by hand',
  },
  {
    src: artistAtWork,
    alt: 'Two participants shaping clay together at a workshop',
    caption: 'Learning by making',
  },
  {
    src: clayBear,
    alt: 'A small clay bear made during a workshop',
    caption: 'A bear made with care',
  },
  {
    src: colorfulSculptures,
    alt: 'Colourful handmade clay figures displayed together',
    caption: 'A whole world in clay',
  },
  {
    src: clayFlowers,
    alt: 'Tiny colourful clay flowers arranged on a handmade figure',
    caption: 'A little colour and a lot of care',
  },
  {
    src: outdoorClayArt,
    alt: 'A handmade clay Ganesha sculpture outdoors',
    caption: 'A moment of devotion, made by hand',
  },
  {
    src: ganeshaPortrait,
    alt: 'A detailed clay Ganesha sculpture with traditional decorations',
    caption: 'Tradition, shaped in clay',
  },
  {
    src: pinkSculpture,
    alt: 'A cheerful pink clay sculpture made during a creative session',
    caption: 'Small hands, big ideas',
  },
  {
    src: clayIceCream,
    alt: 'A pink clay ice-cream character made by hand',
    caption: 'A sweet idea in clay',
  },
  {
    src: clayBee,
    alt: 'A tiny bee sculpture made from clay',
    caption: 'A little buzz of creativity',
  },
  {
    src: clayRabbit,
    alt: 'A pink clay rabbit made during a creative session',
    caption: 'A curious little rabbit',
  },
  {
    src: workshopMoment,
    alt: 'Participants gathered around a pottery wheel during a live event',
    caption: 'Making memories together',
  },
  {
    src: workshopCreations,
    alt: 'A table covered with clay creations made by workshop participants',
    caption: 'Every maker brings a new idea',
  },
  {
    src: ganeshaSet,
    alt: 'A detailed clay Ganesha sculpture with two smaller figures',
    caption: 'Tradition shaped in clay',
  },
  {
    src: finishedPieces,
    alt: 'A collection of handmade clay pots and figurines',
    caption: 'Every piece tells its own story',
  },
  {
    src: clayCharacters,
    alt: 'Colourful miniature clay characters arranged together',
    caption: 'A whole table of imagination',
  },
  {
    src: childrenAtWheel,
    alt: 'A pottery artist guiding children at the wheel',
    caption: 'A closer look at the wheel',
  },
  {
    src: potteryMakers,
    alt: 'Workshop participants displaying the pottery they made',
    caption: 'Proud of what we made',
  },
  {
    src: eventCrafts,
    alt: 'Participants making clay crafts at a colourful outdoor event',
    caption: 'Making in good company',
  },
  {
    src: outdoorWorkshop,
    alt: 'Participants taking part in a clay activity at an outdoor gathering',
    caption: 'Creativity under the open sky',
  },
  {
    src: schoolWorkshopImage,
    alt: 'Children and families making clay pieces at an outdoor workshop',
    caption: 'Gather, make and share',
  },
  {
    src: detailedGanesha,
    alt: 'A detailed hand-shaped clay Ganesha sculpture',
    caption: 'A little detail makes a big difference',
  },
  {
    src: handmadeDog,
    alt: 'A handmade orange and white clay dog held in a maker’s hand',
    caption: 'Made small, loved big',
  },
];

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return undefined;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveIndex(null);
      if (event.key === 'ArrowRight') {
        setActiveIndex((index) => (index === null ? null : (index + 1) % galleryImages.length));
      }
      if (event.key === 'ArrowLeft') {
        setActiveIndex((index) => (
          index === null ? null : (index - 1 + galleryImages.length) % galleryImages.length
        ));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  const activeImage = activeIndex === null ? null : galleryImages[activeIndex];

  return (
    <section id="gallery" className="gallery-section section-space">
      <div className="section-container">
        <div className="gallery-heading">
          <div>
            <p className="eyebrow">Little works, lovely memories</p>
            <h2 className="section-title">A gallery of <em>good clay days.</em></h2>
          </div>
          <p className="section-intro">
            Every piece starts with a curious hand. Here are a few moments from the people who
            made them.
          </p>
        </div>

        <div className="gallery-grid">
          {galleryImages.map((image, index) => (
            <figure className="gallery-card" key={image.caption}>
              <button
                type="button"
                className="gallery-image-button"
                onClick={() => setActiveIndex(index)}
                aria-label={`View larger image: ${image.caption}`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  decoding="async"
                />
              </button>
              <figcaption>{image.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      {activeImage && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.caption}
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveIndex(null);
          }}
        >
          <button
            type="button"
            className="lightbox-close"
            aria-label="Close image"
            onClick={() => setActiveIndex(null)}
          >
            <X size={24} />
          </button>
          <button
            type="button"
            className="lightbox-arrow lightbox-previous"
            aria-label="Previous image"
            onClick={() => setActiveIndex((index) => (
              index === null ? null : (index - 1 + galleryImages.length) % galleryImages.length
            ))}
          >
            <ArrowLeft size={22} />
          </button>
          <figure className="lightbox-figure">
            <img src={activeImage.src} alt={activeImage.alt} />
            <figcaption>{activeImage.caption}</figcaption>
          </figure>
          <button
            type="button"
            className="lightbox-arrow lightbox-next"
            aria-label="Next image"
            onClick={() => setActiveIndex((index) => (
              index === null ? null : (index + 1) % galleryImages.length
            ))}
          >
            <ArrowRight size={22} />
          </button>
        </div>
      )}
    </section>
  );
}
