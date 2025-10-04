import { useEffect, useState } from "react";
import PostList from "../components/PostList";
import axios from "axios";

export default function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/posts")
      .then(res => setPosts(res.data))
      .catch(err => console.error("Error fetching posts:", err));
  }, []);

  const handleDelete = (id) => {
    axios.delete(`http://localhost:3000/posts/${id}`)
      .then(() => {
        setPosts(prev => prev.filter(p => p.id !== id));
      });
  };

  const handleEdit = (id, newTitle) => {
    axios.patch(`http://localhost:3000/posts/${id}`, { title: newTitle })
      .then(res => {
        setPosts(prev =>
          prev.map(p => p.id === id ? res.data : p)
        );
      });
  };

  return (
    <div 
      className="fadeIn" 
      style={{ 
        padding: "20px",
        minHeight: "100vh"
      }}
    >
      <PostList
        posts={posts}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />
    </div>
  );
}
