import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import "./PostDetail.css";

const PostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: post, isLoading, error } = useQuery({
    queryKey: ["post", id],
    queryFn: () =>
      axios
        .get(`https://jsonplaceholder.typicode.com/posts/${id}`)
        .then((res) => res.data),
    enabled: !!id,
  });

  const handleBack = () => {
    navigate("/");
  };

  if (isLoading) {
    return (
      <div className="postDetailContainer">
        <div className="loadingState">
          <div className="loadingSpinner"></div>
          <p>در حال بارگذاری...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="postDetailContainer">
        <div className="errorState">
          <h2>خطا در بارگذاری پست</h2>
          <p>متأسفانه پستی با این شناسه یافت نشد.</p>
          <button onClick={handleBack} className="backButton">
            بازگشت به لیست پست‌ها
          </button>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="postDetailContainer">
        <div className="notFoundState">
          <h2>پست یافت نشد</h2>
          <p>پستی با شناسه {id} وجود ندارد.</p>
          <button onClick={handleBack} className="backButton">
            بازگشت به لیست پست‌ها
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="postDetailContainer">
      <div className="postDetailCard">
        <div className="postHeader">
          <button onClick={handleBack} className="backButton">
            ← بازگشت
          </button>
          <div className="postMeta">
            <span className="postId">شناسه پست: {post.id}</span>
            <span className="postUserId">کاربر: {post.userId}</span>
          </div>
        </div>
        
        <div className="postContent">
          <h1 className="postTitle">{post.title}</h1>
          <div className="postBody">
            {post.body}
          </div>
        </div>
        
        <div className="postActions">
          <button className="editButton">ویرایش پست</button>
          <button className="deleteButton">حذف پست</button>
        </div>
      </div>
    </div>
  );
};

export default PostDetail;


