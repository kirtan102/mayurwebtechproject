import { Building2, IndianRupee, MapPin } from "lucide-react";

const PropertyCard = ({ title, price, location, image, logo }) => {
    return (
        <div className="flex flex-col gap-3">
            <div className="relative h-72 w-full rounded-2xl overflow-hidden">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-white rounded-lg px-3 py-2 shadow-sm">
                    <img
                        src={logo}
                        alt={`${title} logo`}
                        className="h-7 w-auto object-contain"
                    />
                </div>
            </div>

            <div className="bg-[#081733] text-white rounded-2xl p-4">
                <div className="inline-flex items-center gap-1.5 bg-white text-[#081733] px-2.5 py-1 rounded-md text-xs font-semibold">
                    <Building2 className="size-3.5" />
                    <span>{title}</span>
                </div>

                <div className="mt-3 flex items-center gap-1.5 text-xs text-gray-200">
                    <IndianRupee className="size-3.5 shrink-0" />
                    <span>{price}</span>
                </div>

                <div className="mt-2.5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-xs text-gray-300">
                        <MapPin className="size-3.5 shrink-0" />
                        <span>{location}</span>
                    </div>

                    <a href="#details" className="shrink-0 px-4 py-1.5 text-xs font-medium text-white border border-white/70 rounded-full hover:bg-white hover:text-[#081733] transition">
                        View Details
                    </a>
                </div>
            </div>
        </div>
    );
};

export default PropertyCard;