import { Link } from 'react-router-dom'
export default function Home(){
  return (<>
    <section className="hero">
      <div className="hero-text">
        <span className="hero-pill">✦ PREMIUM TOWING • TOKOZA & GAUTENG • 24/7</span>
        <h1>Stuck? We Tow You<br/><em>In 30 Minutes.</em></h1>
        <p>Breakdown? Accident? Flat tyre? A calm, professional team comes to you — anywhere in Gauteng, day or night. Safe, insured & upfront price.</p>
        <div className="hero-btns">
          <a href="tel:0711234567" className="cta">📞 CALL NOW: 071 123 4567</a>
          <Link to="/pricing" className="cta white">Get Instant Quote →</Link>
        </div>
        <p className="phone">✦ No Hidden Fees &nbsp;•&nbsp; Licensed & Insured &nbsp;•&nbsp; Flatbed Available</p>
      </div>
      <div className="hero-img-wrap">
        <img src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&q=80" className="hero-img" alt="Tow truck"/>
        <div className="float-badge badge-1"><span>⚡</span><div><b>30 Min</b><small>Average Arrival</small></div></div>
        <div className="float-badge badge-2"><span>⭐</span><div><b>4.9 / 5</b><small>210+ Reviews</small></div></div>
        <div className="float-badge badge-3"><span>🛡️</span><div><b>Fully Insured</b><small>Your Car Is Safe</small></div></div>
      </div>
    </section>

    <section className="section">
      <h2>What Do You Need Right Now?</h2>
      <p className="subtitle">Choose a service — we respond in 30 minutes, with care for your vehicle.</p>
      <div className="cards">
        <div className="card float-card"><h3>🚨 Breakdown Towing</h3><p>Car won't start? Engine died? We tow you home or to your mechanic.</p><b>From R650</b><Link to="/services" className="link">View →</Link></div>
        <div className="card float-card"><h3>💥 Accident Recovery</h3><p>Accident on the road? We recover your car safely and help with paperwork.</p><b>From R850</b><Link to="/services" className="link">View →</Link></div>
        <div className="card float-card"><h3>🛻 Flatbed Towing</h3><p>Low car, luxury car, 4x4? Flatbed = zero damage, zero scratches.</p><b>From R750</b><Link to="/services" className="link">View →</Link></div>
        <div className="card float-card"><h3>🔋 Jump Start & Tyre</h3><p>Flat battery? Flat tyre? No fuel? We fix it on the spot, no tow needed.</p><b>From R350</b><Link to="/services" className="link">View →</Link></div>
      </div>
    </section>

    <section className="section grey">
      <h2>Why Drivers Trust Robertfix Towing</h2>
      <p className="subtitle">Premium service, honest pricing, and a team that treats your car like their own.</p>
      <div className="stats">
        <div><h3>1200+</h3><p>Cars Towed</p></div>
        <div><h3>30 min</h3><p>Average Response</p></div>
        <div><h3>24/7</h3><p>Always Open</p></div>
        <div><h3>4.9★</h3><p>Customer Rating</p></div>
      </div>
      <div className="review-cta"><p>"My car died on the N3 at 11pm. They came in 25 minutes. Lifesavers!" — Thandi, Tokoza</p><Link to="/about" className="cta">Read Reviews →</Link></div>
    </section>
  </>)
}