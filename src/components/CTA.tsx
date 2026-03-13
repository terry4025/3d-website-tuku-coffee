"use client";

import { motion } from "framer-motion";
import Magnetic from "./Magnetic";

export default function CTA() {
    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#E5E5E5]">
            {/* Animated abstract background */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 90, 0],
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute w-[800px] h-[800px] rounded-full bg-black/5 blur-3xl"
            />
            <motion.div
                animate={{
                    scale: [1, 1.5, 1],
                    rotate: [0, -90, 0],
                }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute w-[600px] h-[600px] rounded-full bg-[#1A1A1A]/5 blur-3xl right-0 top-0"
            />

            <div className="relative z-10 text-center flex flex-col items-center p-8">
                <h2 className="text-5xl md:text-8xl lg:text-9xl font-bold uppercase tracking-tighter mb-8 text-black">
                    Ready to pour?
                </h2>

                <Magnetic strength={50}>
                    <button className="relative group w-48 h-48 bg-black text-white rounded-full flex items-center justify-center overflow-hidden">
                        <div className="absolute inset-0 bg-white translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-in-out mix-blend-difference" />
                        <span className="text-xl font-bold uppercase tracking-widest group-hover:text-black transition-colors duration-500 relative z-10 mix-blend-difference">
                            Shop Now
                        </span>
                    </button>
                </Magnetic>
            </div>
        </section>
    );
}
