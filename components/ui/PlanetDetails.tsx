"use client";

import { useStore } from "@/store/useStore";
import { planets } from "@/data/planets";
import { motion, AnimatePresence } from "framer-motion";
import { X, Thermometer, Ruler, Clock, Globe, Aperture } from "lucide-react";

export default function PlanetDetails() {
    const focusedPlanetName = useStore((state) => state.focusedPlanet);
    const setFocusedPlanet = useStore((state) => state.setFocusedPlanet);

    const planet = planets.find(p => p.name === focusedPlanetName);

    if (!focusedPlanetName) return null;

    return (
        <AnimatePresence>
            {planet && (
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 50, transition: { duration: 0.2 } }}
                    className="absolute top-0 right-0 h-full w-full md:w-[450px] z-20 pointer-events-auto flex flex-col"
                >
                    {/* Glass Panel Background */}
                    <div className="h-full w-full bg-black/60 backdrop-blur-xl border-l border-white/10 p-10 text-white flex flex-col relative overflow-hidden shadow-[-20px_0_50px_rgba(0,0,0,0.5)]">

                        {/* Scanning Line Animation */}
                        <motion.div
                            initial={{ top: "-10%" }}
                            animate={{ top: "110%" }}
                            transition={{ duration: 2, repeat: Infinity, ease: "linear", repeatDelay: 3 }}
                            className="absolute left-0 w-full h-[2px] bg-blue-400/30 blur-[2px] z-0 pointer-events-none"
                        />
                        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5 pointer-events-none" />

                        {/* Top Decoration */}
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50" />


                        {/* Header Section */}
                        <div className="relative z-10 flex justify-between items-start mt-4">
                            <div>
                                <div className="flex items-center gap-2 mb-2">
                                    <Aperture size={14} className="text-blue-400 animate-spin-slow" />
                                    <span className="text-blue-400 text-[10px] tracking-[0.2em] uppercase font-mono">Target Acquired</span>
                                </div>
                                <h1 className="text-6xl font-black uppercase text-transparent bg-clip-text bg-gradient-to-br from-white via-blue-100 to-blue-900/50 drop-shadow-lg tracking-tight">
                                    {planet.name}
                                </h1>
                            </div>
                            <button
                                onClick={() => setFocusedPlanet(null)}
                                className="group p-2 rounded-full hover:bg-white/10 transition-colors border border-transparent hover:border-white/20"
                            >
                                <X size={24} className="text-gray-400 group-hover:text-white transition-colors" />
                            </button>
                        </div>

                        {/* Divider */}
                        <div className="h-px w-full bg-gradient-to-r from-blue-500/50 to-transparent my-8" />

                        {/* Description */}
                        <div className="relative z-10">
                            <h3 className="text-xs font-mono uppercase text-gray-500 mb-2 tracking-widest">Analysis</h3>
                            <p className="text-gray-300 leading-relaxed font-light text-sm border-l-2 border-blue-500/50 pl-4 py-1">
                                {planet.description}
                            </p>
                        </div>

                        {/* Stats Grid */}
                        <div className="mt-8 grid grid-cols-1 gap-3 relative z-10">
                            <h3 className="text-xs font-mono uppercase text-gray-500 mb-1 tracking-widest">Telemetry</h3>
                            <StatItem icon={<Ruler size={16} />} label="Diameter" value={planet.realSize} />
                            <StatItem icon={<Thermometer size={16} />} label="Surface Temp" value={planet.temperature} />
                            <StatItem icon={<Clock size={16} />} label="Orbital Period" value={planet.orbitPeriod} />
                            <StatItem icon={<Globe size={16} />} label="Classification" value={planet.ring ? "Gas Giant" : "Terrestrial"} />
                        </div>

                        {/* Bottom Footer */}
                        <div className="mt-auto pt-8 opacity-40 relative z-10">
                            <div className="flex justify-between text-[9px] font-mono uppercase tracking-widest text-blue-300">
                                <span>ID: {planet.name.substring(0, 3)}-{Math.floor(Math.random() * 9999)}</span>
                                <span>SCAN COMPLETE</span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

function StatItem({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
    return (
        <div className="group flex items-center justify-between bg-white/5 p-3 rounded border border-white/5 hover:border-blue-500/30 hover:bg-blue-900/10 transition-all duration-300">
            <div className="flex items-center gap-3">
                <div className="text-blue-400 opacity-70 group-hover:opacity-100 transition-opacity">
                    {icon}
                </div>
                <div className="text-[10px] text-gray-400 uppercase tracking-widest group-hover:text-blue-200 transition-colors">{label}</div>
            </div>
            <div className="text-sm font-medium font-mono text-white group-hover:text-blue-100 shadow-blue-500/20 drop-shadow-sm">{value}</div>
        </div>
    )
}
