import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div style={styles.page}>
      <h1 style={styles.code}>404</h1>
      <h2 style={styles.title}>Page Not Found</h2>
      <p style={styles.text}>
        Oops! The page you're looking for doesn't exist or has been moved.
      </p>
      <Link to="/" style={styles.btn}>
        Back to Home
      </Link>
    </div>
  );
}

const styles = {
  page: {
    backgroundColor: "#0f172a",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    padding: "32px",
    color: "#f1f5f9",
  },
  code: {
    fontSize: "96px",
    margin: "0 0 8px",
    color: "#38bdf8",
    fontWeight: "bold",
  },
  title: { fontSize: "28px", margin: "0 0 16px", color: "#e2e8f0" },
  text: {
    fontSize: "16px",
    color: "#94a3b8",
    marginBottom: "32px",
    maxWidth: "400px",
  },
  btn: {
    backgroundColor: "#38bdf8",
    color: "#0f172a",
    padding: "12px 28px",
    borderRadius: "6px",
    textDecoration: "none",
    fontWeight: "bold",
    fontSize: "15px",
  },
};

export default NotFoundPage;
