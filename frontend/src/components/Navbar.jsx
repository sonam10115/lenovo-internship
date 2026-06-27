import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.nav}>
      <div style={styles.brand}>
        <Link to="/" style={styles.brandLink}>
          SkillPath
        </Link>
      </div>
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
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "14px 32px",
    backgroundColor: "#1e293b",
    color: "#fff",
  },
  brand: { fontSize: "22px", fontWeight: "bold" },
  brandLink: { color: "#38bdf8", textDecoration: "none" },
  links: { display: "flex", gap: "24px" },
  link: { color: "#cbd5e1", textDecoration: "none", fontSize: "15px" },
};

export default Navbar;
