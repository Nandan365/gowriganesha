import { useEffect, useState } from 'react';

interface Video {
  id: number;
  title: string;
  src: string;
}

export function VideoSection() {
  const [videos, setVideos] = useState<Video[]>([]);

  useEffect(() => {
    const modules = import.meta.glob('../../videos/**/*.{mp4,webm,mov}', { eager: true });
    const videoList = Object.entries(modules)
      .map(([path, module], index) => ({
        id: index + 1,
        title: path.split('/').pop()?.replace(/\.[^.]+$/, '') || `Workshop ${index + 1}`,
        src: (module as { default: string }).default,
      }));
    setVideos(videoList);
  }, []);

  if (videos.length === 0) return null;

  return (
    <section id="videos" className="video-section section-space">
      <div className="section-container">
        <div className="gallery-heading">
          <div>
            <p className="eyebrow">A little peek behind the scenes</p>
            <h2 className="section-title">Clay days, <em>in motion.</em></h2>
          </div>
          <p className="section-intro">
            A few real moments from the workshops, shared just as they happened.
          </p>
        </div>

        <div className="video-grid">
          {videos.map((video) => (
            <figure className="video-card" key={video.id}>
              <div className="video-frame">
                <video
                  src={video.src}
                  className="video-player"
                  controls
                  muted
                  playsInline
                  preload="metadata"
                  aria-label={video.title.replace(/[-_]/g, ' ')}
                />
              </div>
              <figcaption>{video.title.replace(/[-_]/g, ' ')}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
