import { useState } from "react";
import { ArrowRight, Plus, Minus } from "lucide-react";

const accordionItems = [
    {
        question: "Why Choose Our Verified Premium Projects?",
        answer: "Every listed property undergoes strict legal, RERA, and quality verification so you invest only in authentic, high-standard developments.",
    },
    {
        question: "How Our Trusted Developers Add Value",
        answer: "We partner exclusively with reputed builders known for timely delivery, transparent documentation, and superior construction quality.",
    },
    {
        question: "Personalized Property Advisory Benefits",
        answer: "Get tailored property recommendations matched to your budget, lifestyle preferences, and long-term goals without sales pressure.",
    },
    {
        question: "End-To-End Buying Support",
        answer: "From site visits and price negotiation to home loan assistance and registration paperwork, our team handles every step smoothly.",
    },
    {
        question: "High ROI Investment Opportunities",
        answer: "Access early-stage launches and prime growth-corridor projects selected for strong capital appreciation and rental yield potential.",
    },
];

const FAQSection = () => {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleItem = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="bg-white py-12 md:py-16">
            <div className="max-w-360 mx-auto px-4 md:px-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                    {/* Left Column */}
                    <div className="lg:col-span-5">
                        <h2 className="text-xl md:text-2xl font-bold text-[#081733] leading-snug">
                            Why Choose Affluent Lifestyle Properties
                        </h2>

                        <div className="mt-6 space-y-4">
                            <div>
                                <p className="text-sm font-bold text-[#081733]">
                                    Looking for premium homes and smart investments?
                                </p>
                                <p className="text-sm text-gray-600 mt-1 leading-relaxed">
                                    We bring you carefully curated luxury projects backed by trusted developers.
                                </p>
                            </div>

                            <div>
                                <p className="text-sm font-bold text-[#081733]">
                                    Need a smooth property buying experience?
                                </p>
                                <p className="text-sm text-gray-600 mt-1 leading-relaxed">
                                    Our expert team offers personalized guidance with complete end-to-end support.
                                </p>
                            </div>
                        </div>

                        <div className="mt-8">
                            <a href="#properties" className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#081733] border border-[#081733]/60 rounded-md">
                                <span>Explore Properties</span>
                                <ArrowRight className="size-4" />
                            </a>
                        </div>
                    </div>

                    {/* Right Column (Interactive Accordion) */}
                    <div className="lg:col-span-7 flex flex-col gap-3.5">
                        {accordionItems.map((item, index) => {
                            const isOpen = openIndex === index;
                            return (
                                <div key={item.question} className="border border-gray-300 rounded-lg bg-white overflow-hidden">
                                    <button
                                        type="button"
                                        onClick={() => toggleItem(index)}
                                        className="w-full px-5 py-3.5 flex items-center justify-between gap-4 text-left cursor-pointer"
                                    >
                                        <span className="text-sm font-medium text-[#081733]">
                                            {item.question}
                                        </span>
                                        <span className="size-5 shrink-0 rounded-full bg-[#081733] text-white flex items-center justify-center">
                                            {isOpen ? (
                                                <Minus className="size-3.5 stroke-[2.5]" />
                                            ) : (
                                                <Plus className="size-3.5 stroke-[2.5]" />
                                            )}
                                        </span>
                                    </button>

                                    {isOpen && (
                                        <div className="px-5 pb-4 text-xs md:text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
                                            {item.answer}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FAQSection;