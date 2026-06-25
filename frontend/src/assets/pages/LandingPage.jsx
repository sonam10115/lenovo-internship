import HeroSection from "../components/HeroSection";
import FeatureCard from "../components/FeatureCard";
import TestimonialSection from "../components/TestimonialSection";
import CTABanner from "../components/CTABanner";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const features = [
  {
    icon: "🎯",
    title: "Structured Paths",
    description: "Follow clear learning paths built by industry experts.",
  },
  {
    icon: "💡",
    title: "Hands-on Projects",
    description: "Build real projects that go straight into your portfolio.",
  },
  {
    icon: "📈",
    title: "Track Progress",
    description: "Monitor your growth with simple progress tracking.",
  },
  {
    icon: "🌐",
    title: "Learn Anywhere",
    description: "Access all content from any device, anytime.",
  },
];

function LandingPage() {
  return (
    <div>
      <Navbar />
      <HeroSection />

      <section style={styles.featuresSection}>
        <h2 style={styles.sectionTitle}>Why Choose SkillPath?</h2>
        <div style={styles.featuresGrid}>
          {features.map((f, i) => (
            <FeatureCard
              key={i}
              icon={f.icon}
              title={f.title}
              description={f.description}
            />
          ))}
        </div>
      </section>

      <TestimonialSection />
      <CTABanner />
      <Footer />
    </div>
  );
}

const styles = {
  featuresSection: {
    backgroundColor: "#0f172a",
    padding: "60px 32px",
    textAlign: "center",
  },
  sectionTitle: { color: "#f1f5f9", fontSize: "28px", marginBottom: "36px" },
  featuresGrid: {
    display: "flex",
    gap: "20px",
    justifyContent: "center",
    flexWrap: "wrap",
  },
};

export default LandingPage;
