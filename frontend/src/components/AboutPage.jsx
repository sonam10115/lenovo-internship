import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function AboutPage() {
  return (
    <div style={styles.page}>
      <Navbar />

      <main style={styles.main}>
        <h1 style={styles.heading}>About SkillPath</h1>
        <p style={styles.text}>
          SkillPath is a modern learning platform designed to help individuals
          build practical, job-ready skills through structured courses and
          real-world projects.
        </p>

        <h2 style={styles.subheading}>Our Purpose</h2>
        <p style={styles.text}>
          We believe learning should be focused, practical, and accessible to
          everyone. SkillPath removes the noise and gives learners clear,
          step-by-step paths to reach their goals — whether it's landing a new
          job, switching careers, or simply picking up a new skill.
        </p>

        <h2 style={styles.subheading}>Key Features</h2>
        <ul style={styles.list}>
          <li>📚 Expert-designed learning paths</li>
          <li>🛠️ Hands-on projects for every course</li>
          <li>📊 Progress tracking dashboard</li>
          <li>🤝 Community support and mentorship</li>
          <li>📱 Mobile-friendly, learn anywhere</li>
        </ul>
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
    maxWidth: "720px",
    margin: "0 auto",
    padding: "60px 24px",
    color: "#f1f5f9",
  },
  heading: { fontSize: "36px", marginBottom: "16px", color: "#38bdf8" },
  subheading: { fontSize: "22px", margin: "32px 0 12px", color: "#e2e8f0" },
  text: {
    fontSize: "16px",
    color: "#94a3b8",
    lineHeight: "1.7",
    marginBottom: "12px",
  },
  list: {
    color: "#94a3b8",
    fontSize: "16px",
    lineHeight: "2",
    paddingLeft: "20px",
  },
};

export default AboutPage;
