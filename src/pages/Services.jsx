import { Link } from 'react-router-dom'
const services = [
  {title:'🚨 Breakdown Towing', price:'From R650', desc:'Car won\'t start, overheating, engine failure. We tow you to home, mechanic or dealership.', img:'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&q=80'},
  {title:'💥 Accident Recovery', price:'From R850', desc:'After an accident we recover your vehicle safely, secure the scene and tow to panel beater or police pound.', img:'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=800&q=80'},
  {title:'🛻 Flatbed Towing', price:'From R750', desc:'Best for low cars, 【entity-BMW¦canonical_name=BMW】, 【entity-Mercedes¦canonical_name=Mercedes】, sports cars, 4x4s. Your car is loaded, not dragged.', img:'https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800&q=80'},
  {title:'🛣️ Long Distance Towing', price:'R15 / km', desc:'Joburg to Durban, Pretoria to Polokwane — we do long distance, with tracking updates.', img:'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80'},
  {title:'🔋 Jump Start & Fuel', price:'From R350', desc:'Flat battery, ran out of petrol, locked keys? We come and fix it on the spot in 30 mins.', img:'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=800&q=80'},
  {title:'🛞 Tyre Change', price:'From R350', desc:'Burst tyre on the highway? We change it safely, even at night. You stay in the car.', img:'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?w=800&q=80'},
]
export default function Services(){
  return (<div className="section">
    <h2>Our Towing Services</h2><p className="subtitle">Elegant care for every vehicle — from everyday cars to luxury cars. Tap a service to book it.</p>
    <div className="cards services-grid">{services.map(s=>(
      <div className="card" key={s.title}><img src={s.img} alt={s.title}/><h3>{s.title}</h3><p>{s.desc}</p><b>{s.price}</b><br/><Link to="/contact" className="cta small-cta">Book This →</Link></div>
    ))}</div>
  </div>)
}