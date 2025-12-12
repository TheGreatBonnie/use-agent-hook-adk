"use client";

import { ProverbsCard } from "@/components/proverbs";
import { useFrontendTool } from "@copilotkit/react-core";
import { useAgent } from "@copilotkit/react-core/v2";
import { CopilotKitCSSProperties, CopilotSidebar } from "@copilotkit/react-ui";
import { useState } from "react";
import { AgentController } from "@/components/AgentController";

export default function CopilotKitPage() {
  const [themeColor, setThemeColor] = useState("#6366f1");
  const [showAgentController, setShowAgentController] = useState(false);

  // 🪁 Frontend Actions: https://docs.copilotkit.ai/adk/frontend-actions
  useFrontendTool({
    name: "setThemeColor",
    parameters: [
      {
        name: "themeColor",
        description: "The theme color to set. Make sure to pick nice colors.",
        required: true,
      },
    ],
    handler({ themeColor }) {
      setThemeColor(themeColor);
    },
  });

  return (
    <main
      style={
        { "--copilot-kit-primary-color": themeColor } as CopilotKitCSSProperties
      }>
      <CopilotSidebar
        disableSystemMessage={true}
        clickOutsideToClose={false}
        defaultOpen={true}
        labels={{
          title: "Popup Assistant",
          initial: "👋 Hi, there! You're chatting with an agent.",
        }}
        suggestions={[
          {
            title: "Generative UI",
            message: "Get the weather in San Francisco.",
          },
          {
            title: "Frontend Tools",
            message: "Set the theme to green.",
          },
          {
            title: "Write Agent State",
            message: "Add a proverb about AI.",
          },
          {
            title: "Update Agent State",
            message:
              "Please remove 1 random proverb from the list if there are any.",
          },
          {
            title: "Read Agent State",
            message: "What are the proverbs?",
          },
        ]}>
        {/* 🤖 Agent Controller Toggle */}
        <button
          onClick={() => setShowAgentController(!showAgentController)}
          className="fixed top-4 left-4 z-40 bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-full text-white font-medium shadow-lg transition-all">
          {showAgentController ? "✕ Hide" : "🤖"} Agent Controller
        </button>

        {/* Agent Controller Component */}
        {showAgentController && <AgentController />}

        <YourMainContent themeColor={themeColor} />
      </CopilotSidebar>
    </main>
  );
}

function YourMainContent({ themeColor }: { themeColor: string }) {
  const { agent } = useAgent({
    agentId: "my_agent",
  });

  return (
    <div
      style={{ backgroundColor: themeColor }}
      className="h-screen flex justify-center items-center flex-col transition-colors duration-300">
      {/* Agent status indicator */}
      <div className="flex justify-center mb-4">
        <span
          className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs ${
            agent?.isRunning
              ? "bg-yellow-500/20 text-yellow-200"
              : "bg-green-500/20 text-green-200"
          }`}>
          <span
            className={`w-2 h-2 rounded-full ${
              agent?.isRunning ? "bg-yellow-400 animate-pulse" : "bg-green-400"
            }`}></span>
          Agent: {agent?.isRunning ? "Running" : "Idle"}
        </span>
      </div>

      <hr className="border-white/20 my-6" />
      <ProverbsCard state={agent.state} setState={agent.setState} />
    </div>
  );
}
