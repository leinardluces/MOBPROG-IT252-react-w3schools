import { useState } from 'react';
import { useTheme } from './ThemeContext';
import Modal from './Modal';

function ProjectCard({ title, description, details }) {
  const { theme } = useTheme();
  const [open, setOpen] = useState(false);

  const isDark = theme === 'dark';

  return (
    <div
      style={{
        border: '1px solid gray',
        borderRadius: '8px',
        padding: '1rem',
        margin: '1rem',
        background: isDark ? '#222' : '#fff',
        color: isDark ? '#fff' : '#000',
      }}
    >
      <h3>{title}</h3>
      <p>{description}</p>
      <button onClick={() => setOpen(true)}>View details</button>

      <Modal isOpen={open} onClose={() => setOpen(false)} title={title}>
        <p>{details}</p>
      </Modal>
    </div>
  );
}

export default ProjectCard;
