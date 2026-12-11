import { Link } from 'react-router-dom'
export default function About(){
  return (<>
    <div className="section"><h2>About Robertfix Towing</h2><p className="subtitle">Tokoza's most trusted tow truck — since 2018</p>
    <div className="about-grid"><div><p><strong>Robertfix Towing</strong> started with one truck in Tokoza and one promise: when you call, we actually come — fast, and we don't overcharge you because you're stressed.</p><p>Today we have 4 trucks covering all of Gauteng, 24 hours a day. From a flat battery in Katlehong to an accident on the N3, we have towed over 1,200 cars safely home.</p><ul className="checklist"><li>✅ Licensed & Insured Operator</li><li>✅ Police Clearance & Professional Drivers</li><li>✅ GPS Tracked Trucks</li><li>✅ Upfront Price Before We Tow</li></ul><Link to="/contact" className="cta">Book A Tow →</Link></div>
    <img src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&q=80" className="about-img" alt="Our fleet"/></div></div>
    <div className="section grey"><h2>What Our Customers Say</h2><div className="reviews-grid">
      <div className="review-card"><div className="stars">★★★★★</div><p>"Car died on N3 at 11pm. They arrived in 25 mins and towed me to Alberton. Calm, professional, fair price."</p><b>Thandi M. — Tokoza</b><span>Breakdown Tow • N3</span></div>
      <div className="review-card"><div className="stars">★★★★★</div><p>"Accident in Germiston. They recovered my car, helped me with the police, and took it to the panel beater. No stress."</p><b>Johannes K. — Germiston</b><span>Accident Recovery</span></div>
      <div className="review-card"><div className="stars">★★★★★</div><p>"My BMW needed flatbed. Other guys wanted to drag it. Robertfix brought flatbed, zero scratches. Worth every cent."</p><b>Sipho D. — Katlehong</b><span>Flatbed Tow</span></div>
    </div>
    <div className="areas"><h3>📍 Areas We Cover:</h3><p>Tokoza • Katlehong • Alberton • Vosloorus • Germiston • Boksburg • Benoni • Johannesburg • Soweto • Pretoria • All Gauteng</p></div></div>
  </>)
}