import ImageWithBackdrop from "@/components/image-back-drop";
import { Calendar, Users } from "lucide-react";
import GraduationCelebration from "@/assets/images/careers/graduation-celebration.webp";

export default function ProgramOverview() {
  

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12 items-center">
                    {/* Left Section - Text Content */}
                    <div className="space-y-6 lg:col-span-2">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-montserrat font-semibold text-brand-dark-purple">
                            Program <span className="text-brand-light-purple">Overview</span>
                        </h2>
                        
                        <p className="text-base md:text-lg text-gray-600 font-poppins leading-relaxed">
                            Our Graduate Program was designed to offer you an empowering blend of personalised mentorship and autonomous exploration, enabling you to not only unlock your full potential, but also exceed expectations in both your professional journey and personal aspirations.
                        </p>

                        {/* Key Features */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                            {/* Program Duration */}
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center">
                                    <Calendar className="h-6 w-6 text-brand-light-purple" />
                                </div>
                                <div>
                                    <p className="text-xl font-semibold text-brand-dark-purple font-montserrat mb-1">
                                        2 years
                                    </p>
                                    <p className="text-sm text-gray-600 font-poppins">
                                        Program Duration
                                    </p>
                                </div>
                            </div>

                            {/* Mentorship */}
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center">
                                    <Users className="h-6 w-6 text-brand-light-purple" />
                                </div>
                                <div>
                                    <p className="text-xl font-semibold text-brand-dark-purple font-montserrat mb-1">
                                        1:1 Mentorship
                                    </p>
                                    <p className="text-sm text-gray-600 font-poppins">
                                        Personal Guidance
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Section - Image */}
                    <div className="w-full h-full min-h-[400px] md:min-h-[300px] lg:col-span-1">
                        <ImageWithBackdrop
                            imageUrl={GraduationCelebration.src}
                            backdropColor="#DCEEF7"
                            offset={14}
                            className="w-full h-full"
                            alt="Graduate program participants in graduation caps and gowns"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
