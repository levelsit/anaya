"use client";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import SupportingYouBannerImage from "@/assets/images/services/aha/services-aha-supporting-you-banner.webp";


export default function CtaSection() {
    const router = useRouter();

    const onClickReferNow = () => {
        const mode = process.env.NEXT_PUBLIC_REFER_MODE;
        const url = process.env.NEXT_PUBLIC_REFER_URL;

        if (mode === "redirect" && url) {
            window.open(url, "_blank", "noopener,noreferrer");
            return;
        }

        router.push("/refer-now");
    };
    return (

        <section className="relative w-full overflow-visible xl:overflow-visible rounded-2xl xl:mx-8 xl:w-auto 2xl:w-full 2xl:mx-auto mt-4 xl:mt-6 2xl:mt-8">
            {/* Vibrant Purple Base Background */}
            <div
                className="absolute inset-0 w-full h-full rounded-2xl"
                style={{
                    backgroundColor: '#5F7552',
                }}
            />

            {/* desktop Content Container */}
            <div className="hidden xl:flex relative z-10 w-full h-full flex flex-col xl:flex-row items-start xl:items-center justify-between ">
                {/* Left Side - Text Content */}
                <div className="flex flex-col items-start justify-center flex-1 px-4 xl:px-8 py-10 gap-2">
                    {/* Main Heading */}
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-white mb-3 text-left">
                        <span>
                            Supporting <span className="text-brand-yellow">You</span>,<br /> Everyday
                        </span>
                    </h2>

                    {/* Description */}
                    <p className="text-xs md:text-sm lg:text-lg text-white/90 text-left max-w-3xl leading-relaxed font-poppins">
                        Join the thousands of people already experiencing the benefits of evidence-based therapy and supportive care.
                    </p>
                    <Button onClick={onClickReferNow} className="bg-brand-dark-purple mt-4 text-white px-6 py-4 rounded-full font-montserrat font-semibold hover:bg-opacity-90 transition-all duration-300 text-sm xl:text-base" variant="default">
                        Find the Right Therapist for You
                    </Button>
                </div>

                {/* Right Side - Image with overlapping head */}
                <div className="relative flex-shrink-0 z-20" style={{ marginTop: '-3rem' }}>
                    <img
                        src={SupportingYouBannerImage.src}
                        alt="Supporting You Banner"
                        className="object-contain w-full h-100"
                    />
                </div>
            </div>

            {/* mobile Content Container */}
            <div className="flex xl:hidden relative z-10 w-full h-full flex-col items-center justify-between ">
                <div className="flex flex-col w-full px-4 pt-8 gap-8">
                    <h2 className="text-4xl font-montserrat font-semibold text-white mb-3 ">
                        <span>
                            Supporting <span className="text-brand-yellow">You</span>,<br /> Everyday
                        </span>
                    </h2>
                    <p className="text-lg text-white/90 max-w-3xl font-poppins">
                        Join the thousands of people already experiencing the benefits of evidence-based therapy and supportive care.
                    </p>
                    <Button onClick={onClickReferNow} className="bg-brand-dark-purple mt-4 text-white w-full h-12 rounded-full font-montserrat font-semibold hover:bg-opacity-90 transition-all duration-300 text-sm xl:text-base" variant="default">
                        Find the Right Therapist for You
                    </Button>
                </div>

                {/* Bottom - Image */}
                <div className="w-full flex justify-center">
                    <img
                        src={SupportingYouBannerImage.src}
                        alt="Supporting You Banner"
                        className="object-contain h-96"
                    />
                </div>
            </div>

        </section>
    );
}

