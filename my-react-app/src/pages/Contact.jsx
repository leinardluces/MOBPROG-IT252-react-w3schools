import ContactForm from '../components/ContactForm';

const CONTACT = [
  { label: 'Mobile number', value: '09150562980' },
  { label: 'Address', value: '171 - X 22ND ave. East Rembo, Taguig City' },
  { label: 'Email', value: 'lbluces@student.apc.edu.ph' },
];

function Contact() {
  return (
    <main className="page contact-page">
      <div className="contact-stack">
        <section className="card contact-card">
          <h3 className="card-title">Contact Information</h3>
          <dl className="contact-list">
            {CONTACT.map((item) => (
              <div className="contact-item" key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="card contact-card">
          <ContactForm />
        </section>
      </div>
    </main>
  );
}

export default Contact;