import { NavLink } from "react-router-dom";
import "./Navbar.scss";

const NAV_ITEMS = [
  { to: "/", label: "Dashboard" },
  { to: "/appointment", label: "appointment" }

];

function Navbar() {
  return (
    <nav>
      {NAV_ITEMS.map(({ to, label }) => (
        <div className="navItem" key={to}>
          <NavLink to={to} end>
            {label}
          </NavLink>
        </div>
      ))}
    </nav>
  );
}

export default Navbar;
