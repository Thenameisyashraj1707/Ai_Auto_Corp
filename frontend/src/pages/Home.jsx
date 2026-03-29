/* eslint-disable no-unused-vars */
import React from "react";
import { motion as Motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div style={styles.wrapper}>
      
      {/* BACKGROUND */}
      <div style={styles.bg}></div>

      <div style={styles.container}>

        {/* HERO */}
        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={styles.hero}
        >
          <h1 style={styles.title}>🚀 AutoCorp AI</h1>

          <p style={styles.subtitle}>
            Next-gen AI-powered Multi-Agent Workflow Automation System
          </p>

          <Motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/dashboard")}
            style={styles.button}
          >
            Enter AI Dashboard ⚡
          </Motion.button>
        </Motion.div>

        {/* FEATURES */}
        <div style={styles.features}>
          {cards.map((card, i) => (
            <Motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              style={styles.card}
            >
              <div style={styles.icon}>{card.icon}</div>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </Motion.div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Home;

// ---------------- DATA ----------------
const cards = [
  {
    icon: "🧠",
    title: "Planner Agent",
    desc: "Breaks complex problems into structured steps"
  },
  {
    icon: "⚙️",
    title: "Executor Agent",
    desc: "Executes tasks automatically"
  },
  {
    icon: "🔍",
    title: "Validator Agent",
    desc: "Ensures correctness & reliability"
  },
  {
    icon: "🛠",
    title: "Recovery Agent",
    desc: "Self-heals failures intelligently"
  }
];

// ---------------- STYLES ----------------
const styles = {
  wrapper: {
    minHeight: "100vh",
    background: "#020c1b",
    position: "relative",
    overflowX: "hidden"
  },

  bg: {
    position: "absolute",
    width: "100%",
    height: "100%",
    background:
      "radial-gradient(circle at 20% 20%, #00c3ff22, transparent), radial-gradient(circle at 80% 80%, #00ffcc22, transparent)",
    zIndex: 0
  },

  container: {
    position: "relative",
    zIndex: 2,
    paddingTop: "140px",  // ✅ MAIN FIX (prevents navbar overlap)
    paddingBottom: "40px",
    paddingLeft: "20px",
    paddingRight: "20px",
    color: "white",
    textAlign: "center"
  },

  hero: {
    marginBottom: "40px"
  },

  title: {
    fontSize: "44px",
    marginBottom: "10px",
    background: "linear-gradient(90deg,#00ffcc,#00c3ff)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent"
  },

  subtitle: {
    opacity: 0.8,
    fontSize: "15px"
  },

  button: {
    marginTop: "20px",
    padding: "10px 26px",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(90deg,#00ffcc,#00c3ff)",
    fontWeight: "bold",
    cursor: "pointer",
    boxShadow: "0 0 15px #00c3ff"
  },

  features: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap",
    marginTop: "30px"
  },

  card: {
    padding: "18px",
    borderRadius: "12px",
    width: "200px",
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(10px)",
    textAlign: "center",
    boxShadow: "0 0 12px rgba(0,255,255,0.12)"
  },

  icon: {
    fontSize: "26px",
    marginBottom: "8px"
  }
};