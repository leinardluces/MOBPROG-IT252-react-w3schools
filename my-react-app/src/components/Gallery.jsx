import { useCallback, useState } from 'react';
import Modal from './Modal';

const media = import.meta.env.BASE_URL + 'portfolio/';
const photos = [
  { file: 'profile-pic.jpg', caption: 'Profile picture' },
  { file: 'carousel-1.jpg', caption: 'A family birthday celebration' },
  { file: 'carousel-2.jpg', caption: 'With classmates at Asia Pacific College' },
  { file: 'carousel-3.jpg', caption: 'An evening out with friends' },
];

function Photo({ photo, position, onOpen }) {
  return (
    <button type="button" className={'slide is-' + position} onClick={onOpen}
      tabIndex={position === 'active' ? 0 : -1} aria-label={'Enlarge photo: ' + photo.caption}>
      <img src={media + photo.file} alt={photo.caption} />
    </button>
  );
}

export default function Gallery() {
  const [active, setActive] = useState(0);
  const [preview, setPreview] = useState(null);
  const closePreview = useCallback(() => setPreview(null), []);

  function move(direction) {
    setActive(index => (index + direction + photos.length) % photos.length);
  }

  function handleArrow(event) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    }
  }

  return (
    <section className="gallery container" aria-labelledby="gallery-heading" onKeyDown={handleArrow}>
      <h2 id="gallery-heading" className="section-title display">Gallery</h2>
      <div className="carousel-track">
        {photos.map((photo, index) => (
          <Photo key={photo.file} photo={photo} position={['active', 'next', 'hidden', 'prev'][(index - active + photos.length) % photos.length]}
            onOpen={() => { setActive(index); setPreview(photo); }} />
        ))}
      </div>
      <p className="photo-caption" aria-live="polite">{photos[active].caption}</p>
      <div className="carousel-controls">
        <button type="button" className="round-btn" onClick={() => move(-1)} aria-label="Previous photo">←</button>
        <div className="dots">
          {photos.map((photo, index) => (
            <button key={photo.file} type="button" className="dot" aria-current={index === active}
              aria-label={'Show photo: ' + photo.caption} onClick={() => setActive(index)}><span /></button>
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
