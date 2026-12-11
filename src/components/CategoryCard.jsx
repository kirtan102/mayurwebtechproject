const CategoryCard = ({ title, count, icon: Icon }) => {
    return (
        <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-xs flex items-center gap-4 cursor-pointer">
            <div className="size-12 shrink-0 rounded-lg bg-gray-100 flex items-center justify-center text-[#081733]">
                <Icon className="size-6 stroke-[1.75]" />
            </div>
            <div>
                <h3 className="text-base font-bold text-[#081733]">{title}</h3>
                <p className="text-xs text-gray-500 mt-0.5">{count}</p>
            </div>
        </div>
    );
};

export default CategoryCard;