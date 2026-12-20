import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="nav">
      <Link to="/" className="brand">Trace<span>It</span></Link>
      <nav>
        {user ? (
          <>
            <NavLink to="/discover">Browse</NavLink>
            <NavLink to="/report">Report</NavLink>
            <NavLink to="/my-reports">My reports</NavLink>
            <NavLink to="/profile">{user.name.split(' ')[0]}</NavLink>
            <button className="link" onClick={() => { logout(); navigate('/login'); }}>Log out</button>
          </>
        ) : (
          <>
            <NavLink to="/login">Log in</NavLink>
            <NavLink to="/register">Sign up</NavLink>
          </>
        )}
      </nav>
    </header>
  );
}
