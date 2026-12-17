"use client";

import { Button } from "@/components/ui/button";
import ServicesSupportingYouBanner from "@/assets/images/services/aha/services-aha-supporting-you-banner.webp";

const CAREERS_MAILTO = (() => {
    const subject = encodeURIComponent("Career inquiry");
    const body = encodeURIComponent(
        "Hi,\n\nI'm interested in joining the Anaya Therapy team. I didn't see a role that matched my background, but I'd love to connect.\n\nThanks,"
    );
    return `mailto:careers@anayatherapy.com.au?subject=${subject}&body=${body}`;
})();

export default function CtaSection() {
    return (
        <section className="relative w-full overflow-visible md:overflow-visible rounded-2xl md:mx-8 md:w-auto lg:w-full lg:mx-auto mt-4 md:mt-6 lg:mt-8">
            {/* Vibrant Purple Base Background */}
            <div
                className="absolute inset-0 w-full h-full rounded-2xl"
                style={{
                    backgroundColor: "#5F7552",
                }}
            />

            {/* desktop Content Container */}
            <div className="hidden md:flex relative z-10 w-full h-full flex flex-col md:flex-row items-start md:items-center justify-between ">
                {/* Left Side - Text Content */}
                <div className="flex flex-col items-start justify-center flex-1 px-4 md:px-8 py-10 gap-2">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-white mb-3 text-left">
                        <span>
                            Can&apos;t see the{" "}
                            <span className="text-brand-yellow">right role</span> for you?
                        </span>
                    </h2>

                    <p className="text-xs md:text-sm lg:text-lg text-white/90 text-left max-w-3xl leading-relaxed font-poppins">
                        We&apos;re always on the lookout for passionate professionals to join our team.
                        If you don&apos;t see a position that fits, feel free to reach out.
                    </p>
                    <Button
                        asChild
                        className="bg-brand-dark-purple mt-4 text-white px-6 py-4 rounded-full font-montserrat font-semibold hover:bg-opacity-90 transition-all duration-300 text-sm md:text-base"
                        variant="default"
                    >
                        <a href={CAREERS_MAILTO}>Join our team</a>
                    </Button>
                </div>

                {/* Right Side - Image with overlapping head */}
                <div className="relative flex-shrink-0 z-20" style={{ marginTop: "-3rem" }}>
                    <img
                        src={ServicesSupportingYouBanner.src}
                        alt="Anaya Therapy team supporting each other"
                        className="object-contain w-full h-100"
                    />
                </div>
            </div>

            {/* mobile Content Container */}
            <div className="flex md:hidden relative z-10 w-full h-full flex-col items-center justify-between ">
                <div className="flex flex-col w-full px-4 pt-8 gap-8">
                    <h2 className="text-3xl sm:text-4xl font-montserrat font-semibold text-white mb-3">
                        <span>
                            Can&apos;t see the{" "}
                            <span className="text-brand-yellow">right role</span>
                            <br />
                            for you?
                        </span>
                    </h2>
                    <p className="text-lg text-white/90 max-w-3xl font-poppins leading-relaxed">
                        We&apos;re always on the lookout for passionate professionals to join our team.
                        If you don&apos;t see a position that fits, feel free to reach out.
                    </p>
                    <Button
                        asChild
                        className="bg-brand-dark-purple mt-4 text-white w-full h-12 rounded-full font-montserrat font-semibold hover:bg-opacity-90 transition-all duration-300 text-sm md:text-base"
                        variant="default"
                    >
                        <a href={CAREERS_MAILTO}>Join our team</a>
                    </Button>
                </div>

                {/* Bottom - Image */}
                <div className="w-full flex justify-center">
                    <img
                        src={ServicesSupportingYouBanner.src}
                        alt="Anaya Therapy team supporting each other"
                        className="object-contain h-96"
                    />
                </div>
            </div>
        </section>
    );
}
