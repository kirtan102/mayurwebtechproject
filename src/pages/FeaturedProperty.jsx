import { ArrowRight } from "lucide-react";
import PropertyCard from "../components/PropertyCard";

import arvindBg from "../assets/FeaturedProperties/ArwindSmartSpaces/background.png";
import arvindLogo from "../assets/FeaturedProperties/ArwindSmartSpaces/logo.png";
import suryamBg from "../assets/FeaturedProperties/Suryam/background.png";
import suryamLogo from "../assets/FeaturedProperties/Suryam/logo.png";
import rewaBg from "../assets/FeaturedProperties/Rewa/background.png";
import rewaLogo from "../assets/FeaturedProperties/Rewa/logo.png";

const properties = [
    {
        title: "Arvind Smart Spaces",
        price: "6 Cr+",
        location: "Sanand-Nalsarovar Road, Ahmedabad",
        image: arvindBg,
        logo: arvindLogo,
    },
    {
        title: "Suryam",
        price: "6 Cr+",
        location: "Sanand-Nalsarovar Road, Ahmedabad",
        image: suryamBg,
        logo: suryamLogo,
    },
    {
        title: "REWA",
        price: "6 Cr+",
        location: "Sanand-Nalsarovar Road, Ahmedabad",
        image: rewaBg,
        logo: rewaLogo,
    },
];

const FeaturedProperty = () => {
    return (
        <section id="featured" className="bg-white py-12">
            <div className="max-w-360 mx-auto px-4 md:px-10">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                    <h2 className="text-xl md:text-2xl font-bold text-[#081733]">
                        Featured Properties
                    </h2>

                    <a href="#properties" className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#081733] border border-[#081733]/60 rounded-md">
                        <span>Explore Properties</span>
                        <ArrowRight className="size-4" />
                    </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {properties.map((item) => (
                        <PropertyCard
                            key={item.title}
                            title={item.title}
                            price={item.price}
                            location={item.location}
                            image={item.image}
                            logo={item.logo}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedProperty;