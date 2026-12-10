import { forwardRef, useRef, useState } from 'react';

const NameInput = forwardRef(function NameInput({ value, onChange, disabled }, ref) {
  return <input id="guest-name" name="name" ref={ref} value={value} onChange={onChange} disabled={disabled} required={!disabled} maxLength={80} />;
});

const empty = { name: '', message: '', topic: '', visit: 'first', anonymous: false };

export default function ContactForm() {
  const [fields, setFields] = useState(empty);
  const [submitted, setSubmitted] = useState(false);
  const nameRef = useRef(null);

  function update({ target }) {
    const { name, value, checked, type } = target;
    setFields(previous => ({ ...previous, [name]: type === 'checkbox' ? checked : value }));
    setSubmitted(false);
  }

  function submit(event) {
    event.preventDefault();
    const name = fields.anonymous ? '' : fields.name.trim();
    window.alert((name ? 'Thanks, ' + name + '!' : 'Thanks for your comment!') + ' Your response was not saved.');
    setFields(empty);
    setSubmitted(true);
    nameRef.current?.focus();
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="form-row">
        <div className="field">
          <label className="display" htmlFor="guest-name">Display name</label>
          <NameInput ref={nameRef} value={fields.anonymous ? '' : fields.name} onChange={update} disabled={fields.anonymous} />
        </div>
        <div className="field">
          <label className="display" htmlFor="topic">Topic</label>
          <select id="topic" name="topic" value={fields.topic} onChange={update} required>
            <option value="">Choose a topic</option>
            <option value="profile">Profile</option>
            <option value="projects">Projects</option>
            <option value="gallery">Gallery</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>
      <label><input type="checkbox" name="anonymous" checked={fields.anonymous} onChange={update} /> Comment anonymously</label>
      <fieldset>
        <legend className="display">Have you visited before?</legend>
        <label><input type="radio" name="visit" value="first" checked={fields.visit === 'first'} onChange={update} /> First visit</label>
        <label><input type="radio" name="visit" value="returning" checked={fields.visit === 'returning'} onChange={update} /> Returning visitor</label>
      </fieldset>
      <div className="field">
        <label className="display" htmlFor="guest-message">Comment</label>
        <textarea id="guest-message" name="message" value={fields.message} onChange={update} required maxLength={600} />
      </div>
      <button type="submit" className="btn display">Submit comment</button>
      <div role="status">{submitted && 'Thanks for your comment.'}</div>
    </form>
  );
}
