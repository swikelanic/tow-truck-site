import { useState } from 'react'
export default function Contact(){
  const [form,setForm]=useState({name:'',phone:'',pickup:'',dropoff:'',car:'',service:'Breakdown Towing'})
  const [sent,setSent]=useState(false)
  const handleChange=e=>setForm({...form,[e.target.name]:e.target.value})
  if(sent) return (<div className="section"><div className="success"><h3>✅ Request Received, {form.name}!</h3><p>We are sending a truck to <b>{form.pickup}</b> to tow your <b>{form.car}</b> to <b>{form.dropoff}</b>.</p><p>We will call you on <b>{form.phone}</b> in under 5 minutes.</p><p>Emergency? Call <b>071 123 4567</b> now.</p><button onClick={()=>setSent(false)}>Book Another Tow</button></div></div>)
  return (<div className="section"><h2>Book A Tow Truck — 24/7</h2><p className="subtitle">Fill this in, we call you back in 5 minutes. Or call 071 123 4567 now.</p>
  <form className="booking-form" onSubmit={e=>{e.preventDefault();setSent(true)}}>
    <input name="name" placeholder="Your Full Name" value={form.name} onChange={handleChange} required/>
    <input name="phone" placeholder="Phone / WhatsApp" value={form.phone} onChange={handleChange} required/>
    <select name="service" value={form.service} onChange={handleChange}><option>Breakdown Towing</option><option>Accident Recovery</option><option>Flatbed Towing</option><option>Long Distance</option><option>Jump Start / Tyre / Fuel</option></select>
    <input name="pickup" placeholder="📍 Where is your car now? e.g. N3 near Tokoza" value={form.pickup} onChange={handleChange} required/>
    <input name="dropoff" placeholder="📍 Where should we take it? e.g. Home / Mechanic" value={form.dropoff} onChange={handleChange} required/>
    <input name="car" placeholder="What car? e.g. Toyota Corolla White" value={form.car} onChange={handleChange} required/>
    <button type="submit">Request Tow Truck →</button>
    <p className="small">Emergency? Call 071 123 4567 — We answer 24/7</p>
  </form></div>)
}