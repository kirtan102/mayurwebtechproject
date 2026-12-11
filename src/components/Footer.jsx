import { MapPin, Mail, Phone } from "lucide-react";
import { FaInstagram, FaLinkedinIn, FaFacebookF, FaTwitter } from "react-icons/fa";
import logo from "../assets/logo.jpg";

const Footer = () => {
    return (
        <footer>
            <div className="bg-[#081733] text-white py-12 md:py-16">
                <div className="max-w-360 mx-auto px-4 md:px-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        <div className="lg:col-span-5">
                            <a href="#" className="w-36 h-20 bg-white rounded-xl flex items-center justify-center overflow-hidden">
                                <img
                                    src={logo}
                                    alt="Affluent Lifestyle Properties"
                                    className="w-full h-full object-contain scale-125"
                                />
                            </a>
                            <p className="mt-4 text-xs text-gray-300 leading-relaxed lg:max-w-md">
                                Affluent Lifestyle Properties (ALP) delivers trusted premium homes and commercial spaces with expert guidance — anytime, every time.
                            </p>
                        </div>

                        <div className="lg:col-span-7 bg-white/6 rounded-2xl px-6 py-6 md:px-8 md:py-7">
                            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6">
                                <div className="flex items-center gap-3.5 xl:pr-6 xl:border-r xl:border-white/15">
                                    <div className="size-10 shrink-0 rounded-lg bg-white text-[#081733] flex items-center justify-center">
                                        <MapPin className="size-5" />
                                    </div>
                                    <p className="text-xs text-gray-200 leading-relaxed">
                                        Satva Icon, Vastral, Ahmedabad, Gujarat 382418
                                    </p>
                                </div>

                                <div className="flex items-center gap-3.5 xl:pr-6 xl:border-r xl:border-white/15">
                                    <div className="size-10 shrink-0 rounded-lg bg-white text-[#081733] flex items-center justify-center">
                                        <Mail className="size-5" />
                                    </div>
                                    <a href="mailto:infoalp@gmail.com" className="text-xs text-gray-200 hover:text-white whitespace-nowrap">
                                        infoalp@gmail.com
                                    </a>
                                </div>

                                <div className="flex items-center gap-3.5">
                                    <div className="size-10 shrink-0 rounded-lg bg-white text-[#081733] flex items-center justify-center">
                                        <Phone className="size-5" />
                                    </div>
                                    <div className="text-xs text-gray-200 space-y-1 whitespace-nowrap">
                                        <a href="tel:+912456789067" className="block hover:text-white">
                                            +91 2456789067
                                        </a>
                                        <a href="tel:+911234567890" className="block hover:text-white">
                                            +91 1234567890
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-12">
                        <div>
                            <div className="max-w-xs">
                                <h3 className="text-base font-bold text-white pb-3 border-b border-white/20">
                                    Property Listing
                                </h3>
                                <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 mt-4 text-xs md:text-sm text-gray-300">
                                    <ul className="space-y-2.5">
                                        <li><a href="#allproperties" className="hover:text-white">All Properties</a></li>
                                        <li><a href="#featured" className="hover:text-white">Featured Properties</a></li>
                                        <li><a href="#allproperties" className="hover:text-white">Most Viewed Properties</a></li>
                                        <li><a href="#cities" className="hover:text-white">Properties Nearby City</a></li>
                                    </ul>
                                    <ul className="space-y-2.5">
                                        <li><a href="#featured" className="hover:text-white">Featured Projects</a></li>
                                        <li><a href="#cities" className="hover:text-white">Properties on Map</a></li>
                                        <li><a href="#allproperties" className="hover:text-white">Most Favourite Properties</a></li>
                                        <li><a href="#allproperties" className="hover:text-white">Upcoming Projects</a></li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div>
                            <div className="max-w-xs">
                                <h3 className="text-base font-bold text-white pb-3 border-b border-white/20">
                                    Quick Links
                                </h3>
                                <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 mt-4 text-xs md:text-sm text-gray-300">
                                    <ul className="space-y-2.5">
                                        <li><a href="#" className="hover:text-white">Home</a></li>
                                        <li><a href="#about" className="hover:text-white">About Us</a></li>
                                        <li><a href="#allproperties" className="hover:text-white">Properties</a></li>
                                        <li><a href="#featured" className="hover:text-white">Projects</a></li>
                                    </ul>
                                    <ul className="space-y-2.5">
                                        <li><a href="#partners" className="hover:text-white">Our Partners</a></li>
                                        <li><a href="#contact" className="hover:text-white">Contact Us</a></li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div>
                            <div className="max-w-xs lg:ml-auto">
                                <h3 className="text-base font-bold text-white pb-3 border-b border-white/20">
                                    Get in Touch
                                </h3>
                                <div className="mt-4 overflow-hidden h-32 w-full bg-gray-200">
                                    <iframe
                                        title="Satva Icon Vastral Location"
                                        src="https://www.google.com/maps?q=Satva+Icon,+Vastral,+Ahmedabad,+Gujarat+382418&output=embed"
                                        className="w-full h-full border-0"
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-white text-[#081733] py-3.5">
                <div className="max-w-360 mx-auto px-4 md:px-10 flex flex-wrap items-center justify-between gap-4">
                    <p className="text-xs md:text-sm font-medium">
                        © 2026 Affluent Lifestyle Properties (ALP). All Rights Reserved.
                    </p>

                    <div className="flex items-center gap-4">
                        <span className="text-xs md:text-sm font-medium">Follow Us:</span>
                        <div className="flex items-center gap-3.5 text-[#081733]">
                            <a href="#instagram" aria-label="Instagram" className="hover:opacity-75">
                                <FaInstagram className="size-4" />
                            </a>
                            <a href="#linkedin" aria-label="LinkedIn" className="hover:opacity-75">
                                <FaLinkedinIn className="size-4" />
                            </a>
                            <a href="#facebook" aria-label="Facebook" className="hover:opacity-75">
                                <FaFacebookF className="size-4" />
                            </a>
                            <a href="#twitter" aria-label="Twitter" className="hover:opacity-75">
                                <FaTwitter className="size-4" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;