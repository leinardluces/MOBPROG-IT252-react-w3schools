import { useRef, useState } from 'react';

const INITIAL = {
  name: '',
  email: '',
  topic: 'general',
  reply: 'email',
  subscribe: false,
};

function ContactForm() {
  const [form, setForm] = useState(INITIAL);
  const [error, setError] = useState('');
  const [submittedName, setSubmittedName] = useState('');

  const nameRef = useRef(null);
  const messageRef = useRef(null);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim()) {
      setError('Please enter your name and email.');
      nameRef.current.focus();
      return;
    }

    const message = messageRef.current.value.trim();
    if (!message) {
      setError('Please write a message.');
      messageRef.current.focus();
      return;
    }

    console.log('Contact form submitted:', { ...form, message });
    setSubmittedName(form.name);
    setError('');
    setForm(INITIAL);
    messageRef.current.value = '';
    nameRef.current.focus();
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <h3 className="card-title">Send a Message</h3>

      <div className="form-field">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          type="text"
          ref={nameRef}
          value={form.name}
          onChange={handleChange}
        />
      </div>

      <div className="form-field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
        />
      </div>

      <div className="form-field">
        <label htmlFor="topic">Topic</label>
        <select id="topic" name="topic" value={form.topic} onChange={handleChange}>
          <option value="general">General question</option>
          <option value="project">Project inquiry</option>
          <option value="collab">Collaboration</option>
        </select>
      </div>

      <fieldset className="form-field">
        <legend>Reply by</legend>
        <label className="inline">
          <input
            type="radio"
            name="reply"
            value="email"
            checked={form.reply === 'email'}
            onChange={handleChange}
          />
          Email
        </label>
        <label className="inline">
          <input
            type="radio"
            name="reply"
            value="phone"
            checked={form.reply === 'phone'}
            onChange={handleChange}
          />
          Phone
        </label>
      </fieldset>

      <div className="form-field">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows="4" ref={messageRef} defaultValue="" />
      </div>

      <label className="inline">
        <input
          type="checkbox"
          name="subscribe"
          checked={form.subscribe}
          onChange={handleChange}
        />
        Notify me about new projects
      </label>

      {error && <p className="form-error" role="alert">{error}</p>}
      {submittedName && (
        <p className="form-success" role="status">
          Thanks, {submittedName}! Your message was submitted (demo form, nothing is sent).
        </p>
      )}

      <button type="submit" className="btn btn-green form-submit">
        Send
      </button>
    </form>
  );
}

export default ContactForm;
