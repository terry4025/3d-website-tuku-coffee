"use client";

import { useInView } from "framer-motion";
import { useRef, useEffect } from "react";
import { CountUp } from "countup.js";

const stats = [
    { value: 120, label: "Cafés Worldwide", suffix: "+" },
    { value: 15, label: "Years Experience", suffix: "Y" },
    { value: 300, label: "Tons Roasted Yearly", suffix: "T" },
    { value: 98, label: "Customer Satisfaction", suffix: "%" },
];

export default function Stats() {
    return (
        <section className="py-24 md:py-32 w-full bg-[#E5E5E5] text-black border-y border-black/10">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
                    {stats.map((stat, i) => (
                        <StatItem key={i} {...stat} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function StatItem({ value, label, suffix }: { value: number; label: string; suffix: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    useEffect(() => {
        if (isInView && ref.current) {
            const el = ref.current.querySelector(".num");
            if (el) {
                const countUp = new CountUp(el as HTMLElement, value, {
                    duration: 3,
                    suffix: suffix,
                    useEasing: true,
                    useGrouping: true,
                });
                if (!countUp.error) {
                    countUp.start();
                } else {
                    console.error(countUp.error);
                }
            }
        }
    }, [isInView, value, suffix]);

    return (
        <div ref={ref} className="flex flex-col border-l-2 border-black/10 pl-6">
            <div className="text-4xl md:text-6xl font-bold font-sans tracking-tighter mb-2 min-h-16">
                <span className="num">0</span>
            </div>
            <div className="text-sm md:text-base uppercase tracking-widest text-black/60 font-medium">
                {label}
            </div>
        </div>
    );
}
