"use client";

import { motion } from "framer-motion";

export default function BentoGrid() {
    return (
        <div className="w-full max-w-7xl mx-auto p-4 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[300px] md:auto-rows-[400px]">

            {/* Large features item */}
            <motion.div
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="md:col-span-2 relative rounded-3xl overflow-hidden bg-black/5 flex flex-col justify-end p-8 group"
            >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
                <img src="/sequence/ezgif-frame-005.jpg" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Tuku Roasting" />
                <div className="relative z-20 text-white">
                    <h3 className="text-3xl font-bold uppercase tracking-tighter mb-2">Artisan Roasting</h3>
                    <p className="text-white/80 max-w-md">Every bean is meticulously roasted to bring out its unique flavor profile, ensuring a perfect cup every time.</p>
                </div>
            </motion.div>

            {/* Small item 1 */}
            <motion.div
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
                className="relative rounded-3xl overflow-hidden bg-[#e0aa71] p-8 flex flex-col justify-between"
            >
                <h3 className="text-2xl font-bold text-black uppercase tracking-tighter">Locally Sourced</h3>
                <p className="text-black/70">Supporting local farmers to bring you the freshest Indonesian beans.</p>
                <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center self-end">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                </div>
            </motion.div>

            {/* Small item 2 text focused */}
            <motion.div
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                className="relative rounded-3xl overflow-hidden bg-black p-8 flex flex-col justify-center text-center text-white"
            >
                <h1 className="text-6xl font-bold tracking-tighter mb-2">100%</h1>
                <p className="text-white/70 uppercase tracking-widest text-sm">Arabica Premium</p>
            </motion.div>

            {/* Medium item */}
            <motion.div
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                className="md:col-span-2 relative rounded-3xl overflow-hidden flex items-center bg-white group"
            >
                <div className="w-1/2 p-8 md:p-12 z-20">
                    <h3 className="text-4xl font-bold uppercase tracking-tighter mb-4 text-black">A modern classic</h3>
                    <p className="text-black/70">Built on tradition, designed for today. Tuku is the beloved neighborhood coffee shop.</p>
                </div>
                <div className="absolute right-0 top-0 bottom-0 w-2/3">
                    <div className="absolute inset-0 bg-gradient-to-r from-white to-transparent z-10" />
                    <img src="/sequence/ezgif-frame-015.jpg" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 origin-left" alt="Coffee pouring" />
                </div>
            </motion.div>

        </div>
    );
}
