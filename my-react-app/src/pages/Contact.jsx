import ContactForm from '../components/ContactForm';

export default function Contact() {
  return (
    <main id="main-content" className="contact container">
      <h1 className="page-title display">Let’s connect</h1>
      <div className="contact-grid">
        <section className="contact-info card">
          <h2 className="display">Get in touch</h2>
          <dl>
            <div><dt className="display">Email</dt><dd><a href="mailto:lbluces@student.apc.edu.ph">lbluces@student.apc.edu.ph</a></dd></div>
            <div><dt className="display">LinkedIn</dt><dd><a href="https://www.linkedin.com/in/leinard-luces-590680378/">Leinard Luces</a></dd></div>
            <div><dt className="display">GitHub</dt><dd><a href="https://github.com/leinardluces">@leinardluces</a></dd></div>
            <div><dt className="display">School</dt><dd>Asia Pacific College</dd></div>
          </dl>
        </section>
        <section className="contact-form-card card" aria-labelledby="guestbook-heading">
          <h2 id="guestbook-heading" className="display">Guestbook</h2>
          <ContactForm />
        </section>
      </div>
    </main>
  );
}
