import { useState } from 'react';
import { restaurantInfo } from '../data/index';
import './ReservationPage.css';

const TIMES = ['11:00 AM','12:00 PM','1:00 PM','2:00 PM','6:00 PM','7:00 PM','7:30 PM','8:00 PM','8:30 PM','9:00 PM'];

function getTomorrow() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

export default function ReservationPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', date: '', time: '', guests: '2', occasion: '', requests: '' });
  const [errors, setErrors] = useState({});
  const [step, setStep] = useState(1); // 1 = form, 2 = success

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm(p => ({ ...p, [name]: value }));
    if (errors[name]) setErrors(p => ({ ...p, [name]: null }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim())  e.name  = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.phone.trim()) e.phone = 'Phone number is required';
    if (!form.date)         e.date  = 'Please select a date';
    if (!form.time)         e.time  = 'Please select a time';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    // WhatsApp confirmation
    const msg = `Hello! I'd like to make a reservation at The Eva Experience.\n\n*Name:* ${form.name}\n*Date:* ${form.date}\n*Time:* ${form.time}\n*Guests:* ${form.guests}\n*Phone:* ${form.phone}\n*Email:* ${form.email}${form.occasion ? `\n*Occasion:* ${form.occasion}` : ''}${form.requests ? `\n*Special Requests:* ${form.requests}` : ''}`;
    window.open(`https://wa.me/${restaurantInfo.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
    setStep(2);
  };

  if (step === 2) return (
    <div className="reservation-page">
      <div className="page-hero">
        <div className="container">
          <span className="section-label">Thank You</span>
          <h1 className="section-title" style={{ color: 'var(--white)' }}>Reservation <em>Confirmed</em></h1>
        </div>
      </div>
      <div className="container res-success">
        <div className="success-card">
          <div className="success-icon"><i className="fas fa-check" /></div>
          <h2>We've Received Your Request</h2>
          <p>Your reservation request has been sent via WhatsApp. Our team will confirm within 1 hour during business hours.</p>
          <div className="success-details">
            <div><strong>Name</strong><span>{form.name}</span></div>
            <div><strong>Date</strong><span>{form.date}</span></div>
            <div><strong>Time</strong><span>{form.time}</span></div>
            <div><strong>Guests</strong><span>{form.guests}</span></div>
          </div>
          <div className="success-actions">
            <button className="btn btn-amber" onClick={() => { setStep(1); setForm({ name:'',email:'',phone:'',date:'',time:'',guests:'2',occasion:'',requests:'' }); }}>
              <i className="fas fa-calendar-plus" /> Make Another
            </button>
            <a href={`tel:${restaurantInfo.phone}`} className="btn btn-outline">
              <i className="fas fa-phone" /> Call Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="reservation-page">
      <div className="page-hero">
        <div className="container">
          <span className="section-label">Book Your Table</span>
          <h1 className="section-title" style={{ color: 'var(--white)' }}>Make a <em>Reservation</em></h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', marginTop: 12 }}>
            Reserve your table in minutes. Confirmation via WhatsApp &amp; email.
          </p>
        </div>
      </div>

      <div className="res-layout">
        {/* Info panel */}
        <aside className="res-info">
          <h3 className="res-info-title">Dining Information</h3>

          <div className="res-info-block">
            <h4><i className="fas fa-clock" /> Opening Hours</h4>
            {restaurantInfo.hours.map(h => (
              <div key={h.day} className="res-hour-row"><span>{h.day}</span><span>{h.time}</span></div>
            ))}
          </div>

          <div className="res-info-block">
            <h4><i className="fas fa-map-marker-alt" /> Location</h4>
            <p>{restaurantInfo.address}</p>
          </div>

          <div className="res-info-block">
            <h4><i className="fas fa-phone" /> Contact</h4>
            <a href={`tel:${restaurantInfo.phone.replace(/\s/g,'')}`}>{restaurantInfo.phone}</a>
          </div>

          <div className="res-info-block">
            <h4><i className="fas fa-info-circle" /> Good to Know</h4>
            <ul className="res-policy">
              <li>Reservations held for 15 minutes past booking time</li>
              <li>Groups of 8+ please call us directly</li>
              <li>Special dietary needs noted in your request</li>
              <li>Smart casual dress code applies</li>
            </ul>
          </div>
        </aside>

        {/* Form */}
        <div className="res-form-wrap">
          <form className="res-form" onSubmit={handleSubmit} noValidate>
            <div className="form-row-2">
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input name="name" value={form.name} onChange={onChange} placeholder="Your full name" className={`form-input${errors.name ? ' error' : ''}`} />
                {errors.name && <span className="form-error"><i className="fas fa-exclamation-circle" /> {errors.name}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Phone Number *</label>
                <input name="phone" value={form.phone} onChange={onChange} placeholder="+233 XX XXX XXXX" className={`form-input${errors.phone ? ' error' : ''}`} />
                {errors.phone && <span className="form-error"><i className="fas fa-exclamation-circle" /> {errors.phone}</span>}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Email Address *</label>
              <input type="email" name="email" value={form.email} onChange={onChange} placeholder="your@email.com" className={`form-input${errors.email ? ' error' : ''}`} />
              {errors.email && <span className="form-error"><i className="fas fa-exclamation-circle" /> {errors.email}</span>}
            </div>

            <div className="form-row-3">
              <div className="form-group">
                <label className="form-label">Date *</label>
                <input type="date" name="date" value={form.date} onChange={onChange} min={getTomorrow()} className={`form-input${errors.date ? ' error' : ''}`} />
                {errors.date && <span className="form-error"><i className="fas fa-exclamation-circle" /> {errors.date}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Time *</label>
                <select name="time" value={form.time} onChange={onChange} className={`form-select${errors.time ? ' error' : ''}`}>
                  <option value="">Select time</option>
                  {TIMES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
                {errors.time && <span className="form-error"><i className="fas fa-exclamation-circle" /> {errors.time}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Guests</label>
                <select name="guests" value={form.guests} onChange={onChange} className="form-select">
                  {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>)}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Occasion (optional)</label>
              <select name="occasion" value={form.occasion} onChange={onChange} className="form-select">
                <option value="">No special occasion</option>
                {['Birthday','Anniversary','Business Dinner','Date Night','Celebration','Other'].map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Special Requests</label>
              <textarea name="requests" value={form.requests} onChange={onChange} rows={4} placeholder="Dietary requirements, seating preferences, special arrangements..." className="form-textarea" />
            </div>

            <button type="submit" className="btn btn-amber res-submit">
              <i className="fab fa-whatsapp" /> Confirm via WhatsApp
            </button>
            <p className="res-note">
              <i className="fas fa-lock" /> Your details are secure. We'll confirm within 1 hour.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
