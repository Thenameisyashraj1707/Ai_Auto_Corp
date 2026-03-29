import { useEffect, useRef, useState } from "react";
import WorkflowGraph from "../components/WorkflowGraph";
import DecisionPanel from "../components/DecisionPanel";
import StatsPanel from "../components/StatsPanel";
import AgentMessage from "../components/AgentMessage";

const emojiMap = {
  Planner: "🧠",
  Executor: "⚙️",
  Validator: "🔍",
  Recovery: "🛠",
  System: "🤖"
};

export default function Dashboard() {

  const socketRef = useRef(null);

  const [logs, setLogs] = useState([]);
  const [decisions, setDecisions] = useState([]);
  const [workflow, setWorkflow] = useState("employee");
  const [isRunning, setIsRunning] = useState(false);
  const [activeStep, setActiveStep] = useState(-1);

  useEffect(() => {

    const ws = new WebSocket("ws://127.0.0.1:8000/ws");

    ws.onopen = () => console.log("✅ WebSocket connected");

    ws.onmessage = (event) => {

      const msg = JSON.parse(event.data);

      if (msg.type === "log") {

        setLogs(prev => [
          ...prev,
          {
            id: Date.now().toString(),
            agent: msg.data.agent,
            emoji: emojiMap[msg.data.agent],
            message: msg.data.message,
            timestamp: new Date().toLocaleTimeString()
          }
        ]);

        const agentOrder = ["Planner","Executor","Validator","Recovery"];

        const index = agentOrder.indexOf(msg.data.agent);

        if(index !== -1) setActiveStep(index);

      }

      if (msg.type === "audit") {

        setDecisions(prev => [
          ...prev,
          {
            id: Date.now().toString(),
            step: msg.data.step,
            decision: msg.data.decision,
            reason: msg.data.reason
          }
        ]);

      }

      if (msg.type === "end") {

        setIsRunning(false);
        setActiveStep(-1);

      }

    };

    socketRef.current = ws;

    return () => ws.close();

  }, []);

  const runWorkflow = () => {

    setLogs([]);
    setDecisions([]);
    setActiveStep(0);
    setIsRunning(true);

    socketRef.current.send(workflow);

  };

  return (

    <div className="min-h-screen px-6 pt-24 pb-10 space-y-6">

      {/* HEADER */}

      <div className="flex items-center gap-4">

        <select
          value={workflow}
          onChange={(e)=>setWorkflow(e.target.value)}
          className="glass-card px-4 py-2 text-sm"
        >
          <option value="employee">Employee Onboarding</option>
          <option value="bug">Bug Fixing</option>
          <option value="support">Customer Support</option>
          <option value="devops">DevOps Deployment</option>
        </select>

        <button
          onClick={runWorkflow}
          className="neon-glow-btn px-5 py-2 rounded-lg text-sm"
        >
          Run Workflow ⚡
        </button>

      </div>


      {/* WORKFLOW GRAPH */}

      <WorkflowGraph
        isRunning={isRunning}
        activeStep={activeStep}
      />


      {/* MAIN GRID */}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* CHAT PANEL */}

        <div className="glass-card p-5 lg:col-span-2">

          <h3 className="text-sm font-semibold uppercase mb-4 neon-text">
            Multi-Agent Conversation
          </h3>

          <div className="space-y-2 max-h-[500px] overflow-y-auto">

            {logs.map(log => (

              <AgentMessage
                key={log.id}
                {...log}
              />

            ))}

          </div>

        </div>


        {/* DECISION PANEL */}

        <DecisionPanel decisions={decisions} />

      </div>


      {/* STATS */}

      <StatsPanel />

    </div>

  );

}