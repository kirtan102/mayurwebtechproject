import { Building2 } from "lucide-react";

const AllPropertyCard = ({ image, status, category, location, budget }) => {
    return (
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden cursor-pointer">
            <div className="relative h-52 w-full">
                <img
                    src={image}
                    alt={category}
                    className="w-full h-full object-cover"
                />

                <span className="absolute top-3 left-3 bg-[#081733] text-white text-xs font-medium px-3 py-1 rounded-md">
                    {status}
                </span>

                <div className="absolute bottom-3 left-3 bg-white text-[#081733] text-xs font-semibold px-2.5 py-1.5 rounded-md shadow-xs inline-flex items-center gap-1.5">
                    <Building2 className="size-3.5 stroke-[1.75] shrink-0" />
                    <span>{category}</span>
                </div>
            </div>

            <div className="p-4 space-y-1.5 text-sm text-[#081733]">
                <p>
                    <span className="font-bold">Location:</span> {location}
                </p>
                <p>
                    <span className="font-bold">Budget:</span> {budget}
                </p>
            </div>
        </div>
    );
};

export default AllPropertyCard;