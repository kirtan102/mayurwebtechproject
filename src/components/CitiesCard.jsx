import { MapPin } from "lucide-react";

const CitiesCard = ({ city, count }) => {
    return (
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-xs flex flex-col justify-between gap-8 cursor-pointer">
            <div className="size-10 rounded-full bg-[#081733] text-white flex items-center justify-center">
                <MapPin className="size-5 stroke-[1.75]" />
            </div>

            <div>
                <h3 className="text-base font-bold text-[#081733]">{city}</h3>
                <p className="text-xs text-gray-500 mt-1">{count}</p>
            </div>
        </div>
    );
};

export default CitiesCard;