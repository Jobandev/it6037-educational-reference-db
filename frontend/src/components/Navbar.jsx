import { Link, NavLink, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import RoleGuard from "./RoleGuard";

const Navbar = () => {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="navbar">
      <Link className="brand" to="/">
        Reference Materials
      </Link>
      <nav className="nav-links" aria-label="Primary navigation">
        <NavLink to="/">Dashboard</NavLink>
        <RoleGuard allowedRoles={["tutor", "admin"]}>
          <NavLink to="/articles/new">Add Article</NavLink>
        </RoleGuard>
        <RoleGuard allowedRoles={["admin"]}>
          <NavLink to="/users">Users</NavLink>
        </RoleGuard>
      </nav>
      <div className="nav-user">
        <span>{user?.name}</span>
        <span className="role-pill">{user?.role}</span>
        <button type="button" className="button secondary" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </header>
  );
};

export default Navbar;
