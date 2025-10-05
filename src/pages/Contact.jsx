import { useState } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !message) {
      alert("لطفاً تمام فیلدها را پر کنید");
      return;
    }
    setSuccess("پیام شما با موفقیت ارسال شد! 🎉");
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>ارتباط با ما</h2>

      <div style={styles.infoBox}>
        <p><strong>ایمیل:</strong> support@example.com</p>
        <p><strong>تلفن:</strong> 021-12345678</p>
        <p><strong>آدرس:</strong> تبریز</p>
      </div>

      <form style={styles.form} onSubmit={handleSubmit}>
        <input
          style={styles.input}
          type="text"
          placeholder="نام و نام خانوادگی"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          style={styles.input}
          type="email"
          placeholder="ایمیل"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <textarea
          style={styles.textarea}
          placeholder="پیام شما"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button style={styles.button} type="submit">ارسال پیام</button>
        {success && <p style={styles.success}>{success}</p>}
      </form>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "600px",
    margin: "50px auto",
    padding: "20px",
    fontFamily: "Tahoma, sans-serif",
  },
  title: {
    textAlign: "center",
    marginBottom: "30px",
    fontSize: "28px",
    color: "#22349c",
    fontWeight:"bold"
  },
  infoBox: {
    backgroundColor: "#f1f1f1",
    padding: "15px 20px",
    borderRadius: "8px",
    marginBottom: "30px",
    lineHeight: "1.6",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  input: {
    padding: "10px",
    fontSize: "16px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  textarea: {
    padding: "10px",
    fontSize: "16px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    resize: "vertical",
    minHeight: "100px",
  },
  button: {
    padding: "12px",
    fontSize: "16px",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "#22349c",
    color: "#fff",
    cursor: "pointer",
    transition: "0.3s",
  },
  success: {
    color: "green",
    marginTop: "10px",
    textAlign: "center",
    fontWeight: "bold",
  },
};
