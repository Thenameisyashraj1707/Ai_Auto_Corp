import React from "react";
import { PieChart, Pie, Cell, Tooltip } from "recharts";

const StatsPanel = ({ success, failed }) => {
  const data = [
    { name: "Success", value: success },
    { name: "Failed", value: failed }
  ];

  return (
    <div style={styles.card}>
      <h3 style={styles.title}>📊 Workflow Stats</h3>

      <PieChart width={240} height={200}>
        <Pie data={data} dataKey="value" outerRadius={75}>
          <Cell fill="#00e5ff" />
          <Cell fill="#ff4d4d" />
        </Pie>
        <Tooltip />
      </PieChart>

      <p>✅ {success} Success</p>
      <p>❌ {failed} Failed</p>
    </div>
  );
};

export default StatsPanel;

const styles = {
  card: {
    background: "#112240",
    padding: "20px",
    borderRadius: "12px"
  },
  title: {
    marginBottom: "10px"
  }
};