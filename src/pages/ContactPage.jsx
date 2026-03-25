import { useState } from 'react';
import { restaurantInfo } from '../data/index';
import './ContactPage.css';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm(p => ({ ...p, [name]: value }));
    if (errors[name]) setErrors(p => ({ ...p, [name]: null }));
  };
  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = 'Name is required';
    if (!form.email.trim())   e.email   = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.subject.trim()) e.subject = 'Subject is required';
    if (!form.message.trim()) e.message = 'Message is required';
    return e;
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    const text = `Hello! My name is ${form.name}.\n\n*Subject:* ${form.subject}\n*Email:* ${form.email}\n\n${form.message}`;
    window.open(`https://wa.me/${restaurantInfo.whatsapp}?text=${encodeURIComponent(text)}`, '_blank');
    setSent(true);
    setForm({ name:'', email:'', subject:'', message:'' });
    setTimeout(() => setSent(false), 5000);
  };

  const INFO = [
    { icon:'fas fa-map-marker-alt', title:'Address',        content: restaurantInfo.address },
    { icon:'fas fa-phone',          title:'Phone',          content: restaurantInfo.phone, href: `tel:${restaurantInfo.phone.replace(/\s/g,'')}` },
    { icon:'fas fa-envelope',       title:'Email',          content: restaurantInfo.email, href: `mailto:${restaurantInfo.email}` },
    { icon:'fab fa-whatsapp',       title:'WhatsApp',       content: restaurantInfo.phone2, href: `https://wa.me/${restaurantInfo.whatsapp}` },
  ];

  return (
    <div className="contact-page">
      <div className="page-hero">
        <div className="container">
          <span className="section-label">Get in Touch</span>
          <h1 className="section-title" style={{ color: 'var(--white)' }}>Contact <em>Us</em></h1>
        </div>
      </div>

      <div className="container contact-layout">
        {/* Info */}
        <aside className="contact-info-panel">
          <h3 className="ci-title">We'd Love to Hear From You</h3>
          <p className="ci-desc">Whether you have a question about a reservation, want to organise a private event, or simply want to say hello — we're here.</p>
          {INFO.map(item => (
            <div key={item.title} className="ci-item">
              <div className="ci-icon"><i className={item.icon} /></div>
              <div>
                <strong>{item.title}</strong>
                {item.href
                  ? <a href={item.href}>{item.content}</a>
                  : <span>{item.content}</span>}
              </div>
            </div>
          ))}
          <div className="ci-hours">
            <strong><i className="fas fa-clock" /> Opening Hours</strong>
            {restaurantInfo.hours.map(h => (
              <div key={h.day} className="ci-hour-row"><span>{h.day}</span><span>{h.time}</span></div>
            ))}
          </div>
        </aside>

        {/* Form */}
        <div className="contact-form-panel">
          {sent && (
            <div className="contact-success">
              <i className="fas fa-check-circle" />
              Your message has been sent via WhatsApp! We'll respond shortly.
            </div>
          )}
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-row-2">
              <div className="form-group">
                <label className="form-label">Name *</label>
                <input name="name" value={form.name} onChange={onChange} placeholder="Your Name" className={`form-input${errors.name?' error':''}`} />
                {errors.name && <span className="form-error"><i className="fas fa-exclamation-circle" /> {errors.name}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Email *</label>
                <input type="email" name="email" value={form.email} onChange={onChange} placeholder="your@email.com" className={`form-input${errors.email?' error':''}`} />
                {errors.email && <span className="form-error"><i className="fas fa-exclamation-circle" /> {errors.email}</span>}
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Subject *</label>
              <input name="subject" value={form.subject} onChange={onChange} placeholder="What is this about?" className={`form-input${errors.subject?' error':''}`} />
              {errors.subject && <span className="form-error"><i className="fas fa-exclamation-circle" /> {errors.subject}</span>}
            </div>
            <div className="form-group">
              <label className="form-label">Message *</label>
              <textarea name="message" rows={6} value={form.message} onChange={onChange} placeholder="How can we help?" className={`form-textarea${errors.message?' error':''}`} />
              {errors.message && <span className="form-error"><i className="fas fa-exclamation-circle" /> {errors.message}</span>}
            </div>
            <button type="submit" className="btn btn-amber contact-submit">
              <i className="fab fa-whatsapp" /> Send via WhatsApp
            </button>
          </form>

          {/* Map */}
          <div className="contact-map">
            <iframe
              title="The Eva Experience Location"
              src={`https://maps.google.com/maps?q=Akim+Oda,+Ghana&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              width="100%" height="300"
              style={{ border: 0, borderRadius: 'var(--radius-lg)' }}
              allowFullScreen=""
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
