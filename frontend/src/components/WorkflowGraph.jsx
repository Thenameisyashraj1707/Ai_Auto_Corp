import React from "react";
import { motion as Motion } from "framer-motion";

const agents = [
  { name: "Planner", icon: "🧠", color: "#00c3ff" },
  { name: "Executor", icon: "⚙️", color: "#bb00ff" },
  { name: "Validator", icon: "🔍", color: "#00ffa6" },
  { name: "Recovery", icon: "🛠", color: "#ff4b4b" }
];

export default function WorkflowGraph() {
  return (
    <div style={styles.container}>
      {agents.map((agent, i) => (
        <Motion.div
          key={agent.name}
          animate={{ y: [0, -6, 0] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.25
          }}
          style={{
            ...styles.node,
            borderColor: agent.color,
            boxShadow: `0 0 15px ${agent.color}`
          }}
        >
          {agent.icon} {agent.name}
        </Motion.div>
      ))}
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "space-around",
    alignItems: "center",
    padding: "25px",
    marginBottom: "25px",
    flexWrap: "wrap",
    gap: "16px"
  },

  node: {
    padding: "14px 26px",
    borderRadius: "12px",
    border: "1px solid",
    fontWeight: "bold",
    color: "white",
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(6px)"
  }
};