import heroimage from "../assets/heroimage.jpg";

const HeroSection = () => {
    return (
        <section id="home" className="relative min-h-[72vh] py-20 flex items-center overflow-hidden">
            <img src={heroimage} alt="Affluent Lifestyle Properties" className="absolute inset-0 w-full h-full object-cover object-right" />
            <div className="absolute inset-0 bg-white/75 md:bg-transparent" />

            <div className="relative z-10 max-w-360 mx-auto w-full px-4 md:px-10">
                <div className="max-w-4xl">
                    <p className="text-sm md:text-base font-bold text-black mb-3">
                        Welcome to Affluent Lifestyle Properties
                    </p>

                    <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[40px] font-bold text-[#081733] leading-tight mb-8">
                        Premium Real Estate Solutions for a Better <br className="hidden md:block" /> Lifestyle & Smarter Investments
                    </h1>

                    <div className="flex flex-wrap items-center gap-5">
                        <a href="#contact" className="relative inline-flex items-center justify-center w-44 h-12 text-sm font-semibold text-[#081733]">
                            <svg viewBox="0 0 180 48" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
                                <polygon points="1,1 179,1 167,24 179,47 1,47 13,24" className="fill-transparent stroke-[#081733]" strokeWidth="1.5" />
                            </svg>
                            <span className="relative z-10">Contact Us</span>
                        </a>

                        <a href="#about" className="relative inline-flex items-center justify-center w-44 h-12 text-sm font-semibold text-white">
                            <svg viewBox="0 0 180 48" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
                                <polygon points="1,1 179,1 167,24 179,47 1,47 13,24" className="fill-[#081733]" />
                            </svg>
                            <span className="relative z-10">Know More</span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;