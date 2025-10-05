import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../App";
import "./Auth.css";
import bgImage from "../img/pic1.jpg";
import axios from "axios";

export default function Auth() {
  const [mode, setMode] = useState("login")
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const navigate = useNavigate();
  const { login } = useContext(UserContext);

  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const validateInputs = () => {
    if (!username || !password || (mode === "register" && !email)) {
      alert("تمام فیلدها را پر کنید");
      return false;
    }
    if (mode === "register" && !validateEmail(email)) {
      alert("ایمیل معتبر وارد کنید");
      return false;
    }
    if (mode === "register" && password !== confirmPassword) {
      alert("رمز عبور و تکرارش یکسان نیست");
      return false;
    }
    return true;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!validateInputs()) return;

    try{
      const res=await axios.get(`http://localhost:5000/users`,{
      params:{username,password}

    });
    const data=res.data;
    if (data.length>0){
      login(data[0])
      navigate(`/user/${data[0].id}`)
    }else{
      alert("نام کاربری یا رمز عبور اشتباه است")
    }
  }catch (err){
    console.error("خطا در ورود",err)
    alert("خطا در ارتباط با سرور")
  }}

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!validateInputs()) return;

    const checkRes = await fetch(`http://localhost:5000/users?username=${username}`);
    const existing = await checkRes.json();

    if (existing.length > 0) {
      alert("این نام کاربری قبلاً ثبت شده است");
      return;
    }

    const newUser = { username, email, password };
    const res = await fetch("http://localhost:5000/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newUser),
    });

    const user = await res.json();
    setSuccessMessage("ثبت‌نام موفق بود! حالا می‌تونی وارد شی");
    setTimeout(() => {
      login(user);
      navigate(`/user/${user.id}`);
    }, 2000);
  };

  return (
    <div className="auth-container" style={{ backgroundImage: `url(${bgImage})` }}>
      <div className="auth-card">
        <h2>{mode === "login" ? "ورود" : "ثبت‌نام"}</h2>
        {successMessage && <div className="success-message">{successMessage}</div>}

        <form>
          <input
            type="text"
            placeholder="نام کاربری"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          {mode === "register" && (
            <input
              type="email"
              placeholder="ایمیل"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          )}

          <input
            type="password"
            placeholder="رمز عبور"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {mode === "register" && (
            <input
              type="password"
              placeholder="تکرار رمز عبور"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          )}

          {mode === "login" ? (
            <button onClick={handleLogin} type="button" className="login-btn">
              ورود
            </button>
          ) : (
            <button onClick={handleRegister} type="button" className="register-btn">
              ثبت‌نام
            </button>
          )}
        </form>

        <p className="switch-mode">
          {mode === "login" ? (
            <>اکانت نداری؟ <span onClick={() => setMode("register")}>ثبت‌نام کن</span></>
          ) : (
            <>اکانت داری؟ <span onClick={() => setMode("login")}>وارد شو</span></>
          )}
        </p>
      </div>
    </div>
  );
}
