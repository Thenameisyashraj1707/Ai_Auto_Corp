import { motion as Motion } from "framer-motion";

const agentColors = {
  Planner: "border-cyan-400/30 bg-cyan-400/5",
  Executor: "border-purple-400/30 bg-purple-400/5",
  Validator: "border-green-400/30 bg-green-400/5",
  Recovery: "border-orange-400/30 bg-orange-400/5",
  System: "border-gray-400/30 bg-gray-400/5"
};

const agentTextColors = {
  Planner: "text-cyan-400",
  Executor: "text-purple-400",
  Validator: "text-green-400",
  Recovery: "text-orange-400",
  System: "text-gray-400"
};

export default function AgentMessage({
  agent,
  emoji,
  message,
  timestamp
}) {
  return (
    <Motion.div
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.25 }}
      className="flex gap-3 py-2"
    >
      <div className="flex h-9 w-9 items-center justify-center rounded-full border bg-white/5 text-lg">
        {emoji}
      </div>

      <div className="flex-1">

        <div className="flex items-center gap-2 mb-1">

          <span
            className={`text-xs font-semibold tracking-wide ${
              agentTextColors[agent] || "text-white"
            }`}
          >
            {agent}
          </span>

          <span className="text-[10px] opacity-50">
            {timestamp}
          </span>

        </div>

        <div
          className={`rounded-lg border px-3 py-2 text-sm ${
            agentColors[agent] || "border-white/10 bg-white/5"
          }`}
        >
          {message}
        </div>

      </div>
    </Motion.div>
  );
}