import { useState } from 'react';
import { MEMORIALS, BUSINESS as B } from '../data.js';
import { Arrow } from './Link.jsx';

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneOk = (v) => v.replace(/\D/g, '').length >= 10;

export function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your full name.';
  const c = v.contact.trim();
  if (!c) e.contact = 'Please enter a phone number or email.';
  else if (!emailRe.test(c) && !phoneOk(c)) e.contact = 'Enter a valid phone number (10 digits) or email address.';
  return e;
}

export function ConsultForm({ initialStyle, compact }) {
  const [v, setV] = useState({ name: '', contact: '', style: initialStyle || MEMORIALS[0].name, notes: '' });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [done, setDone] = useState(false);

  const set = (k) => (e) => {
    const nv = { ...v, [k]: e.target.value };
    setV(nv);
    if (touched[k] || Object.keys(errors).length) setErrors(validate(nv));
  };
  const blur = (k) => () => { setTouched({ ...touched, [k]: true }); setErrors(validate(v)); };
  const submit = (e) => {
    e.preventDefault();
    const er = validate(v);
    setErrors(er); setTouched({ name: true, contact: true });
    if (Object.keys(er).length) { document.querySelector('.field.has-error input')?.focus(); return; }
    setDone(true);
  };

  if (done) {
    const body = `Name: ${v.name}\nPhone or email: ${v.contact}\nMemorial style of interest: ${v.style}\nNotes: ${v.notes || '—'}`;
    return (
      <div className="form-card form-done" role="status" aria-live="polite">
        <span className="done-mark" aria-hidden="true">✓</span>
        <h3>Thank you, {v.name.split(' ')[0]}.</h3>
        <p>Your consultation request is ready. To send it to the studio, use the button below, or call us on <a href={`tel:${B.local.replace(/-/g, '')}`}>{B.local}</a> or <a href={`tel:${B.tollFree.replace(/-/g, '')}`}>{B.tollFree}</a>.</p>
        <dl className="done-summary">
          <div><dt>Memorial style</dt><dd>{v.style}</dd></div>
          <div><dt>Contact</dt><dd>{v.contact}</dd></div>
        </dl>
        <div className="form-actions">
          <a className="btn btn-solid" href={`mailto:${B.email}?subject=${encodeURIComponent('Consultation request')}&body=${encodeURIComponent(body)}`}><span>Send by email</span><Arrow /></a>
          <button className="btn btn-ghost" type="button" onClick={() => { setDone(false); setV({ ...v, notes: '' }); setTouched({}); }}><span>Edit request</span></button>
        </div>
      </div>
    );
  }

  const fe = (k) => touched[k] && errors[k];
  return (
    <form className="form-card" onSubmit={submit} noValidate>
      <h3>Request a Private Consultation</h3>
      <p className="form-sub">Share your details below to arrange an in-person or telephone design consultation.</p>
      <div className={`form-row ${compact ? 'is-compact' : ''}`}>
        <div className={`field ${fe('name') ? 'has-error' : ''}`}>
          <label htmlFor="cf-name">Full name *</label>
          <input id="cf-name" autoComplete="name" value={v.name} onChange={set('name')} onBlur={blur('name')} placeholder="Your name" aria-invalid={!!fe('name')} aria-describedby="cf-name-e" />
          <span id="cf-name-e" className="field-err">{fe('name')}</span>
        </div>
        <div className={`field ${fe('contact') ? 'has-error' : ''}`}>
          <label htmlFor="cf-contact">Phone or email *</label>
          <input id="cf-contact" autoComplete="email" value={v.contact} onChange={set('contact')} onBlur={blur('contact')} placeholder="(817) 000-0000 or email" aria-invalid={!!fe('contact')} aria-describedby="cf-contact-e" />
          <span id="cf-contact-e" className="field-err">{fe('contact')}</span>
        </div>
      </div>
      <div className="field">
        <label htmlFor="cf-style">Memorial style of interest</label>
        <select id="cf-style" value={v.style} onChange={set('style')}>
          {MEMORIALS.map((m) => <option key={m.slug}>{m.name}</option>)}
          <option>Not sure yet</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="cf-notes">Cemetery or design notes</label>
        <textarea id="cf-notes" rows="4" value={v.notes} onChange={set('notes')} placeholder="Optional: cemetery name, preferred granite color, or questions…" />
      </div>
      <div className="form-actions">
        <button className="btn btn-solid" type="submit"><span>Request a Consultation</span></button>
        <span className="form-note">No obligation · Scale proofs provided</span>
      </div>
    </form>
  );
}
