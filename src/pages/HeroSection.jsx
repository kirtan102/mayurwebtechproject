import { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import heroImg1 from "../assets/heroimage.jpg";
import heroImg2 from "../assets/heroimage1.jpg";

const slides = [
    {
        id: 1,
        image: heroImg1,
        subtitle: "Welcome to Affluent Lifestyle Properties",
        title: "Premium Real Estate Solutions for a Better Lifestyle & Smarter Investments",
        overlay: false,
    },
    {
        id: 2,
        image: heroImg2,
        subtitle: "Luxury Villas & Modern Residences",
        title: "Premium Real Estate Solutions for a Better Lifestyle & Smarter Investments",
        overlay: true,
    },
];

const HeroSection = () => {
    const [current, setCurrent] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    const prevSlide = () => {
        setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    };

    const nextSlide = () => {
        setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    };

    useEffect(() => {
        if (isPaused) return;
        const timer = setInterval(() => {
            setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
        }, 4000);
        return () => clearInterval(timer);
    }, [isPaused]);

    return (
        <section
            className="relative w-full overflow-hidden"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            <div
                className="flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${current * 100}%)` }}
            >
                {slides.map((slide) => (
                    <div
                        key={slide.id}
                        className="relative min-w-full h-115 md:h-140 flex items-center"
                    >
                        <img
                            src={slide.image}
                            alt={slide.title}
                            className="absolute inset-0 w-full h-full object-cover"
                        />

                        {slide.overlay && (
                            <div className="absolute inset-0 bg-linear-to-r from-white/95 via-white/80 to-transparent" />
                        )}

                        <div className="relative z-10 max-w-360 w-full mx-auto px-14 md:px-16">
                            <div className="max-w-4xl">
                                <p className="text-sm md:text-base font-semibold text-[#081733] mb-3">
                                    {slide.subtitle}
                                </p>
                                <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#081733] leading-tight mb-8">
                                    {slide.title}
                                </h1>

                                <div className="flex flex-wrap items-center gap-4">
                                    <a
                                        href="#contact"
                                        className="inline-block bg-[#081733] p-[1.5px] [clip-path:polygon(0%_0%,100%_0%,93%_50%,100%_100%,0%_100%,7%_50%)]"
                                    >
                                        <span className="block bg-[#F4F6F9] text-[#081733] text-sm font-semibold px-9 py-3 [clip-path:polygon(0%_0%,100%_0%,93%_50%,100%_100%,0%_100%,7%_50%)]">
                                            Contact Us
                                        </span>
                                    </a>

                                    <a
                                        href="#allproperties"
                                        className="inline-block bg-[#081733] text-white text-sm font-semibold px-9 py-3 [clip-path:polygon(0%_0%,100%_0%,93%_50%,100%_100%,0%_100%,7%_50%)]"
                                    >
                                        Know More
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous slide"
                className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 z-20 size-8 md:size-9 bg-[#081733] text-white flex items-center justify-center shadow-md hover:bg-[#081733]/90 cursor-pointer"
            >
                <ArrowLeft className="size-4" />
            </button>

            <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
                className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 z-20 size-8 md:size-9 bg-[#081733] text-white flex items-center justify-center shadow-md hover:bg-[#081733]/90 cursor-pointer"
            >
                <ArrowRight className="size-4" />
            </button>
        </section>
    );
};

export default HeroSection;