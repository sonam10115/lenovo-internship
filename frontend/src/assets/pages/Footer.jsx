import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer style={styles.footer}>
      <p style={styles.text}>© 2024 SkillPath. All rights reserved.</p>
      <div style={styles.links}>
        <Link to="/" style={styles.link}>
          Home
        </Link>
        <Link to="/about" style={styles.link}>
          About
        </Link>
        <Link to="/contact" style={styles.link}>
          Contact
        </Link>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: "#1e293b",
    color: "#94a3b8",
    padding: "20px 32px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "12px",
  },
  text: { margin: 0, fontSize: "14px" },
  links: { display: "flex", gap: "20px" },
  link: { color: "#94a3b8", textDecoration: "none", fontSize: "14px" },
};

export default Footer;
