"use client";

import { useRef } from "react";
import { useScroll, motion, useTransform, MotionValue } from "framer-motion";

interface TextRevealProps {
    value: string;
}

export default function TextReveal({ value }: TextRevealProps) {
    const container = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: container,
        offset: ["start start", "end end"],
    });

    const words = value.split(" ");

    return (
        <div ref={container} className="relative h-[300vh] w-full">
            <div className="sticky top-0 h-screen flex items-center justify-center p-8 md:p-24 max-w-7xl mx-auto overflow-hidden">
                <div className="flex flex-wrap justify-center text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tighter leading-none text-black/20">
                    {words.map((word, i) => {
                        const start = i / words.length;
                        const end = start + 1 / words.length;
                        return (
                            <Word key={i} range={[start, end]} progress={scrollYProgress}>
                                {word}
                            </Word>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

function Word({
    children,
    range,
    progress,
}: {
    children: string;
    range: [number, number];
    progress: MotionValue<number>;
}) {
    const characters = children.split("");
    const amount = range[1] - range[0];
    const step = amount / children.length;

    return (
        <span className="relative mr-4 md:mr-6 lg:mr-8 mt-4 whitespace-nowrap">
            {characters.map((char, i) => {
                const start = range[0] + step * i;
                const end = range[0] + step * (i + 1);
                return (
                    <Character key={i} range={[start, end]} progress={progress}>
                        {char}
                    </Character>
                );
            })}
        </span>
    );
}

function Character({
    children,
    range,
    progress,
}: {
    children: string;
    range: [number, number];
    progress: MotionValue<number>;
}) {
    const opacity = useTransform(progress, range, [0, 1]);
    return (
        <span className="relative inline-block">
            <span className="opacity-100">{children}</span>
            <motion.span style={{ opacity }} className="absolute left-0 top-0 text-black">
                {children}
            </motion.span>
        </span>
    );
}
