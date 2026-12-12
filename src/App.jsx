import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link, NavLink } from 'react-router-dom'
import Home from './pages/Home'
import Services from './pages/Services'
import Pricing from './pages/Pricing'
import About from './pages/About'
import Contact from './pages/Contact'
import './App.css'

export default function App(){
  const [darkMode,setDarkMode]=useState(false)
  const [fabOpen,setFabOpen]=useState(false)
  const [menuOpen,setMenuOpen]=useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <BrowserRouter>
    <div className={darkMode ? 'app dark' : 'app light'}>
      <header className="header">
        <Link to="/" className="logo" onClick={closeMenu}>🚛 <span>ROBERTFIX</span> <small>TOWING</small></Link>

        {/* Hamburger - 3 lines - only shows on mobile */}
        <button className={`hamburger ${menuOpen ? 'open' : ''}`} onClick={()=>setMenuOpen(!menuOpen)} aria-label="Menu">
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`nav-links ${menuOpen ? 'show' : ''}`}>
          <NavLink to="/" onClick={closeMenu}>Home</NavLink>
          <NavLink to="/services" onClick={closeMenu}>Services</NavLink>
          <NavLink to="/pricing" onClick={closeMenu}>Pricing</NavLink>
          <NavLink to="/about" onClick={closeMenu}>About & Reviews</NavLink>
          <Link to="/contact" className="book-btn" onClick={closeMenu}>Book Tow →</Link>
          <button onClick={()=>setDarkMode(!darkMode)} className="theme-toggle"><span className="toggle-track"><span className="toggle-thumb">{darkMode?'🌙':'☀️'}</span></span><span className="toggle-label">{darkMode?'Dark':'Light'}</span></button>
          <a href="tel:0711234567" className="mobile-call" onClick={closeMenu}>📞 Call 071 123 4567</a>
        </nav>
      </header>

      {/* Dark overlay when menu is open - tap to close */}
      {menuOpen && <div className="menu-overlay" onClick={closeMenu}></div>}

      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/services" element={<Services/>}/>
        <Route path="/pricing" element={<Pricing/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/contact" element={<Contact/>}/>
      </Routes>

      <footer>© 2026 Robertfix Towing • Tokoza, Gauteng • 071 123 4567 • 24/7 Emergency Towing</footer>

      <div className="fab-container">
        {fabOpen && (<div className="fab-menu">
          <a href="tel:0711234567" className="fab-item call">📞<span>Call Now</span></a>
          <a href="https://wa.me/27711234567?text=Hi%20Robertfix%20Towing!%20I%20need%20a%20tow.%20My%20location%20is:" target="_blank" rel="noreferrer" className="fab-item whatsapp">💬<span>WhatsApp</span></a>
          <Link to="/contact" onClick={()=>setFabOpen(false)} className="fab-item book">🚛<span>Book Tow</span></Link>
          <button onClick={()=>setDarkMode(!darkMode)} className="fab-item theme">{darkMode?'☀️':'🌙'}<span>{darkMode?'Light Mode':'Dark Mode'}</span></button>
        </div>)}
        <button onClick={()=>setFabOpen(!fabOpen)} className={`fab-main ${fabOpen?'open':''}`}>{fabOpen?'✕':'🚛'}</button>
        <div className="fab-label">Need A Tow?</div>
      </div>
      <button onClick={()=>window.scrollTo({top:0,behavior:'smooth'})} className="back-to-top">↑</button>
    </div>
    </BrowserRouter>
  )
}