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

export default function App() {
  return (
    <Router>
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
    </Router>
  );
}
