import React from "react";

const DecisionPanel = ({ audit }) => {
  return (
    <div style={styles.card}>
      <h3 style={styles.title}>🧠 Decision Intelligence</h3>

      {audit.map((item, i) => (
        <div key={i} style={styles.audit}>
          <b>{item.step}</b>
          <p>{item.decision}</p>
          <small>{item.reason}</small>
        </div>
      ))}
    </div>
  );
};

export default DecisionPanel;

const styles = {
  card: {
    background: "#112240",
    padding: "20px",
    borderRadius: "12px"
  },
  title: {
    marginBottom: "10px"
  },
  audit: {
    marginBottom: "10px",
    padding: "10px",
    background: "#1e2a47",
    borderRadius: "8px"
  }
};