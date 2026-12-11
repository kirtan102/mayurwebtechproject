import DeveloperCard from "../components/DeveloperCard";

import arvindLogo from "../assets/CompanyLogos/arvindsmartspaces.png";
import suryamLogo from "../assets/CompanyLogos/suryam.png";
import ratnakarLogo from "../assets/CompanyLogos/ratnakar.png";
import amiLogo from "../assets/CompanyLogos/amiproperties.png";
import shafalyaLogo from "../assets/CompanyLogos/shafalya.png";
import companyNameLogo from "../assets/CompanyLogos/companyname.png";

const developers = [
    { id: 1, name: "Arvind SmartSpaces", logo: arvindLogo },
    { id: 2, name: "Suryam", logo: suryamLogo },
    { id: 3, name: "Ratnakar Constructions", logo: ratnakarLogo },
    { id: 4, name: "Ami Properties", logo: amiLogo },
    { id: 5, name: "Shafalya", logo: shafalyaLogo },
    { id: 6, name: "Company Name", logo: companyNameLogo },
];

const PartnerDeveloperSection = () => {
    return (
        <section className="bg-white py-12 md:py-16">
            <div className="max-w-360 mx-auto px-4 md:px-10">
                <h2 className="text-xl md:text-2xl font-bold text-[#081733] text-center mb-8">
                    Our Partner Developers
                </h2>

                <div className="flex items-center justify-between gap-6 overflow-x-auto py-4 no-scrollbar">
                    {developers.map((dev) => (
                        <DeveloperCard
                            key={dev.id}
                            name={dev.name}
                            logo={dev.logo}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PartnerDeveloperSection;