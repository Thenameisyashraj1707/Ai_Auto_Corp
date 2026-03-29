import React from "react";

const AgentCard = ({ title, icon, description, color }) => {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.05)",
        borderRadius: "14px",
        padding: "20px",
        textAlign: "center",
        border: `1px solid ${color}`,
        boxShadow: `0 0 12px ${color}66`
      }}
    >
      <div style={{ fontSize: "28px" }}>{icon}</div>

      <h3 style={{ color, marginTop: "8px" }}>{title}</h3>

      <p style={{ opacity: 0.7 }}>{description}</p>
    </div>
  );
};

export default AgentCard;