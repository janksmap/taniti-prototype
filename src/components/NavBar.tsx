import { NavLink } from "react-router";
import classes from "./NavBar.module.css";

type Props = {
  small?: boolean;
};

export function NavBar({ small = false }: Props) {
  return (
    <nav className={small ? `${classes.nav} ${classes.small}` : classes.nav}>
      <NavLink to="/" className={classes.navLink} end>
        Home
      </NavLink>
      <NavLink to="dining" className={classes.navLink}>
        Food/Dining
      </NavLink>
      <NavLink to="lodging" className={classes.navLink}>
        Lodging
      </NavLink>
      <NavLink to="activities" className={classes.navLink}>
        Activities
      </NavLink>
      <NavLink to="transportation" className={classes.navLink}>
        Transportation
      </NavLink>
      <NavLink to="FAQ" className={classes.navLink}>
        FAQ
      </NavLink>
    </nav>
  );
}
