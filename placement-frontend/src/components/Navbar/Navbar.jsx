import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <span className="logo">🎓 Placement Manager</span>

        {/* NavLink adds the class "active" to the current page's link */}
        <nav className="nav-links">
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/students">Students</NavLink>
          <NavLink to="/companies">Companies</NavLink>
          <NavLink to="/placements">Placements</NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;