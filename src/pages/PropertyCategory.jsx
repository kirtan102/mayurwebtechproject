import { Home, Building, Building2, Landmark, ArrowRight } from "lucide-react";
import CategoryCard from "../components/CategoryCard";

const categories = [
    { title: "Villa", count: "18 Properties", icon: Home },
    { title: "Apartment", count: "2 Properties", icon: Building2 },
    { title: "Plots", count: "4 Properties", icon: Building },
    { title: "Commercial", count: "5 Properties", icon: Landmark },
];

const PropertyCategory = () => {
    return (
        <section className="bg-gray-100 py-12">
            <div className="max-w-360 mx-auto px-4 md:px-10">
                <h2 className="text-xl md:text-2xl font-bold text-[#081733] text-center mb-8">
                    Property Categories
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {categories.map((item) => (
                        <CategoryCard key={item.title} title={item.title} count={item.count} icon={item.icon} />
                    ))}
                </div>

                <div className="mt-8 flex justify-center">
                    <a href="#featured" className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#081733] border-2 border-[#081733] rounded-md">
                        <span>Explore Property</span>
                        <ArrowRight className="size-4" />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default PropertyCategory;