"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Magnetic from "./Magnetic";
import { Facebook, Instagram, Twitter } from "lucide-react";

const links = [
    { title: "Home", href: "#" },
    { title: "Our Story", href: "#" },
    { title: "Shop", href: "#" },
    { title: "Contact", href: "#" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 py-6 mix-blend-difference text-white">
                <Magnetic>
                    <div className="font-bold text-2xl tracking-tighter uppercase cursor-pointer">
                        TUKU
                    </div>
                </Magnetic>

                <Magnetic>
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="flex flex-col justify-center items-center w-12 h-12 rounded-full overflow-hidden focus:outline-none"
                    >
                        <div className={`w-6 h-0.5 bg-white transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-1' : '-translate-y-1'}`} />
                        <div className={`w-6 h-0.5 bg-white transition-all duration-300 ${isOpen ? 'opacity-0' : 'opacity-100'}`} />
                        <div className={`w-6 h-0.5 bg-white transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-1' : 'translate-y-1'}`} />
                    </button>
                </Magnetic>
            </header>

            <AnimatePresence mode="wait">
                {isOpen && (
                    <motion.div
                        initial={{ y: "-100%" }}
                        animate={{ y: "0%" }}
                        exit={{ y: "-100%" }}
                        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                        className="fixed inset-0 z-40 bg-black text-white flex flex-col justify-between p-8 md:p-16"
                    >
                        <div className="flex-1 flex items-center pt-24">
                            <nav className="flex flex-col gap-4 md:gap-8">
                                {links.map((link, i) => (
                                    <div key={i} className="overflow-hidden">
                                        <motion.a
                                            href={link.href}
                                            onClick={() => setIsOpen(false)}
                                            initial={{ y: "100%" }}
                                            animate={{ y: "0%" }}
                                            exit={{ y: "100%" }}
                                            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.1 * i }}
                                            className="text-6xl md:text-8xl lg:text-[8rem] font-bold uppercase tracking-tighter hover:text-gray-400 transition-colors block leading-none"
                                        >
                                            {link.title}
                                        </motion.a>
                                    </div>
                                ))}
                            </nav>
                        </div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="flex justify-between items-end pb-8"
                        >
                            <div className="text-sm uppercase tracking-widest text-gray-400">
                                <p>Jakarta, Indonesia</p>
                                <p>Hello@tuku.com</p>
                            </div>
                            <div className="flex gap-4">
                                <Magnetic><a href="#" className="p-2 hover:text-gray-400 transition-colors"><Instagram /></a></Magnetic>
                                <Magnetic><a href="#" className="p-2 hover:text-gray-400 transition-colors"><Twitter /></a></Magnetic>
                                <Magnetic><a href="#" className="p-2 hover:text-gray-400 transition-colors"><Facebook /></a></Magnetic>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
