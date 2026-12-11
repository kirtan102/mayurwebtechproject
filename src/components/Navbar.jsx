import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import logo from "../assets/logo.jpg";

const Navbar = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);

    return (
        <nav className="bg-white shadow-sm sticky top-0 z-50">
            <div className="max-w-360 mx-auto px-4 md:px-10 h-16 md:h-18 flex items-center justify-between">
                <a href="#home" className="shrink-0 h-full flex items-center overflow-hidden">
                    <img src={logo} alt="Affluent Lifestyle Properties" className="h-full w-auto object-contain scale-125" />
                </a>

                <ul className="hidden md:flex items-center gap-8 lg:gap-12 text-[15px] font-medium text-gray-800">
                    <li><a href="#home" className="font-bold text-[#081733]">Home</a></li>
                    <li><a href="#about" className="hover:text-[#081733] transition-colors">About Us</a></li>

                    <li className="relative" onMouseEnter={() => setDropdownOpen(true)} onMouseLeave={() => setDropdownOpen(false)}>
                        <button type="button" onClick={() => setDropdownOpen(!dropdownOpen)} className="flex items-center gap-1.5 hover:text-[#081733] cursor-pointer">
                            <span>Properties</span>
                            <ChevronDown className={`size-4 shrink-0 transition-transform ${dropdownOpen ? "rotate-180" : ""}`} />
                        </button>

                        {dropdownOpen && (
                            <div className="absolute left-0 top-full pt-2 w-48">
                                <ul className="bg-white shadow-lg border border-gray-100 rounded-md py-2 text-sm font-normal">
                                    <li><a href="#featured" className="block px-4 py-2 hover:bg-gray-50 hover:text-[#081733]">Featured Properties</a></li>
                                    <li><a href="#residential" className="block px-4 py-2 hover:bg-gray-50 hover:text-[#081733]">Residential</a></li>
                                    <li><a href="#commercial" className="block px-4 py-2 hover:bg-gray-50 hover:text-[#081733]">Commercial</a></li>
                                </ul>
                            </div>
                        )}
                    </li>

                    <li><a href="#partners" className="hover:text-[#081733] transition-colors">Our Partners</a></li>
                    <li><a href="#contact" className="hover:text-[#081733] transition-colors">Contact Us</a></li>
                </ul>

                <button type="button" onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 text-[#081733] cursor-pointer">
                    {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
                </button>
            </div>

            {mobileOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4">
                    <ul className="flex flex-col gap-3 text-gray-800 text-[15px] font-medium">
                        <li><a href="#home" onClick={() => setMobileOpen(false)} className="block py-1 font-bold text-[#081733]">Home</a></li>
                        <li><a href="#about" onClick={() => setMobileOpen(false)} className="block py-1 hover:text-[#081733]">About Us</a></li>

                        <li>
                            <button type="button" onClick={() => setDropdownOpen(!dropdownOpen)} className="w-full flex items-center justify-between py-1 hover:text-[#081733]">
                                <span>Properties</span>
                                <ChevronDown className={`size-4 transition-transform ${dropdownOpen ? "rotate-180" : ""}`} />
                            </button>

                            {dropdownOpen && (
                                <ul className="pl-4 mt-1 flex flex-col gap-2 text-sm font-normal text-gray-600">
                                    <li><a href="#featured" onClick={() => setMobileOpen(false)}>Featured Properties</a></li>
                                    <li><a href="#residential" onClick={() => setMobileOpen(false)}>Residential</a></li>
                                    <li><a href="#commercial" onClick={() => setMobileOpen(false)}>Commercial</a></li>
                                </ul>
                            )}
                        </li>

                        <li><a href="#partners" onClick={() => setMobileOpen(false)} className="block py-1 hover:text-[#081733]">Our Partners</a></li>
                        <li><a href="#contact" onClick={() => setMobileOpen(false)} className="block py-1 hover:text-[#081733]">Contact Us</a></li>
                    </ul>
                </div>
            )}
        </nav>
    );
};

export default Navbar;