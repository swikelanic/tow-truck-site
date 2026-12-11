import { useState } from 'react'
import { Link } from 'react-router-dom'
export default function Pricing(){
  const [km, setKm] = useState(10)
  const [type, setType] = useState('Standard Tow')
  const base = type==='Standard Tow'?650 : type==='Flatbed'?750 : 850
  const total = base + Math.max(0, km-10)*15
  return (<div className="section">
    <h2>Pricing & Instant Quote</h2><p className="subtitle">No hidden fees. The price you see is the price you pay.</p>
    <div className="pricing-grid">
      <div className="price-card"><h3>Local Tow</h3><h2>R650</h2><p>0 - 10km • Standard tow</p><ul><li>✅ 30 min response</li><li>✅ Up to 10km included</li><li>✅ Day & Night same price</li></ul><Link to="/contact" className="cta">Book Local Tow</Link></div>
      <div className="price-card featured"><span className="badge">MOST POPULAR</span><h3>Flatbed Tow</h3><h2>R750</h2><p>0 - 10km • Safest for your car</p><ul><li>✅ Flatbed truck</li><li>✅ Luxury & low cars</li><li>✅ Fully insured</li></ul><Link to="/contact" className="cta">Book Flatbed</Link></div>
      <div className="price-card"><h3>Long Distance</h3><h2>R15 / km</h2><p>10km+ • Anywhere in SA</p><ul><li>✅ Live location updates</li><li>✅ 2 drivers for long trips</li><li>✅ Safe overnight parking</li></ul><Link to="/contact" className="cta">Book Long Distance</Link></div>
    </div>
    <div className="calculator">
      <h3>🧮 Instant Quote Calculator</h3>
      <label>How far? {km} km</label><input type="range" min="5" max="300" value={km} onChange={e=>setKm(e.target.value)} />
      <label>Tow Type</label><select value={type} onChange={e=>setType(e.target.value)}><option>Standard Tow</option><option>Flatbed</option><option>Accident Recovery</option></select>
      <div className="calc-result">Estimated Price: <b>R{total}</b><br/><small>{type} • {km}km • Includes first 10km</small></div>
      <Link to="/contact" className="cta">Book For R{total} →</Link>
    </div>
  </div>)
}