import { ArrowRight } from "lucide-react";
import CitiesCard from "../components/CitiesCard";

const cities = [
    { city: "Ahmedabad", count: "22 Properties" },
    { city: "Gandhinagar", count: "3 Properties" },
    { city: "Vadodra", count: "2 Properties" },
    { city: "Surat", count: "1 Property" },
    { city: "Rajkot", count: "1 Property" },
    { city: "Dholera SIR", count: "1 Property" },
];

const ExploreCities = () => {
    return (
        <section id="cities" className="bg-gray-100 py-12 md:py-16">
            <div className="max-w-360 mx-auto px-4 md:px-10">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                    <h2 className="text-xl md:text-2xl font-bold text-[#081733]">
                        Explore Cities
                    </h2>

                    <a href="#cities" className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#081733] border border-[#081733]/60 rounded-md">
                        <span>Explore Cities</span>
                        <ArrowRight className="size-4" />
                    </a>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                    {cities.map((item) => (
                        <CitiesCard
                            key={item.city}
                            city={item.city}
                            count={item.count}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ExploreCities;