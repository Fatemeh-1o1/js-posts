import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import PostList from "../components/PostList";
import "./UserPosts.css";

export default function UserPosts() {
  const { userId } = useParams();
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState("");

  useEffect(() => {
    fetch(`http://localhost:5000/posts`)
      .then((res) => res.json())
      .then((data) => {
        const userPosts = data.filter(post => post.userId === userId);
        setPosts(userPosts);
      });
  }, [userId]);

  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/posts/${id}`, { method: "DELETE" });
    setPosts(posts.filter((post) => post.id !== id));
  };

  const handleEditPost = async (id, newTitle) => {
    await fetch(`http://localhost:5000/posts/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTitle }),
    });

    setPosts(posts.map(post => post.id === id ? { ...post, title: newTitle } : post));
  };

  const handleAddPost = async () => {
    if (!newPost) return;

    const post = { userId: userId, title: newPost };
    const res = await fetch("http://localhost:5000/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(post),
    });

    const data = await res.json();
    setPosts((prev) => [...prev, data]);
    setNewPost("");
  };

  return (
    <div className="user-posts-container">
      <h2>پست‌های شما</h2>

      <div className="new-post">
        <input
          type="text"
          placeholder="عنوان پست جدید"
          value={newPost}
          onChange={(e) => setNewPost(e.target.value)}
        />
        <button onClick={handleAddPost}>افزودن پست</button>
      </div>

      <PostList 
        posts={posts} 
        onDelete={handleDelete} 
        onEdit={handleEditPost} 
      />
    </div>
  );
}
