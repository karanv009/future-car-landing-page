import { useEffect, useRef } from "react";

const TOTAL_FRAMES = 300;

export default function HeroCanvas() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const images: HTMLImageElement[] = [];
        let loaded = 0;
        let currentFrame = 1;
        let targetFrame = 1;
        const ease = 0.08;

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            drawFrame(Math.round(currentFrame) - 1);
        };

        const drawFrame = (index: number) => {
            const img = images[index];
            if (!img || !img.complete) return;

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const scale = Math.max(
                canvas.width / img.width,
                canvas.height / img.height
            );

            const x = (canvas.width - img.width * scale) / 2;
            const y = (canvas.height - img.height * scale) / 2;

            ctx.drawImage(
                img,
                x,
                y,
                img.width * scale,
                img.height * scale
            );
        };

        // Load all frames
        for (let i = 1; i <= TOTAL_FRAMES; i++) {
            const img = new Image();
            const number = String(i).padStart(3, "0");
            img.src = `/frames/ezgif-frame-${number}.jpg`;

            img.onload = () => {
                loaded++;
                if (loaded === 1) {
                    resizeCanvas();
                }
            };

            images.push(img);
        }

        const handleScroll = () => {
            const scrollTop = window.scrollY;
            const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
            const scrollFraction = maxScroll > 0 ? (scrollTop / maxScroll) : 0;
            
            // Map scroll fraction to frames [1, 300]
            targetFrame = 1 + scrollFraction * (TOTAL_FRAMES - 1);
        };

        let animationFrameId: number;
        const updateFrame = () => {
            const diff = targetFrame - currentFrame;
            if (Math.abs(diff) > 0.01) {
                currentFrame += diff * ease;
                drawFrame(Math.round(currentFrame) - 1);
            } else {
                currentFrame = targetFrame;
                drawFrame(Math.round(currentFrame) - 1);
            }
            animationFrameId = requestAnimationFrame(updateFrame);
        };

        window.addEventListener("resize", resizeCanvas);
        window.addEventListener("scroll", handleScroll);

        // Initialize scroll position
        handleScroll();
        resizeCanvas();

        // Start animation loop
        animationFrameId = requestAnimationFrame(updateFrame);

        return () => {
            window.removeEventListener("resize", resizeCanvas);
            window.removeEventListener("scroll", handleScroll);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <div className="fixed inset-0 w-full h-full z-0 pointer-events-none">
            <canvas
                ref={canvasRef}
                className="w-full h-full object-cover block"
            />
            {/* Ambient Dark Overlay for Canvas readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/80 pointer-events-none z-[1]" />
        </div>
    );
}