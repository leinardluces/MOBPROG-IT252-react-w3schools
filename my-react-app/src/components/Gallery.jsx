import { useCallback, useState } from 'react';
import Modal from './Modal';

const media = import.meta.env.BASE_URL + 'portfolio/';
const photos = [
  { file: 'carousel-1.jpg', caption: 'A family birthday celebration', focus: 'center 45%' },
  { file: 'carousel-2.jpg', caption: 'With classmates at Asia Pacific College' },
  { file: 'photo-04.jpg', caption: 'With classmates at Asia Pacific College 2' },
  { file: 'batangas-padre-pio.jpg', caption: 'Padre Pio Shrine, Batangas' },
];

function Photo({ photo, position, onOpen }) {
  return (
    <button type="button" className={'slide is-' + position} onClick={onOpen}
      tabIndex={position === 'active' ? 0 : -1} aria-label={'Enlarge photo: ' + photo.caption}>
      <img src={media + photo.file} alt={photo.caption} style={{ objectPosition: photo.focus }} />
    </button>
  );
}

export default function Gallery() {
  const [activeFile, setActiveFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const active = Math.max(0, photos.findIndex(photo => photo.file === activeFile));
  const closePreview = useCallback(() => setPreview(null), []);

  function move(direction) {
    const next = (active + direction + photos.length) % photos.length;
    setActiveFile(photos[next].file);
  }

  function handleArrow(event) {
    if (!preview && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    }
  }

  return (
    <section className="gallery container" aria-labelledby="gallery-heading" onKeyDown={handleArrow}>
      <h2 id="gallery-heading" className="section-title display">Gallery</h2>
      <div className="carousel-track">
        {photos.map((photo, index) => {
          const offset = (index - active + photos.length) % photos.length;
          let position = 'hidden';
          if (offset === 0) position = 'active';
          else if (offset === 1) position = 'next';
          else if (offset === photos.length - 1) position = 'prev';

          return <Photo key={photo.file} photo={photo} position={position}
            onOpen={() => { setActiveFile(photo.file); setPreview(photo); }} />;
        })}
      </div>
      <p className="photo-caption" aria-live="polite">{photos[active].caption}</p>
      <div className="carousel-controls">
        <button type="button" className="round-btn" onClick={() => move(-1)} aria-label="Previous photo">←</button>
        <div className="dots">
          {photos.map((photo, index) => (
            <button key={photo.file} type="button" className="dot" aria-current={index === active}
              aria-label={'Show photo: ' + photo.caption} onClick={() => setActiveFile(photo.file)}><span /></button>
          ))}
        </div>
        <button type="button" className="round-btn" onClick={() => move(1)} aria-label="Next photo">→</button>
      </div>
      {preview && (
        <Modal title={preview.caption} onClose={closePreview}>
          <img className="preview-image" src={media + preview.file} alt={preview.caption} />
        </Modal>
      )}
    </section>
  );
}
