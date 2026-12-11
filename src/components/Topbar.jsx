import { FaPhoneAlt, FaEnvelope, FaInstagram, FaLinkedinIn, FaFacebookF, FaTwitter, } from "react-icons/fa";

const Topbar = () => {
    return (
        <div className="bg-[#081733] text-white text-xs">
            <div className="max-w-360 mx-auto py-2.5 px-4 md:px-10 flex flex-col md:flex-row justify-between items-center gap-2">
                <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-1">
                    <div className="flex items-center gap-2 whitespace-nowrap">
                        <FaPhoneAlt className="size-3.5 shrink-0" />
                        <p>Call Us: +91 12345 67890</p>
                    </div>
                    <div className="flex items-center gap-2 whitespace-nowrap">
                        <FaEnvelope className="size-3.5 shrink-0" />
                        <p>coretech@gmail.com</p>
                    </div>
                </div>

                <div className="flex items-center gap-3.5">
                    <p className="whitespace-nowrap">Follow Us:</p>
                    <div className="flex items-center gap-3">
                        <FaInstagram className="size-3.5 shrink-0 cursor-pointer hover:opacity-80" />
                        <FaLinkedinIn className="size-3.5 shrink-0 cursor-pointer hover:opacity-80" />
                        <FaFacebookF className="size-3.5 shrink-0 cursor-pointer hover:opacity-80" />
                        <FaTwitter className="size-3.5 shrink-0 cursor-pointer hover:opacity-80" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Topbar;