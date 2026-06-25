import { Link } from "react-router-dom";

function CTABanner() {
  return (
    <section style={styles.banner}>
      <h2 style={styles.heading}>Ready to Start Learning?</h2>
      <p style={styles.text}>
        Join thousands of learners already growing with SkillPath.
      </p>
      <Link to="/contact" style={styles.btn}>
        Get in Touch
      </Link>
    </section>
  );
}

const styles = {
  banner: {
    backgroundColor: "#0284c7",
    padding: "60px 32px",
    textAlign: "center",
    color: "#fff",
  },
  heading: { fontSize: "28px", margin: "0 0 12px" },
  text: { fontSize: "16px", margin: "0 0 24px", color: "#e0f2fe" },
  btn: {
    backgroundColor: "#fff",
    color: "#0284c7",
    padding: "12px 28px",
    borderRadius: "6px",
    textDecoration: "none",
    fontWeight: "bold",
    fontSize: "15px",
  },
};

export default CTABanner;
