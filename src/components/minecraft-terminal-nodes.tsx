"use client";

import { motion } from "framer-motion";

export function MinecraftTerminalNodes() {
  // Animation config for slow, floating elements
  const floatingVariants = {
    animate: (i: number) => ({
      y: [0, -20, 0],
      rotate: [0, 5, -5, 0],
      transition: {
        duration: 6 + (i % 4),
        repeat: Infinity,
        ease: "easeInOut",
        delay: i * 0.5,
      },
    }),
  };

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      
      {/* 1. Terminal Log: Docker */}
      <motion.div
        custom={1}
        variants={floatingVariants}
        initial="initial"
        animate="animate"
        className="absolute top-[20%] left-[10%] hidden md:block opacity-40"
      >
        <div className="bg-black/50 border border-green-500/20 backdrop-blur-sm rounded p-2 font-mono text-xs text-green-400">
          <span className="text-green-600">vikhyat@ai-builder:~$</span> docker compose up -d
        </div>
      </motion.div>

      {/* 2. Minecraft SVG: Diamond Pickaxe */}
      <motion.div
        custom={2}
        variants={floatingVariants}
        initial="initial"
        animate="animate"
        className="absolute top-[15%] right-[15%] opacity-30 drop-shadow-[0_0_15px_rgba(34,197,94,0.3)]"
      >
        <svg width="40" height="40" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Pickaxe Head (Diamond) */}
          <rect x="12" y="1" width="1" height="1" fill="#00FFFF"/>
          <rect x="13" y="2" width="1" height="1" fill="#00FFFF"/>
          <rect x="14" y="3" width="1" height="1" fill="#00FFFF"/>
          <rect x="11" y="2" width="2" height="2" fill="#00FFFF"/>
          <rect x="12" y="3" width="2" height="1" fill="#00FFFF"/>
          <rect x="12" y="4" width="1" height="1" fill="#00FFFF"/>
          <rect x="11" y="4" width="1" height="1" fill="#00FFFF"/>
          <rect x="10" y="3" width="1" height="1" fill="#00FFFF"/>
          <rect x="9" y="2" width="1" height="1" fill="#00FFFF"/>
          <rect x="8" y="1" width="1" height="1" fill="#00FFFF"/>
          
          <rect x="13" y="1" width="1" height="1" fill="#55FFFF"/>
          <rect x="14" y="2" width="1" height="1" fill="#55FFFF"/>
          
          {/* Wood Handle */}
          <rect x="10" y="5" width="1" height="1" fill="#8B4513"/>
          <rect x="9" y="6" width="1" height="1" fill="#8B4513"/>
          <rect x="8" y="7" width="1" height="1" fill="#8B4513"/>
          <rect x="7" y="8" width="1" height="1" fill="#8B4513"/>
          <rect x="6" y="9" width="1" height="1" fill="#8B4513"/>
          <rect x="5" y="10" width="1" height="1" fill="#8B4513"/>
          <rect x="4" y="11" width="1" height="1" fill="#8B4513"/>
          <rect x="3" y="12" width="1" height="1" fill="#8B4513"/>
          <rect x="2" y="13" width="1" height="1" fill="#8B4513"/>
          
          {/* Outline / Detail */}
          <rect x="9" y="5" width="1" height="1" fill="#5C3A21"/>
          <rect x="8" y="6" width="1" height="1" fill="#5C3A21"/>
          <rect x="7" y="7" width="1" height="1" fill="#5C3A21"/>
          <rect x="6" y="8" width="1" height="1" fill="#5C3A21"/>
          <rect x="5" y="9" width="1" height="1" fill="#5C3A21"/>
        </svg>
      </motion.div>

      {/* 3. Terminal Log: Build */}
      <motion.div
        custom={3}
        variants={floatingVariants}
        initial="initial"
        animate="animate"
        className="absolute top-[60%] right-[10%] hidden lg:block opacity-40"
      >
        <div className="bg-black/50 border border-green-500/20 backdrop-blur-sm rounded p-2 font-mono text-xs text-green-400">
          <span className="text-green-600">vikhyat@ai-builder:~$</span> ./deploy_world.sh --force
        </div>
      </motion.div>

      {/* 4. Minecraft SVG: Creeper Face */}
      <motion.div
        custom={4}
        variants={floatingVariants}
        initial="initial"
        animate="animate"
        className="absolute top-[70%] left-[15%] opacity-20"
      >
        <svg width="48" height="48" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="8" height="8" fill="#22C55E"/>
          {/* Eyes */}
          <rect x="1" y="2" width="2" height="2" fill="#000000"/>
          <rect x="5" y="2" width="2" height="2" fill="#000000"/>
          {/* Mouth */}
          <rect x="3" y="4" width="2" height="3" fill="#000000"/>
          <rect x="2" y="5" width="1" height="3" fill="#000000"/>
          <rect x="5" y="5" width="1" height="3" fill="#000000"/>
        </svg>
      </motion.div>

      {/* 5. Terminal Log: System */}
      <motion.div
        custom={5}
        variants={floatingVariants}
        initial="initial"
        animate="animate"
        className="absolute top-[80%] right-[30%] hidden md:block opacity-30"
      >
        <div className="bg-black/50 border border-green-500/20 backdrop-blur-sm rounded p-2 font-mono text-xs text-green-400">
          <span className="text-green-600">vikhyat@ai-builder:~$</span> tail -f /var/log/syslog
        </div>
      </motion.div>
    </div>
  );
}
