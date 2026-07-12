"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

// Pre-defined SVGs as strings or small components to avoid massive file size
const Pickaxe = () => (
  <svg width="40" height="40" viewBox="0 0 16 16" fill="none">
    <rect x="12" y="1" width="1" height="1" fill="#00FFFF"/><rect x="13" y="2" width="1" height="1" fill="#00FFFF"/><rect x="14" y="3" width="1" height="1" fill="#00FFFF"/><rect x="11" y="2" width="2" height="2" fill="#00FFFF"/><rect x="12" y="3" width="2" height="1" fill="#00FFFF"/><rect x="12" y="4" width="1" height="1" fill="#00FFFF"/><rect x="11" y="4" width="1" height="1" fill="#00FFFF"/><rect x="10" y="3" width="1" height="1" fill="#00FFFF"/><rect x="9" y="2" width="1" height="1" fill="#00FFFF"/><rect x="8" y="1" width="1" height="1" fill="#00FFFF"/><rect x="13" y="1" width="1" height="1" fill="#55FFFF"/><rect x="14" y="2" width="1" height="1" fill="#55FFFF"/><rect x="10" y="5" width="1" height="1" fill="#8B4513"/><rect x="9" y="6" width="1" height="1" fill="#8B4513"/><rect x="8" y="7" width="1" height="1" fill="#8B4513"/><rect x="7" y="8" width="1" height="1" fill="#8B4513"/><rect x="6" y="9" width="1" height="1" fill="#8B4513"/><rect x="5" y="10" width="1" height="1" fill="#8B4513"/><rect x="4" y="11" width="1" height="1" fill="#8B4513"/><rect x="3" y="12" width="1" height="1" fill="#8B4513"/><rect x="2" y="13" width="1" height="1" fill="#8B4513"/>
  </svg>
);

const Creeper = () => (
  <svg width="48" height="48" viewBox="0 0 8 8" fill="none">
    <rect width="8" height="8" fill="#22C55E"/><rect x="1" y="2" width="2" height="2" fill="#000000"/><rect x="5" y="2" width="2" height="2" fill="#000000"/><rect x="3" y="4" width="2" height="3" fill="#000000"/><rect x="2" y="5" width="1" height="3" fill="#000000"/><rect x="5" y="5" width="1" height="3" fill="#000000"/>
  </svg>
);

const Apple = () => (
  <svg width="32" height="32" viewBox="0 0 16 16" fill="none">
    <rect x="7" y="1" width="1" height="2" fill="#8B4513"/><rect x="8" y="2" width="2" height="1" fill="#22C55E"/><rect x="5" y="3" width="6" height="1" fill="#EAB308"/><rect x="4" y="4" width="8" height="1" fill="#FDE047"/><rect x="3" y="5" width="10" height="1" fill="#FACC15"/><rect x="3" y="6" width="10" height="4" fill="#EAB308"/><rect x="4" y="10" width="8" height="1" fill="#EAB308"/><rect x="5" y="11" width="6" height="1" fill="#CA8A04"/>
  </svg>
);

const Heart = () => (
  <svg width="24" height="24" viewBox="0 0 9 9" fill="none">
    <rect x="1" y="1" width="2" height="2" fill="#EF4444"/><rect x="6" y="1" width="2" height="2" fill="#EF4444"/><rect x="0" y="3" width="9" height="2" fill="#EF4444"/><rect x="1" y="5" width="7" height="1" fill="#EF4444"/><rect x="2" y="6" width="5" height="1" fill="#EF4444"/><rect x="3" y="7" width="3" height="1" fill="#EF4444"/><rect x="4" y="8" width="1" height="1" fill="#EF4444"/><rect x="2" y="2" width="1" height="1" fill="#FCA5A5"/><rect x="7" y="2" width="1" height="1" fill="#FCA5A5"/>
  </svg>
);

