import { FaEdit, FaTrash, FaHeart } from "react-icons/fa";
import { useState, useEffect, useRef } from "react";
import VanillaTilt from "vanilla-tilt";
import "./PostList.css";

export default function PostList({ posts, onDelete, onEdit }) {
  const [editingPostId, setEditingPostId] = useState(null);
  const [editedTitle, setEditedTitle] = useState("");
  const [likedPosts, setLikedPosts] = useState({}); // ذخیره وضعیت لایک
  const tiltRefs = useRef([]);

  useEffect(() => {
    tiltRefs.current.forEach((el) => {
      if (el) {
        VanillaTilt.init(el, {
          max: 25,
          speed: 500,
          easing: "cubic-bezier(.03,.98,.52,.99)",
          perspective: 500,
          transition: true,
        });
      }
    });
  }, [posts]);

  const handleEditClick = (post) => {
    setEditingPostId(post.id);
    setEditedTitle(post.title);
  };

  const handleSaveEdit = () => {
    if (onEdit) onEdit(editingPostId, editedTitle);
    setEditingPostId(null);
    setEditedTitle("");
  };

  const toggleLike = (postId) => {
    setLikedPosts((prev) => ({
      ...prev,
      [postId]: !prev[postId], // حالت لایک برعکس میشه
    }));
  };

  return (
    <div className="wrapper">
      {posts.map((post, index) => (
        <div
          className="box"
          key={post.id}
          ref={(el) => (tiltRefs.current[index] = el)}
        >
          {editingPostId === post.id ? (
            <div className="description">
              <input
                type="text"
                value={editedTitle}
                onChange={(e) => setEditedTitle(e.target.value)}
              />
              <button onClick={handleSaveEdit}>ذخیره</button>
            </div>
          ) : (
            <div className="description">
              <h2>{post.title}</h2>
              <p>پست شماره {index + 1}</p>
              <ul className="list">
                <li>
                  <FaEdit
                    className="editIcon"
                    onClick={() => handleEditClick(post)}
                    title="ویرایش پست"
                  />
                </li>
                <li>
                  <FaTrash
                    className="deleteIcon"
                    onClick={() => onDelete(post.id)}
                    title="حذف پست"
                  />
                </li>
                <li>
                  <FaHeart
                    className="likeIcon"
                    onClick={() => toggleLike(post.id)}
                    style={{ color: likedPosts[post.id] ? "crimson" : "gray" }}
                    title="لایک"
                  />
                </li>
              </ul>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
