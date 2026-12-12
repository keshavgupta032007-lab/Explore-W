import { useEffect, useRef, useState } from 'react';
import { api } from '../utils/api.js';
import { validateProfile } from '../utils/profileRules.js';
const EMPTY = { name: '', email: '', phone: '' };
const fields = [ ['name','Full name','text','name',100], ['email','Email address','email','email',254], ['phone','Phone number','tel','tel',30] ];
export default function ProfilePage() {
  const [values, setValues] = useState(EMPTY);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [retry, setRetry] = useState(0);
  const [busy, setBusy] = useState(false);
  const [attempted, setAttempted] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const form = useRef(null);
  useEffect(() => {
    let active = true;
    setLoading(true); setLoadFailed(false); setError('');
    api('/profile').then(user => {
      if (active) setValues({ name: user.name ?? '', email: user.email ?? '', phone: user.phone ?? '' });
    }).catch(e => { if (active) { setError(e.message); setLoadFailed(true); } })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [retry]);
  const errors = attempted ? validateProfile(values) : {};
  async function save(e) {
    e.preventDefault(); if (busy) return;
    setAttempted(true); setMessage(''); setError('');
    const invalid = Object.keys(validateProfile(values))[0];
    if (invalid) { form.current?.elements.namedItem(invalid)?.focus(); return; }
    setBusy(true);
    try {
      const data = Object.fromEntries(Object.entries(values).map(([k,v]) => [k,v.trim()]));
      const updated = await api('/profile', 'PUT', data); setValues({ name: updated.name, email: updated.email, phone: updated.phone }); setAttempted(false); setMessage('Profile updated.');
    } catch (e) { setError(e.message); }
    finally { setBusy(false); }
  }
  async function logout() {
    if (busy) return; setBusy(true); setError(''); setMessage('');
    try { await api('/auth/logout','POST'); sessionStorage.clear(); window.location.replace('login.html'); }
    catch (e) { setError(e.message); setBusy(false); }
  }
  if (loading) return <p role="status">Loading profile…</p>;
  return <section className="profile-content" aria-label="Account settings">
    <p className="profile-intro">Manage your account and traveller contact details.</p>
    {loadFailed ? <button className="btn" onClick={() => setRetry(n => n+1)}>Retry profile</button> : <form ref={form} noValidate onSubmit={save} className="profile-form">
      {fields.map(([name,label,type,autocomplete,max]) => <div className="profile-field" key={name}>
        <label htmlFor={'profile-'+name}>{label}</label>
        <div><input id={'profile-'+name} name={name} type={type} autoComplete={autocomplete} maxLength={max} required disabled={busy} value={values[name]} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? 'profile-error-'+name : undefined} onChange={e => {setValues(v => ({...v,[name]:e.target.value}));setMessage('');}} />
          {errors[name] && <p className="ew-error" id={'profile-error-'+name} role="alert">{errors[name]}</p>}</div>
      </div>)}
      <div className="profile-actions"><button type="submit" className="btn" disabled={busy}>{busy ? 'Saving…' : 'Save profile'}</button></div>
    </form>}
    {message && <p className="profile-success" role="status">{message}</p>}
    {error && <p className="ew-error" role="alert">{error}</p>}
    <div className="profile-session"><a className="back" href="my-trips.html">My trips →</a><button className="btn profile-logout" type="button" disabled={busy} onClick={logout}>Log out</button></div>
  </section>;
}
