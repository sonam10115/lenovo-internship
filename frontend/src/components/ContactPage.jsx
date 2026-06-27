import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, subject, message } = form;
    if (!name || !email || !subject || !message) {
      setError("Please fill in all fields before submitting.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <div style={styles.page}>
      <Navbar />

      <main style={styles.main}>
        <h1 style={styles.heading}>Contact Us</h1>
        <p style={styles.subtext}>
          Have a question? We'd love to hear from you.
        </p>

        {submitted ? (
          <div style={styles.successBox}>
            ✅ Thank you, <strong>{form.name}</strong>! Your message has been
            sent successfully.
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={styles.form}>
            {error && <p style={styles.error}>{error}</p>}

            <label style={styles.label}>Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
              style={styles.input}
            />

            <label style={styles.label}>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="your@email.com"
              style={styles.input}
            />

            <label style={styles.label}>Subject</label>
            <input
              type="text"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="What's this about?"
              style={styles.input}
            />

            <label style={styles.label}>Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Write your message here..."
              rows={5}
              style={{ ...styles.input, resize: "vertical" }}
            />

            <button type="submit" style={styles.btn}>
              Send Message
            </button>
          </form>
        )}
      </main>

      <Footer />
    </div>
  );
}

const styles = {
  page: {
    backgroundColor: "#0f172a",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
  },
  main: {
    flex: 1,
    maxWidth: "560px",
    margin: "0 auto",
    padding: "60px 24px",
    width: "100%",
  },
  heading: { color: "#38bdf8", fontSize: "32px", marginBottom: "8px" },
  subtext: { color: "#94a3b8", fontSize: "15px", marginBottom: "32px" },
  form: { display: "flex", flexDirection: "column", gap: "12px" },
  label: { color: "#cbd5e1", fontSize: "14px", marginBottom: "2px" },
  input: {
    padding: "10px 14px",
    borderRadius: "6px",
    border: "1px solid #334155",
    backgroundColor: "#1e293b",
    color: "#f1f5f9",
    fontSize: "14px",
    outline: "none",
    width: "100%",
    boxSizing: "border-box",
  },
  btn: {
    backgroundColor: "#38bdf8",
    color: "#0f172a",
    padding: "12px",
    borderRadius: "6px",
    border: "none",
    fontWeight: "bold",
    fontSize: "15px",
    cursor: "pointer",
    marginTop: "8px",
  },
  error: { color: "#f87171", fontSize: "14px", margin: "0 0 8px" },
  successBox: {
    backgroundColor: "#166534",
    color: "#bbf7d0",
    padding: "20px 24px",
    borderRadius: "8px",
    fontSize: "16px",
    lineHeight: "1.6",
  },
};

export default ContactPage;
