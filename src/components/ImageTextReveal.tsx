"use client";

import { useRef } from "react";
import { useScroll, motion, useTransform, MotionValue } from "framer-motion";
import Image from "next/image";

interface ImageTextRevealProps {
    value: string;
    imageSrc: string;
    imageAlt: string;
}

export default function ImageTextReveal({ value, imageSrc, imageAlt }: ImageTextRevealProps) {
    const container = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: container,
        offset: ["start start", "end end"],
    });

    const words = value.split(" ");

    return (
        <div ref={container} className="relative h-[300vh] w-full bg-[#E5E5E5]">
            <div className="sticky top-0 h-screen w-full flex flex-col md:flex-row items-center justify-center overflow-hidden">
                {/* Image side - taking half width on md+ */}
                <div className="w-full h-[40vh] md:h-screen md:w-1/2 relative bg-[#111]">
                    <Image
                        src={imageSrc}
                        alt={imageAlt}
                        fill
                        className="object-cover opacity-90"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        priority
                    />
                </div>

                {/* Text side - taking half width on md+, full width on small */}
                <div className="w-full md:w-1/2 h-[60vh] md:h-screen flex items-center justify-center p-8 md:p-16 lg:p-24 relative bg-[#E5E5E5]">
                    <div className="flex flex-wrap text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold uppercase tracking-tighter leading-none text-black/20">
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
        <span className="relative mr-3 md:mr-4 lg:mr-6 mt-2 lg:mt-4 whitespace-nowrap">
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
