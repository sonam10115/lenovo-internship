const testimonials = [
  {
    name: "Priya Sharma",
    role: "Frontend Developer",
    text: "SkillPath helped me land my first dev job in just 4 months!",
  },
  {
    name: "Arjun Mehta",
    role: "UX Designer",
    text: "The structured paths made learning design so much easier and focused.",
  },
  {
    name: "Sara Khan",
    role: "Data Analyst",
    text: "Amazing content and real projects. I felt job-ready after completing my path.",
  },
];

function TestimonialSection() {
  return (
    <section style={styles.section}>
      <h2 style={styles.heading}>What Our Learners Say</h2>
      <div style={styles.grid}>
        {testimonials.map((t, i) => (
          <div key={i} style={styles.card}>
            <p style={styles.text}>"{t.text}"</p>
            <p style={styles.name}>{t.name}</p>
            <p style={styles.role}>{t.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const styles = {
  section: {
    backgroundColor: "#0f172a",
    padding: "60px 32px",
    textAlign: "center",
  },
  heading: { color: "#f1f5f9", fontSize: "28px", marginBottom: "36px" },
  grid: {
    display: "flex",
    gap: "20px",
    justifyContent: "center",
    flexWrap: "wrap",
  },
  card: {
    backgroundColor: "#1e293b",
    borderRadius: "10px",
    padding: "24px 20px",
    maxWidth: "280px",
    flex: "1 1 220px",
    textAlign: "left",
  },
  text: {
    color: "#cbd5e1",
    fontSize: "14px",
    lineHeight: "1.6",
    marginBottom: "16px",
  },
  name: {
    color: "#38bdf8",
    fontWeight: "bold",
    margin: "0 0 4px",
    fontSize: "14px",
  },
  role: { color: "#64748b", fontSize: "13px", margin: 0 },
};

export default TestimonialSection;
