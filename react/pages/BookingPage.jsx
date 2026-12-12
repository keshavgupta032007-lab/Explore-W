import { useEffect, useState } from "react";
import { api } from "../utils/api.js";
import { SERVICE_META, calculatePricing, todayString, validateBooking } from "../utils/bookingRules.js";
import SelectedTrip from "../components/SelectedTrip.jsx";
import BookingForm from "../components/BookingForm.jsx";
import BookingSummary from "../components/BookingSummary.jsx";

function getInitialValues() {
  const user = {};
  return {
    name: user.name && user.name !== "Admin" ? user.name : "",
    phone: user.phone && user.phone !== "-" ? user.phone : "",
    email: user.email || "",
    date: todayString(),
    guests: "1",
    requests: "",
    insurance: false,
  };
}

export default function BookingPage({ serviceId }) {
  const [selected,setSelected]=useState(null);
  const [loading,setLoading]=useState(true),[error,setError]=useState(""),[busy,setBusy]=useState(false);
  const [values, setValues] = useState(getInitialValues);
  const [touched, setTouched] = useState({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [saved, setSaved] = useState(false);
  const [availability,setAvailability]=useState(null);
  const [availabilityError,setAvailabilityError]=useState('');
  useEffect(()=>{let active=true;setAvailability(null);setAvailabilityError('');if(selected?.item.id && values.date)api(`/services/item/${encodeURIComponent(selected.item.id)}/availability?date=${encodeURIComponent(values.date)}`).then(a=>{if(active)setAvailability(a);}).catch(e=>{if(active)setAvailabilityError(e.message);});return()=>{active=false;};},[selected,values.date]);

  useEffect(()=>{let active=true;const id=serviceId;if(!id){setLoading(false);return;}Promise.all([api('/services/item/'+encodeURIComponent(id)),api('/auth/me')]).then(([selection,user])=>{if(active){setSelected(selection);setValues(v=>({...v,name:user.name,phone:user.phone,email:user.email}));}}).catch(e=>{if(active)setError(e.message);}).finally(()=>{if(active)setLoading(false);});return()=>{active=false;};},[serviceId]);
  useEffect(() => {
    if (!saved) return undefined;
    const timer = setTimeout(() => {
      window.location.href = "my-trips.html";
    }, 1400);
    return () => clearTimeout(timer);
  }, [saved]);

  if(loading)return <p>Loading booking…</p>;
  if (!selected || !selected.item) {
    return (
      <div className="ew-react ew-booking-empty">
        <h2>{error || "No booking selected"}</h2>
        <p>Choose a flight, hotel, package or other option first, then come back here to book it.</p>
        <a className="btn" href="packages.html">Browse packages</a>
      </div>
    );
  }

  const service = selected.service || "packages";
  const item = selected.item;
  const meta = SERVICE_META[service] || SERVICE_META.packages;

  const errors = validateBooking(values, todayString());
  const pricing = calculatePricing(service, item, values.guests, values.insurance);
  const visibleErrors = {};
  Object.keys(errors).forEach((field) => {
    if (submitAttempted || touched[field]) visibleErrors[field] = errors[field];
  });

  function handleChange(event) {
    const { name, type, value, checked } = event.target;
    setValues((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
  }

  function handleBlur(event) {
    const { name } = event.target;
    setTouched((current) => ({ ...current, [name]: true }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (saved || busy) return;
    setSubmitAttempted(true);
    if (Object.keys(errors).length > 0) {
      const firstInvalid = Object.keys(errors)[0];
      document.getElementById(`bk-${firstInvalid}`)?.focus();
      return;
    }

    setBusy(true);setError('');
    try{await api('/bookings','POST',{...values,serviceId:item.id,guests:pricing.travellers});setSaved(true);}catch(e){setError(e.message);}finally{setBusy(false);}
  }

  return (
    <div className="ew-react booking-layout">
      <section className="booking-card">
        <SelectedTrip service={service} item={item} />
        <div className="perforation" />
        {error && <p role="alert" className="ew-error">{error}</p>}
        {availabilityError && <p role="status">Availability preview unavailable. Final capacity is checked at checkout.</p>}
        {availability && <p role="status">Demo availability: {availability.remaining} {service === "hotels" || service === "cabs" ? "booking units" : "traveller places"} remaining. Confirmed at checkout.</p>}
        <BookingForm
          values={values}
          errors={errors}
          visibleErrors={visibleErrors}
          saving={saved || busy}
          backHref={meta.back}
          onChange={handleChange}
          onBlur={handleBlur}
          onSubmit={handleSubmit}
        />
      </section>

      <BookingSummary service={service} item={item} pricing={pricing} withInsurance={values.insurance} />

      {saved && (
        <div className="booking-success show">
          <div className="success-panel" role="status" aria-live="polite">
            <div className="success-check">✓</div>
            <h2>Booking saved</h2>
            <p>Saved to your MySQL booking history. Opening your trips…</p>
          </div>
        </div>
      )}
    </div>
  );
}
