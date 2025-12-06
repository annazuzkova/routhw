import React from "react";
import { NavLink } from "react-router-dom";

export const Header = () => {
  return (
    <nav>
      <NavLink
        to="/"
        className={({ isActive }) => (isActive ? "active-link" : "")}
      >
        Home
      </NavLink>
      <NavLink
        to="/movies"
        className={({ isActive }) => (isActive ? "active-link" : "")}
      >
        Movies
      </NavLink>
    </nav>
  );
};
