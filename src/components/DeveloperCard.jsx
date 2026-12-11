const DeveloperCard = ({ name, logo }) => {
    return (
        <div className="size-36 md:size-44 shrink-0 rounded-full bg-white border border-gray-200 shadow-xs flex items-center justify-center p-5">
            <img
                src={logo}
                alt={name}
                className="max-h-20 md:max-h-24 max-w-[80%] w-auto object-contain"
            />
        </div>
    );
};

export default DeveloperCard;