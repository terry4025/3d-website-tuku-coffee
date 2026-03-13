"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion } from "framer-motion";

interface SequenceScrollProps {
  frameCount: number;
}

export default function SequenceScroll({ frameCount = 192 }: SequenceScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Framer Motion scroll progress 0 to 1
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Map scroll progress to frame index
  const frameIndex = useTransform(scrollYProgress, [0, 1], [1, frameCount]);

  // Preload images
  useEffect(() => {
    const loadImages = async () => {
      const loadedImages: HTMLImageElement[] = [];
      for (let i = 1; i <= frameCount; i++) {
        const img = new Image();
        const frameNum = i.toString().padStart(3, "0");
        img.src = `/sequence/ezgif-frame-${frameNum}.jpg`;
        await new Promise((resolve) => {
          img.onload = resolve;
        });
        loadedImages.push(img);
      }
      setImages(loadedImages);
      setIsLoaded(true);
    };

    loadImages();
  }, [frameCount]);

  // Draw initial frame and handle resize
  useEffect(() => {
    if (!isLoaded || images.length === 0 || !canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const render = () => {
      // Set canvas size to window size for cover effect
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      
      const img = images[0]; // Draw first frame initially
      drawImageCover(ctx, img, canvas.width, canvas.height);
    };

    render();
    window.addEventListener("resize", render);
    return () => window.removeEventListener("resize", render);
  }, [isLoaded, images]);

  // Update canvas on scroll
  useEffect(() => {
    if (!isLoaded || images.length === 0 || !canvasRef.current) return;
    
    const ctx = canvasRef.current.getContext("2d");
    if (!ctx) return;

    const unsubscribe = frameIndex.on("change", (latest) => {
      const index = Math.min(Math.max(Math.floor(latest) - 1, 0), frameCount - 1);
      const img = images[index];
      
      if (img) {
        requestAnimationFrame(() => {
            drawImageCover(ctx, img, canvasRef.current!.width, canvasRef.current!.height);
        });
      }
    });

    return () => unsubscribe();
  }, [frameIndex, images, isLoaded, frameCount]);

  // Helper function to simulate object-fit: cover on canvas
  const drawImageCover = (ctx: CanvasRenderingContext2D, img: HTMLImageElement, canvasWidth: number, canvasHeight: number) => {
    const imgRatio = img.width / img.height;
    const canvasRatio = canvasWidth / canvasHeight;
    let drawWidth, drawHeight, offsetX, offsetY;

    if (canvasRatio > imgRatio) {
      drawWidth = canvasWidth;
      drawHeight = canvasWidth / imgRatio;
      offsetX = 0;
      offsetY = (canvasHeight - drawHeight) / 2;
    } else {
      drawWidth = canvasHeight * imgRatio;
      drawHeight = canvasHeight;
      offsetX = (canvasWidth - drawWidth) / 2;
      offsetY = 0;
    }

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  return (
    <div ref={containerRef} className="relative h-[400vh] w-full bg-[#E5E5E5]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full object-cover" />
        
        {/* Text Overlays linked to scroll */}
        <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center p-8">
          <motion.div
            style={{ 
              opacity: useTransform(scrollYProgress, [0, 0.1, 0.2], [1, 1, 0]),
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center w-full"
          >
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-black uppercase mix-blend-difference pb-4">Tuku Coffee</h1>
            <p className="text-xl md:text-2xl tracking-widest text-black mix-blend-difference uppercase font-medium">A sip of perfection</p>
          </motion.div>

          <motion.div
            style={{ 
              opacity: useTransform(scrollYProgress, [0.2, 0.3, 0.4], [0, 1, 0]),
              x: useTransform(scrollYProgress, [0.2, 0.3, 0.4], [-50, 0, 50]),
            }}
            className="absolute left-8 md:left-24 top-1/2 -translate-y-1/2 max-w-sm"
          >
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-black mix-blend-difference uppercase">Handpicked<br/>Beans</h2>
          </motion.div>

          <motion.div
            style={{ 
              opacity: useTransform(scrollYProgress, [0.5, 0.6, 0.7], [0, 1, 0]),
              x: useTransform(scrollYProgress, [0.5, 0.6, 0.7], [50, 0, -50]),
            }}
            className="absolute right-8 md:right-24 top-1/2 -translate-y-1/2 max-w-sm text-right"
          >
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-black mix-blend-difference uppercase">Perfectly<br/>Roasted</h2>
          </motion.div>

          <motion.div
            style={{ 
              opacity: useTransform(scrollYProgress, [0.8, 0.9, 1], [0, 1, 1]),
              scale: useTransform(scrollYProgress, [0.8, 0.9], [0.8, 1]),
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-auto"
          >
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 text-black mix-blend-difference uppercase">Experience Tuku</h2>
            <button className="px-8 py-4 bg-black text-white rounded-full font-medium tracking-wide uppercase text-sm hover:scale-105 transition-transform duration-300">
              Shop Now
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
