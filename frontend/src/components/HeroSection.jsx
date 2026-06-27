import { Link } from "react-router-dom";

function HeroSection() {
  return (
    <section style={styles.hero}>
      <h1 style={styles.heading}>Learn Skills That Matter</h1>
      <p style={styles.subtext}>
        SkillPath helps you build real-world skills through structured learning
        paths, hands-on projects, and expert guidance.
      </p>
      <div style={styles.buttons}>
        <Link to="/about" style={styles.primaryBtn}>
          Get Started
        </Link>
        <Link to="/contact" style={styles.secondaryBtn}>
          Contact Us
        </Link>
      </div>
    </section>
  );
}

const styles = {
  hero: {
    backgroundColor: "#0f172a",
    color: "#fff",
    padding: "80px 32px",
    textAlign: "center",
  },
  heading: { fontSize: "42px", margin: "0 0 16px", color: "#f1f5f9" },
  subtext: {
    fontSize: "18px",
    color: "#94a3b8",
    maxWidth: "560px",
    margin: "0 auto 32px",
    lineHeight: "1.6",
  },
  buttons: {
    display: "flex",
    gap: "16px",
    justifyContent: "center",
    flexWrap: "wrap",
  },
  primaryBtn: {
    backgroundColor: "#38bdf8",
    color: "#0f172a",
    padding: "12px 28px",
    borderRadius: "6px",
    textDecoration: "none",
    fontWeight: "bold",
    fontSize: "15px",
  },
  secondaryBtn: {
    border: "2px solid #38bdf8",
    color: "#38bdf8",
    padding: "12px 28px",
    borderRadius: "6px",
    textDecoration: "none",
    fontSize: "15px",
  },
};

export default HeroSection;
