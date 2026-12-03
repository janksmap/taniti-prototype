import { NavLink } from "react-router";

export function NavBar() {
  return (
    <nav>
      <NavLink to="/" end>
        Home
      </NavLink>
      <NavLink to="dining">Food/Dining</NavLink>
      <NavLink to="lodging">Lodging</NavLink>
      <NavLink to="activities">Activities</NavLink>
      <NavLink to="transportation">Transportation</NavLink>
      <NavLink to="FAQ">FAQ</NavLink>
    </nav>
  );
}
