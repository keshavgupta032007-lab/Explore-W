import { HashRouter, Routes, Route, Outlet, Link, useParams } from 'react-router-dom';
import BookingPage from '../pages/BookingPage.jsx';
function BookingSelection() {
  const { id } = useParams();
  // Legacy links booking.html?id=... still work.
  const serviceId = id || new URLSearchParams(window.location.search).get('id');
  return <BookingPage key={serviceId || 'empty'} serviceId={serviceId} />;
}
export default function BookingRoutes() {
  return <HashRouter><Routes>
    <Route path="/" element={<Outlet />}>
      <Route index element={<BookingSelection />} />
      <Route path="booking/:id" element={<BookingSelection />} />
      <Route path="*" element={<div className="empty"><h2>Booking route not found</h2><Link to="/">Return to booking</Link><p><a href="packages.html">Browse packages</a></p></div>} />
    </Route>
  </Routes></HashRouter>;
}
