import { HashRouter, Routes, Route, Link, useParams, useOutletContext } from 'react-router-dom';
import MyTripsPage, { TripList } from '../pages/MyTripsPage.jsx';
import { formatPrice } from '../utils/format.js';

export function TripDetail() {
  const { id } = useParams();
  const { bookings, loading, error } = useOutletContext();
  if (loading) return <p role="status">Loading trip…</p>;
  if (error && !bookings.length) return <p role="alert">{error}</p>;
  const trip = bookings.find(b => String(b.id) === id);
  if (!trip) return <div className="empty"><p>Booking not found in your account.</p><Link to="/">← All trips</Link></div>;
  return <article className="result-card ew-trip-detail"><div>
    <h2>{trip.item?.name}</h2>
    <p className="meta">Booking ID: {trip.id}</p>
    <dl className="ew-trip-fields">
      <dt>Passenger</dt><dd>{trip.name}</dd><dt>Service</dt><dd>{trip.service}</dd>
      <dt>Travel date</dt><dd>{trip.date}</dd><dt>Travellers</dt><dd>{trip.guests}</dd>
      <dt>Status</dt><dd>{trip.status}</dd><dt>Demo payment</dt><dd>{trip.payment_status}</dd>
      <dt>Total</dt><dd>{formatPrice(trip.total)}</dd>
    </dl><Link to="/" className="ghost-btn">← All trips</Link>
  </div></article>;
}
export function TripRouteTree() {
  return <Routes><Route path="/" element={<MyTripsPage />}>
    <Route index element={<TripList />} />
    <Route path="trip/:id" element={<TripDetail />} />
    <Route path="*" element={<div className="empty"><h2>Trip page not found</h2><Link to="/">← All trips</Link></div>} />
  </Route></Routes>;
}
export default function TripRoutes() { return <HashRouter><TripRouteTree /></HashRouter>; }
