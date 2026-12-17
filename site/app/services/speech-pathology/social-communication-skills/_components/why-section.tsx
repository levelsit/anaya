
import SocialWhyMattersImage from "@/assets/images/services/sp/subservice-SP-social-why-social-matters.webp";
import ImageWithBackdrop from "@/components/image-back-drop";

export default function WhySection() {
    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                <div className="mb-6 text-center text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-2 text-brand-dark-purple">
                        Why Social Communication & Social Skills <span className="text-brand-light-purple">Matter</span>
                    </h2>
                </div>

                <p className="text-base md:text-lg text-gray-700 font-poppins mb-8 md:mb-12 leading-relaxed">
                    Social communication skills allow us to connect with others, build relationships, navigate social situations and participate confidently in daily life. When these skills are challenging, it can lead to misunderstandings, social isolation, anxiety and reduced participation at school, work or in the community.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-center">
                    <div className="relative w-full aspect-[4/3] md:col-span-1">
                        <ImageWithBackdrop
                            imageUrl={SocialWhyMattersImage.src}
                            backdropColor="#E6C27A"
                            className="w-full h-full"
                            offset={14}
                            alt="Social communication therapy supporting interaction and connection"
                        />
                    </div>

                    <div className="space-y-4 md:space-y-6 md:col-span-2">
                        <p className="text-base md:text-lg text-gray-700 font-poppins leading-relaxed">
                            Targeted social communication therapy helps individuals develop the skills needed to interact effectively, understand social cues and communicate appropriately in different environments. With the right support, people of all ages can build confidence, connection and independence in social settings.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}