import { useEffect,useState } from "react";
import { api } from "../utils/api.js";
import { formatPrice } from "../utils/format.js";
export default function MyTripsPage(){
 const [bookings,setBookings]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState(''),[busy,setBusy]=useState(false);
 useEffect(()=>{api('/bookings').then(setBookings).catch(e=>setError(e.message)).finally(()=>setLoading(false));},[]);
 async function handleCancel(index){if(busy||!bookings[index]||!window.confirm('Cancel this booking? This cannot be undone.'))return;setBusy(true);setError('');try{await api('/bookings/'+bookings[index].id+'/cancel','PATCH');setBookings(await api('/bookings'));}catch(e){setError(e.message);}finally{setBusy(false);}}
 if(loading)return <p>Loading your trips…</p>;
  if (!bookings.length) {
    return (
      <div className="empty">
        {error && <p role="alert">{error}</p>}
        No bookings yet. <a href="index.html" className="empty-link">Start exploring →</a>
      </div>
    );
  }

  return (
    <div>
      {error && <p role="alert">{error}</p>}
      {bookings.map((booking, index) => {
        const cancelled = booking.status === "Cancelled";
        const guests = Number(booking.guests);
        return (
          <article className="result-card" key={booking.id || index}>
            <div>
              <h3>{booking.item && booking.item.name}</h3>
              <p className="meta">{booking.service} • Booking ID: {booking.id}</p>
              <p>
                Passenger: {booking.name}
                {booking.guests ? ` (${booking.guests} traveller${guests > 1 ? "s" : ""})` : ""}
                <br />
                {booking.date && (
                  <>
                    Travel date: {booking.date}
                    <br />
                  </>
                )}
                Status: <b>{booking.status}</b><br/>Demo payment: {booking.payment_status}
              </p>
            </div>
            <div className="price">
              <strong>{formatPrice(booking.total)}</strong>
              <button
                type="button"
                className="btn cancel-booking"
                disabled={cancelled || busy}
                onClick={() => handleCancel(index)}
              >
                {cancelled ? "Cancelled" : "Cancel Booking"}
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}
