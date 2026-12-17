"use client";

import Image from "next/image";
import { Handshake, Mail, Phone, Linkedin, Instagram, Twitter, Youtube, Music2, Facebook } from "lucide-react";
import ContactCard from "./contact-card";
import SocialCard from "./social-card";
import LinkedInIcon from "@/assets/svg/linked-in-icon.svg";
import InstagramIcon from "@/assets/svg/instagram-icon.svg";
import TwitterIcon from "@/assets/svg/twitter-icon.svg";
import YoutubeIcon from "@/assets/svg/youtube-icon.svg";
import TiktokIcon from "@/assets/svg/tiktok-icon.svg";
import FacebookIcon from "@/assets/svg/facebook-icon.svg";

export default function ContactInformationSection() {
    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Contact Information Section */}
                <div className="mb-16 md:mb-20">
                    <h2 className="text-3xl md:text-4xl text-center lg:text-5xl font-montserrat font-semibold text-brand-dark-purple mb-8 md:mb-12">
                        Contact <span className="text-brand-light-purple">Information</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                        <ContactCard
                            icon={Handshake}
                            title="Partnership Opportunities"
                            contactInfo="partners@anayatherapy.com.au"
                            href="mailto:partners@anayatherapy.com.au"
                        />
                        <ContactCard
                            icon={Mail}
                            title="General Queries Email"
                            contactInfo="hello@anayatherapy.com.au"
                            href="mailto:hello@anayatherapy.com.au"
                        />
                        <ContactCard
                            icon={Phone}
                            title="Contact Us"
                            contactInfo="1300 555 000"
                            href="tel:1300555000"
                        />
                    </div>
                </div>

                {/* Social Links Section */}
                <div>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl text-center font-montserrat font-semibold text-brand-dark-purple mb-8 md:mb-12">
                        Social <span className="text-brand-light-purple">Links</span>
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                        <SocialCard
                            icon={<Image src={LinkedInIcon} alt="" width={24} height={24} className="h-4 w-4" />}
                            title="LinkedIn"
                            url="#"
                            iconBgColor="bg-blue-50"
                            iconColor="text-[#0077B5]"
                        />
                        <SocialCard
                            icon={<Image src={InstagramIcon} alt="" width={24} height={24} className="h-4 w-4" />}
                            title="Instagram"
                            url="#"
                            iconBgColor="bg-pink-100"
                            iconColor="text-white"
                        />
                        <SocialCard
                            icon={<Image src={TwitterIcon} alt="" width={24} height={24} className="h-4 w-4" />}
                            title="Twitter"
                            url="#"
                            iconBgColor="bg-gray-100"
                            iconColor="text-white"
                        />
                        <SocialCard
                            icon={<Image src={YoutubeIcon} alt="" width={24} height={24} className="h-4 w-4" />}
                            title="Youtube"
                            url="#"
                            iconBgColor="bg-red-50"
                            iconColor="text-[#FF0000]"
                        />
                        <SocialCard
                            icon={<Image src={TiktokIcon} alt="" width={24} height={24} className="h-4 w-4" />}
                            title="Tiktok"
                            url="#"
                            iconBgColor="bg-gray-200"
                            iconColor="text-white"
                        />
                        <SocialCard
                            icon={<Image src={FacebookIcon} alt="" width={24} height={24} className="h-4 w-4" />}
                            title="Facebook"
                            url="#"
                            iconBgColor="bg-blue-50"
                            iconColor="text-[#1877F2]"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
