"use client";

import Image from "next/image";
import Link from "next/link";
import { Twitter, Linkedin, Instagram, Facebook, Youtube } from "lucide-react";
import AlliedWhiteLogo from "@/assets/images/shared/anaya-logo-white.svg";
import EmailSubscription from "./_components/email-subscription";

export default function Footer() {

    const pages = [
        { label: "Home", href: "/" },
        { label: "Services", href: "/services" },
        { label: "Programs", href: "/programs" },
        { label: "Careers", href: "/careers" },
        { label: "Blogs", href: "/blogs" },
        { label: "Contact Us", href: "/contact-us" },
        { label: "FAQs", href: "/faqs" },
    ];

    const TwitterIcon = ({ className }: { className?: string }) => (
        <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="16" 
            height="16" 
            fill="currentColor" 
            viewBox="0 0 16 16" 
            className={className}
        >
            <path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865z" />
        </svg>
    );


    const TiktokIcon = ({ className }: { className?: string }) => (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="currentColor"
            viewBox="0 0 24 24"
            className={className}
        >
            <path d="M16.6 5.82c-1.04-1.18-1.61-2.7-1.6-4.32h-3.27v13.34a2.75 2.75 0 1 1-1.9-2.61V8.8a6 6 0 1 0 5.17 5.94V8.86c1.12.8 2.47 1.23 3.9 1.23V6.92c-.87 0-1.7-.38-2.3-1.1z" />
        </svg>
    );


    const socialLinks = [
        { icon: TwitterIcon, href: "#", label: "Twitter" },
        { icon: Linkedin, href: "#", label: "LinkedIn" },
        { icon: Instagram, href: "#", label: "Instagram" },
        { icon: Facebook, href: "#", label: "Facebook" },
        { icon: Youtube, href: "#", label: "Youtube" },
        { icon: TiktokIcon, href: "#", label: "Tiktok" },
    ];


    return (
        <footer className="w-full text-white bg-gradient-to-b from-[#18211b] via-[#1F2D22] to-[#2a3a2c] px-4">

            <div className="mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-8">

                <div className="grid grid-cols-1 xl:grid-cols-5 gap-6 xl:gap-8 mb-12">


                    {/* Company Info */}
                    <div className="xl:col-span-2 space-y-2">

                        <div className="space-y-2">
                            <a href={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/`} className="inline-block">
                                <Image
                                    src={AlliedWhiteLogo}
                                    alt="Anaya Therapy Logo"
                                    width={120}
                                    height={40}
                                    className="h-auto w-auto"
                                />
                            </a>
                        </div>


                        <p className="text-sm text-white/90 font-poppins">
                            Anaya Therapy is a registered NDIS provider.
                        </p>


                        <p className="text-sm text-brand-lighter-purple font-poppins leading-relaxed">
                            Anaya Therapy acknowledges the Traditional Owners and custodians of the lands on which we serve our communities. We pay our respect to Elders past, present and emerging. We are committed to providing respectful, inclusive and accessible care in a supportive environment for all.
                        </p>


                        <EmailSubscription />

                    </div>




                    {/* Pages / Locations / Payment */}
                    <div className="grid grid-cols-2 gap-6 xl:ml-24 xl:flex xl:flex-row xl:justify-between xl:gap-24">


                        {/* Pages */}
                        <div className="space-y-4">

                            <h3 className="text-base font-semibold font-montserrat mb-4">
                                Pages
                            </h3>

                            <ul className="space-y-3">

                                {pages.map((page)=>(
                                    <li key={page.label}>
                                        <a
                                            href={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${page.href}${page.href === "/" ? "" : "/"}`}
                                            className="text-sm text-white/80 hover:text-white transition-colors font-poppins font-thin whitespace-nowrap"
                                        >
                                            {page.label}
                                        </a>
                                    </li>
                                ))}

                            </ul>

                        </div>







                        {/* Payment Options */}
                        <div className="space-y-4">

                            <h3 className="text-base font-semibold font-montserrat mb-4 xl:whitespace-nowrap">
                                Payment Options
                            </h3>


                            <ul className="space-y-3">

                                <li className="text-sm text-white/80 font-poppins font-thin">
                                    Registered NDIS Provider
                                </li>


                                <li className="text-sm text-white/80 font-poppins font-thin">
                                    Medicare (eligible rebates)
                                </li>


                                <li className="text-sm text-white/80 font-poppins font-thin">
                                    Private Health Insurance
                                </li>


                                <li className="text-sm text-white/80 font-poppins font-thin">
                                    Private Payments
                                </li>

                            </ul>

                        </div>







                        {/* Contact */}
                        <div className="space-y-4">

                            <h3 className="text-base font-semibold font-montserrat mb-4">
                                Get in touch
                            </h3>


                            <div className="space-y-3 text-sm text-white/80 font-poppins">


                                <p>
                                    <a
                                        href="mailto:hello@anayatherapy.com.au"
                                        className="hover:text-white transition-colors font-thin"
                                    >
                                        hello@anayatherapy.com.au
                                    </a>
                                </p>


                                <p>
                                    <a
                                        href="tel:1300555000"
                                        className="hover:text-white transition-colors font-thin"
                                    >
                                        1300 555 000
                                    </a>
                                </p>

                            </div>

                        </div>


                    </div>

                </div>







                {/* Bottom */}
                <div className="border-t border-white/20 pt-8 flex flex-col xl:flex-row justify-between items-center gap-4">


                    <p className="text-sm text-white/70 font-poppins">
                        {new Date().getFullYear()} © All rights reserved by Anaya Therapy.
                    </p>




                    <div className="flex gap-3">

                        {socialLinks.map((social)=>{

                            const Icon = social.icon;

                            return (
                                <Link
                                    key={social.label}
                                    href={social.href}
                                    aria-label={social.label}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-full bg-brand-light-purple flex items-center justify-center hover:bg-opacity-90 transition-all duration-300"
                                >
                                    <Icon className="w-5 h-5 text-white"/>
                                </Link>
                            )

                        })}

                    </div>


                </div>


            </div>

        </footer>
    );
}
