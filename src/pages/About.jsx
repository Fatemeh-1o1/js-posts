export default function About() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>درباره ما</h1>
      <div style={styles.card}>
        <p style={styles.text}>
          این وب‌سایت با هدف مدیریت و اشتراک‌گذاری پست‌ها ساخته شده است. شما می‌توانید
          به راحتی پست‌های خود را اضافه، ویرایش و حذف کنید و با دوستان خود به اشتراک بگذارید.
        </p>
        <p style={styles.text}>
          تیم توسعه ما همواره در تلاش است تا تجربه کاربری ساده و لذت‌بخشی را برای شما فراهم کند.
          ما از نظرات و پیشنهادات شما استقبال می‌کنیم!
        </p>
        <p style={styles.contact}>
          برای ارتباط با ما: <strong>support@example.com</strong>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "700px",
    margin: "50px auto",
    padding: "20px",
    fontFamily: "Tahoma, sans-serif",
    lineHeight: "1.6",
  },
  title: {
    color: "#22349c",
    textAlign: "center",
    fontSize: "32px",
    marginBottom: "20px",
    fontWeight: "bold",
  },
  card: {
    background: "rgba(255, 255, 255, 0.1)", // شیشه‌ای شفاف
    backdropFilter: "blur(10px)",           // بلور پس‌زمینه
    borderRadius: "15px",
    padding: "25px",
    boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)", // سایه
    border: "1px solid rgba(255, 255, 255, 0.2)",
  },
  text: {
    marginBottom: "15px",
    fontSize: "18px",
    color: "#ffffff",
  },
  contact: {
    marginTop: "30px",
    fontSize: "16px",
    textAlign: "center",
    color: "#7788eaff",
    fontWeight:"bold"
  },
};
