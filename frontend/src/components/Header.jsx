import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext.jsx';
import logo from '../assets/logo-header.svg';
 
export default function Header() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
 
  const close = () => setOpen(false);
  const handleLogout = () => {
    logout();
    close();
    navigate('/');
  };
 
  return (
    <header className="header">
      <Link to="/" className="logo" onClick={close}>Vlog <img src={logo} alt="IT" /></Link>
 
      <button className="burger" aria-label="Meniu" aria-expanded={open}
        onClick={() => setOpen(!open)}>Menu</button>
 
      <nav className={`nav ${open ? 'nav--open' : ''}`}>
        <NavLink to="/vlogs" onClick={close}>Search</NavLink>
        {user ? (
          <>
            <NavLink to="/profile" onClick={close}>Profil</NavLink>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <NavLink to="/login" onClick={close}>Login</NavLink>
            <NavLink to="/register" onClick={close}>Register</NavLink>
          </>
        )}
      </nav>
    </header>
  );
}
