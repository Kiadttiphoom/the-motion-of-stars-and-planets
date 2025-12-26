"use client";

import PlanetDetails from "./PlanetDetails";
import { useStore } from "@/store/useStore";
import { motion } from "framer-motion";

export default function HUD() {
    const focusedPlanet = useStore(state => state.focusedPlanet);

    return (
        <>
            <PlanetDetails />

            {/* Top Bar / Cockpit Header */}
            <header className="absolute top-0 left-0 w-full p-6 flex justify-between items-start pointer-events-none z-10 select-none">
                {/* Top Left Corner */}
                <div className="flex flex-col relative">
                    <div className="absolute -top-6 -left-6 w-16 h-16 border-t-2 border-l-2 border-blue-500/50 rounded-tl-xl" />
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-3"
                    >
                        <div className="w-2 h-2 bg-blue-500 animate-pulse rounded-full shadow-[0_0_10px_#3b82f6]" />
                        <h1 className="text-2xl font-bold tracking-[0.2em] text-white uppercase font-mono">
                            Solar<span className="text-blue-500">System</span>
                        </h1>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.7 }}
                        transition={{ delay: 0.5 }}
                        className="text-[10px] text-blue-300 tracking-[0.3em] mt-1 font-mono"
                    >
                        INTERACTIVE DASHBOARD v2.0
                    </motion.div>
                </div>

                {/* Top Right Data Block */}
                <div className="flex flex-col items-end font-mono text-xs text-blue-400/70 relative">
                    <div className="absolute -top-6 -right-6 w-16 h-16 border-t-2 border-r-2 border-blue-500/50 rounded-tr-xl" />
                    <div className="flex gap-4">
                        <div className="flex flex-col items-end">
                            <span className="text-[9px] uppercase tracking-wider opacity-50">SYS.STATUS</span>
                            <span className="text-blue-200">ONLINE</span>
                        </div>
                        <div className="flex flex-col items-end">
                            <span className="text-[9px] uppercase tracking-wider opacity-50">SIM.SPEED</span>
                            <span className="text-blue-200">1.0x</span>
                        </div>
                        <div className="flex flex-col items-end">
                            <span className="text-[9px] uppercase tracking-wider opacity-50">FPS</span>
                            <span className="text-blue-200">60</span>
                        </div>
                    </div>
                </div>
            </header>

            {/* Bottom Bar / Status Line */}
            <div className="absolute bottom-0 left-0 w-full p-6 flex justify-between items-end pointer-events-none z-10 select-none">
                {/* Bottom Left */}
                <div className="relative">
                    <div className="absolute -bottom-6 -left-6 w-16 h-16 border-b-2 border-l-2 border-blue-500/50 rounded-bl-xl" />
                    <div className="text-[9px] text-blue-500/50 font-mono tracking-widest">
                        COORDINATES: <span className="text-blue-300">45.231, -12.992</span>
                    </div>
                </div>

                {/* Bottom Right */}
                <div className="relative">
                    <div className="absolute -bottom-6 -right-6 w-16 h-16 border-b-2 border-r-2 border-blue-500/50 rounded-br-xl" />
                </div>
            </div>

            {/* Central Cursor / Instructions (Hide if focused) */}
            {!focusedPlanet && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none flex flex-col items-center justify-center gap-4"
                >
                    {/* Crosshair Center */}
                    <div className="w-12 h-12 border border-blue-500/30 rounded-full flex items-center justify-center relative">
                        <div className="w-1 h-1 bg-blue-500" />
                        <div className="absolute inset-0 border-t border-b border-blue-500/10 scale-150 rotate-45" />
                        <div className="absolute inset-0 border-l border-r border-blue-500/10 scale-150 rotate-45" />
                    </div>

                    <p className="text-blue-200/50 text-xs tracking-[0.3em] uppercase animate-pulse font-mono mt-20">
                        Select Target
                    </p>
                </motion.div>
            )}
        </>
    );
}
