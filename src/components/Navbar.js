import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../App"; // 👈 از App میاریم
import "./Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const { user, logout } = useContext(UserContext);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav>
      <div className="nav-left">
        <Link to="#">مدیریت پست ها</Link>
        <Link to="/about">درباره ما</Link>
      </div>
      <div className="nav-right">
        {user ? (
          <>
            <span style={{ color: "#ffffffff" }}>
              خوش آمدید {user.username} !
            </span>
            <button
              style={{ color: "#ee1010ff", fontWeight: "bold" }}
              onClick={handleLogout}
            >
              خروج
            </button>
          </>
        ) : (
          <Link to="/">ثبت نام / ورود</Link>
        )}
      </div>
    </nav>
  );
}
