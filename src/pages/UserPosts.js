import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import PostList from "../components/PostList";
import "./UserPosts.css";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

export default function UserPosts() {
  const { userId } = useParams();
  const [newPost, setNewPost] = useState("");
  const queryClient = useQueryClient();


  const{data:posts=[]}=useQuery({
    queryKey:["posts",userId],
    queryFn:async ()=>{
      const res = await axios.get("http://localhost:5000/posts");
      return res.data.filter(post => post.userId === userId);
    }
  })
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/posts/${id}`);
    queryClient.invalidateQueries({ queryKey: ["posts", userId] })
  };
  

  const handleEditPost = async (id, newTitle) => {
    await axios.patch(`http://localhost:5000/posts/${id}`,
      {title: newTitle},
    );

    queryClient.invalidateQueries({queryKey:["posts",userId]})
  };

  const handleAddPost = async () => {
    if (!newPost) return;

    const post = { userId, title: newPost };
    await axios.post("http://localhost:5000/posts",post, {
    });
    setNewPost("");
    queryClient.invalidateQueries({queryKey:["posts",userId]})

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
