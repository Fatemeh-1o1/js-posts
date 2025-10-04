import { createContext, useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import About from "./pages/About";
import Auth from "./pages/Auth";
import UserPosts from "./pages/UserPosts";
import PostDetail from "./components/PostDetail";
import Navbar from "./components/Navbar";
import "./App.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import bgImage from "./assets/pic2.jpg";

export const UserContext = createContext();

export default function App(){
  const[user,setUser]=useState(null)


  useEffect(()=>{
    const storedUser=sessionStorage.getItem("user");
    if(storedUser)setUser(JSON.parse(storedUser)); //تبدیل رشته به ابجکت
  },[])         //یک بار بعد اولین رندر 

  const login = (userData) => {
    sessionStorage.setItem("user", JSON.stringify(userData)); //تبدیل ابجکت به رشته چون sessionStorage فقط استرینگ قبول می کنه
    setUser(userData);
  };

  const logout = () => {
    sessionStorage.removeItem("user");
    setUser(null);
  };
//سوال :مفهوم ارسال props
  return (
    <Router>
      <UserContext.Provider value={{ user, login, logout }}>       
        
        <div 
          className="app"
          style={{
            backgroundImage: `url(${bgImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            backgroundAttachment: "fixed",
            minHeight: "100vh"
          }}
        >
          <Navbar />
          <main className="mainContent">
            <Routes>
              <Route path="/" element={<Auth />} />
              <Route path="/about" element={<About />} />
              <Route path="/user/:userId" element={<UserPosts />} />
              <Route path="/posts/:id" element={<PostDetail />} />
            </Routes>
          </main>
        </div>
      </UserContext.Provider>
    </Router>
  );
}
