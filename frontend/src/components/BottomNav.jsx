import { NavLink } from 'react-router-dom';
import { HomeIcon, SearchIcon, BellIcon, GearIcon } from './Icons';

export default function BottomNav() {
  return (
    <nav className="bottom-nav">
      <NavLink to="/home" aria-label="Home">
        <HomeIcon />
      </NavLink>
      <NavLink to="/search" aria-label="Search">
        <SearchIcon />
      </NavLink>
      <NavLink to="/notifications" aria-label="Notifications">
        <BellIcon />
      </NavLink>
      <NavLink to="/settings" aria-label="Settings">
        <GearIcon />
      </NavLink>
    </nav>
  );
}
