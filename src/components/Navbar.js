import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "./Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = sessionStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  useEffect(() => {
    const handleStorageChange = () => {
      const storedUser = sessionStorage.getItem("user");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      } else {
        setUser(null);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem("user");
    setUser(null);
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