const Sword = () => (
  <svg width="48" height="48" viewBox="0 0 16 16" fill="none" style={{ transform: "rotate(45deg)" }}>
    <rect x="14" y="1" width="1" height="1" fill="#00FFFF"/><rect x="13" y="1" width="1" height="2" fill="#55FFFF"/><rect x="14" y="2" width="1" height="1" fill="#55FFFF"/><rect x="12" y="2" width="1" height="2" fill="#00FFFF"/><rect x="13" y="3" width="1" height="1" fill="#00FFFF"/><rect x="11" y="3" width="1" height="2" fill="#00FFFF"/><rect x="12" y="4" width="1" height="1" fill="#00FFFF"/><rect x="10" y="4" width="1" height="2" fill="#00FFFF"/><rect x="11" y="5" width="1" height="1" fill="#00FFFF"/><rect x="9" y="5" width="1" height="2" fill="#00FFFF"/><rect x="10" y="6" width="1" height="1" fill="#00FFFF"/><rect x="8" y="6" width="1" height="2" fill="#00FFFF"/><rect x="9" y="7" width="1" height="1" fill="#00FFFF"/><rect x="7" y="7" width="1" height="2" fill="#00FFFF"/><rect x="8" y="8" width="1" height="1" fill="#00FFFF"/><rect x="6" y="8" width="1" height="2" fill="#00FFFF"/><rect x="7" y="9" width="1" height="1" fill="#00FFFF"/><rect x="5" y="9" width="2" height="1" fill="#008080"/><rect x="6" y="10" width="1" height="2" fill="#008080"/><rect x="4" y="10" width="1" height="1" fill="#8B4513"/><rect x="3" y="11" width="1" height="1" fill="#8B4513"/><rect x="2" y="12" width="1" height="1" fill="#8B4513"/><rect x="1" y="13" width="2" height="2" fill="#008080"/>
  </svg>
);

const TerminalLog = ({ cmd }: { cmd: string }) => (
  <div className="bg-black/50 border border-green-500/20 backdrop-blur-sm rounded p-2 font-mono text-xs text-green-400">
    <span className="text-green-600">vikhyat@ai-builder:~$</span> {cmd}
  </div>
);

const items = [
  { type: "pickaxe", component: <Pickaxe />, color: "rgba(34,197,94,0.3)" },
  { type: "creeper", component: <Creeper />, color: "transparent" },
  { type: "apple", component: <Apple />, color: "rgba(234,179,8,0.4)" },
  { type: "heart", component: <Heart />, color: "rgba(239,68,68,0.5)" },
  { type: "sword", component: <Sword />, color: "rgba(6,182,212,0.4)" },
  { type: "term", component: <TerminalLog cmd="./deploy_world.sh --force" />, color: "transparent" },
  { type: "term", component: <TerminalLog cmd="tail -f /var/log/syslog" />, color: "transparent" },
  { type: "term", component: <TerminalLog cmd="docker compose up -d" />, color: "transparent" },
];

export function GlobalMinecraftNodes() {
  const { scrollYProgress } = useScroll();
  const [nodes, setNodes] = useState<any[]>([]);

  useEffect(() => {
    // Generate 40 nodes spread across 0% to 100% of the document height
    const generatedNodes = Array.from({ length: 40 }).map((_, i) => {
      const item = items[Math.floor(Math.random() * items.length)];
      return {
        id: i,
        item,
        // Spread evenly from top to bottom
        top: `${(i * 2.5) + Math.random() * 2}%`,
        // Randomly assign left or right side so they don't block main content
        side: Math.random() > 0.5 ? "left" : "right",
        position: `${2 + Math.random() * 15}%`,
        speed: Math.random() > 0.5 ? "fast" : Math.random() > 0.5 ? "medium" : "slow",
        animRotate: item.type === "pickaxe" || item.type === "sword",
        animScale: item.type === "heart",
        animY: item.type === "apple",
      };
    });
    setNodes(generatedNodes);
  }, []);

  const ySlow = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const yMedium = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);
  const yFast = useTransform(scrollYProgress, [0, 1], ["0%", "-100%"]);
  
  if (nodes.length === 0) return null;

  return (
    // Explicitly giving it height: 100% so it tracks the document body properly in absolute context
    <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-[1]">
      {nodes.map((node) => {
        const yStyle = node.speed === "fast" ? yFast : node.speed === "medium" ? yMedium : ySlow;
        
        let animation = {};
        if (node.animRotate) animation = { rotate: [0, 15, 0] };
        if (node.animScale) animation = { scale: [1, 1.2, 1] };
        if (node.animY) animation = { y: [0, -15, 0] };

        return (
          <motion.div
            key={node.id}
            style={{ 
              y: yStyle, 
              top: node.top,
              [node.side]: node.position
            }}
            className="absolute opacity-30 hidden sm:block"
            animate={Object.keys(animation).length > 0 ? animation : undefined}
            transition={{ duration: 4 + Math.random() * 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <div style={{ filter: node.item.color !== "transparent" ? `drop-shadow(0 0 15px ${node.item.color})` : 'none' }}>
              {node.item.component}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
