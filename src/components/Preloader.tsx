"use client";

import { motion } from "framer-motion";

export default function Preloader({ isLoading }: { isLoading: boolean }) {
    return (
        <motion.div
            initial={{ y: 0 }}
            animate={{ y: isLoading ? 0 : "-100%" }}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }} // Custom awwwards-y cubic bezier
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black text-white"
        >
            <div className="flex flex-col items-center">
                <h1 className="text-4xl md:text-6xl font-bold uppercase tracking-widest text-center overflow-hidden">
                    <motion.span
                        initial={{ y: "100%" }}
                        animate={{ y: isLoading ? "0%" : "100%" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="block"
                    >
                        Tuku Coffee
                    </motion.span>
                </h1>
                <motion.div
                    className="mt-8 h-1 bg-white/20 w-48 relative overflow-hidden rounded-full"
                    initial={{ opacity: 1 }}
                    animate={{ opacity: isLoading ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <motion.div
                        className="absolute inset-y-0 left-0 bg-white"
                        initial={{ width: "0%" }}
                        animate={{ width: isLoading ? "60%" : "100%" }}
                        transition={{ duration: isLoading ? 2 : 0.5, ease: "easeInOut" }}
                    />
                </motion.div>
            </div>
        </motion.div>
    );
}
