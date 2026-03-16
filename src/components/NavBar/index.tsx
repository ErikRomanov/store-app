import { NavLink } from "react-router-dom";

export default function NavBar() {
  return (
    <nav>
      <NavLink to="/counter">Counter</NavLink>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/space-mission">Space mission</NavLink>
    </nav>
  );
}
