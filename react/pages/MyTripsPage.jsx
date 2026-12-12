import { useCallback, useEffect, useState, useRef } from 'react';
import { Outlet, Link, useOutletContext } from 'react-router-dom';
import { api } from '../utils/api.js';
import { formatPrice } from '../utils/format.js';

export default function MyTripsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const inFlight = useRef(false);
  const reload = useCallback(async () => {
    setLoading(true); setError('');
    try { setBookings(await api('/bookings')); }
    catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { reload(); }, [reload]);
  const cancel = useCallback(async id => {
    if (inFlight.current || !window.confirm('Cancel this booking? This cannot be undone.')) return;
    inFlight.current = true; setBusy(true); setError('');
    try { await api('/bookings/' + encodeURIComponent(id) + '/cancel', 'PATCH'); await reload(); }
    catch (e) { setError(e.message); }
    finally { inFlight.current = false; setBusy(false); }
  }, [reload]);
  return <>
    {error && <div role="alert"><p>{error}</p><button className="ghost-btn" onClick={reload}>Retry</button></div>}
    <Outlet context={{ bookings, loading, error, busy, cancel }} />
  </>;
}
export function TripList() {
  const { bookings, loading, error, busy, cancel } = useOutletContext();
  if (loading) return <p role="status">Loading your trips…</p>;
  if (!bookings.length) return error ? null : <div className="empty">No bookings yet. <a href="index.html" className="empty-link">Start exploring →</a></div>;
  return <div>{bookings.map(booking => {
    const cancelled = booking.status === 'Cancelled';
    return <article className="result-card" key={booking.id}>
      <div><h3>{booking.item?.name}</h3><p className="meta">{booking.service} • Booking ID: {booking.id}</p>
        <p>Passenger: {booking.name} ({booking.guests} traveller(s))<br />Travel date: {booking.date}<br />Status: <b>{booking.status}</b><br />Demo payment: {booking.payment_status}</p>
        <Link className="ew-trip-link" to={'trip/' + encodeURIComponent(booking.id)}>View booking details →</Link>
      </div>
      <div className="price"><strong>{formatPrice(booking.total)}</strong><button type="button" className="btn cancel-booking" disabled={cancelled || busy} onClick={() => cancel(booking.id)}>{cancelled ? 'Cancelled' : 'Cancel Booking'}</button></div>
    </article>;
  })}</div>;
}
