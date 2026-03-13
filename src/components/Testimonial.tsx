"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";

// Import Swiper styles inside globals.css or directly depending on next/css
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

const testimonials = [
    {
        text: "The best coffee I've ever had. Truly a masterpiece of roasting.",
        author: "Jane Doe, Coffee Critic",
        image: "/sequence/ezgif-frame-012.jpg"
    },
    {
        text: "Tuku changed my morning routine forever. Their beans are phenomenal.",
        author: "John Smith, Enthusiast",
        image: "/sequence/ezgif-frame-022.jpg"
    },
    {
        text: "Aesthetically pleasing cafes and world-class coffee.",
        author: "Emily Chen, Designer",
        image: "/sequence/ezgif-frame-032.jpg"
    }
];

export default function Testimonial() {
    return (
        <section className="h-screen w-full relative bg-black text-white cursor-grab active:cursor-grabbing">
            <Swiper
                modules={[Autoplay, EffectFade, Pagination]}
                effect="fade"
                fadeEffect={{ crossFade: true }}
                speed={1500}
                autoplay={{ delay: 4000, disableOnInteraction: false }}
                pagination={{ clickable: true, dynamicBullets: true }}
                loop={true}
                className="w-full h-full bg-black"
            >
                {testimonials.map((testi, i) => (
                    <SwiperSlide key={i} className="bg-black">
                        <div className="absolute inset-0 bg-black">
                            <img src={testi.image} alt="Background" className="w-full h-full object-cover opacity-30" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                        </div>
                        <div className="relative z-10 w-full h-full flex flex-col items-center justify-center p-8 max-w-5xl mx-auto text-center">
                            <span className="text-8xl md:text-[12rem] font-serif leading-none absolute top-1/4 left-0 md:left-8 opacity-20 -translate-y-1/2">&quot;</span>
                            <p className="text-3xl md:text-5xl lg:text-7xl font-bold uppercase tracking-tighter mix-blend-difference mb-8">
                                {testi.text}
                            </p>
                            <div className="mt-8 flex items-center justify-center gap-4">
                                <div className="w-12 h-0.5 bg-white mix-blend-difference" />
                                <span className="text-sm md:text-lg uppercase tracking-widest">{testi.author}</span>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
}
