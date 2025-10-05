import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../App";
import { FaBell } from "react-icons/fa";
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
        <p className="nav-title">مدیریت پست ها</p>
        <Link to="/about" style={{fontSize:"15px"}}>درباره ما</Link>
        <Link to="/contact" style={{fontSize:"15px"}}>ارتباط با ما</Link>

      </div>

      <div className="nav-right">
      
        <div
          className="notification-wrapper"
        >
          <FaBell className="bell-icon" />
        </div>
      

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
