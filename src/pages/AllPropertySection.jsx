import AllPropertyCard from "../components/AllPropertyCard";
import { ArrowRight, ArrowDown } from "lucide-react";

import southBopalImg from "../assets/locations/southbopal.png";
import sgHighwayImg from "../assets/locations/sghighway.png";
import bopalImg from "../assets/locations/bopal.png";
import thaltejImg from "../assets/locations/thaltej.png";
import prahladNagarImg from "../assets/locations/prahladnagar.png";
import ahmedabadWestImg from "../assets/locations/ahmedabadwest.png";
import societyImg from "../assets/locations/society.png";
import officeImg from "../assets/locations/office.png";

const allProperties = [
    {
        id: 1,
        image: southBopalImg,
        status: "Upcoming",
        category: "Luxury Villa",
        location: "South Bopal",
        budget: "₹3 Cr – ₹6 Cr",
    },
    {
        id: 2,
        image: sgHighwayImg,
        status: "Under Construction",
        category: "Apartment",
        location: "SG Highway",
        budget: "₹1 Cr – ₹3 Cr",
    },
    {
        id: 3,
        image: bopalImg,
        status: "Ready",
        category: "Plot",
        location: "Bopal",
        budget: "Under ₹50 Lakh",
    },
    {
        id: 4,
        image: thaltejImg,
        status: "Ready to Move",
        category: "Villa",
        location: "Thaltej",
        budget: "₹6 Cr+",
    },
    {
        id: 5,
        image: prahladNagarImg,
        status: "Ready to Move",
        category: "Apartment",
        location: "Prahlad Nagar",
        budget: "₹50 Lakh – ₹1 Cr",
    },
    {
        id: 6,
        image: ahmedabadWestImg,
        status: "Upcoming",
        category: "Plot",
        location: "Ahmedabad West",
        budget: "Price On Request",
    },
    {
        id: 7,
        image: societyImg,
        status: "Ready for Possession",
        category: "Residential Plot",
        location: "SG Highway",
        budget: "₹75 Lakh – ₹1.5 Cr",
    },
    {
        id: 8,
        image: officeImg,
        status: "Ready to Move",
        category: "Commercial Space",
        location: "Prahlad Nagar",
        budget: "₹2 Cr – ₹4 Cr",
    },
];

const AllPropertySection = () => {
    return (
        <section id="allproperties" className="bg-white py-12">
            <div className="max-w-360 mx-auto px-4 md:px-10">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                    <h2 className="text-xl md:text-2xl font-bold text-[#081733]">
                        All Properties
                    </h2>

                    <a href="#properties" className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#081733] border border-[#081733]/60 rounded-md">
                        <span>Explore All Properties</span>
                        <ArrowRight className="size-4" />
                    </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {allProperties.map((item) => (
                        <AllPropertyCard
                            key={item.id}
                            image={item.image}
                            status={item.status}
                            category={item.category}
                            location={item.location}
                            budget={item.budget}
                        />
                    ))}
                </div>
                <div className="mt-10 flex justify-center">
                    <button type="button" className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#081733] border border-[#081733]/60 rounded-md cursor-pointer">
                        <span>Learn More Properties</span>
                        <ArrowDown className="size-4" />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default AllPropertySection;