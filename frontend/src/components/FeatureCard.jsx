function FeatureCard({ icon, title, description }) {
  return (
    <div style={styles.card}>
      <div style={styles.icon}>{icon}</div>
      <h3 style={styles.title}>{title}</h3>
      <p style={styles.desc}>{description}</p>
    </div>
  );
}

const styles = {
  card: {
    backgroundColor: "#1e293b",
    borderRadius: "10px",
    padding: "28px 24px",
    flex: "1 1 220px",
    maxWidth: "280px",
    textAlign: "center",
    color: "#f1f5f9",
  },
  icon: { fontSize: "36px", marginBottom: "12px" },
  title: { fontSize: "18px", margin: "0 0 10px", color: "#f1f5f9" },
  desc: { fontSize: "14px", color: "#94a3b8", lineHeight: "1.6", margin: 0 },
};

export default FeatureCard;
