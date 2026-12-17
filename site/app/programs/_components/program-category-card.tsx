import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import ProgramCategory from "@/models/program-category-model";
import ProgramFallbackImage from "@/assets/images/programs/program-fallback-img.webp";
import SchoolReadinessImage from "@/assets/images/programs/school-readiness.webp";
import DecemberHolidayImage from "@/assets/images/programs/holiday-group-programs-banner.webp";
import { Button } from "@/components/ui/button";

interface ProgramCategoryCardProps {
    category: ProgramCategory & {
        imageUrl: string | null;
    };
}

export default function ProgramCategoryCard({
    category,
}: ProgramCategoryCardProps) {
    const localCategoryImages: Record<
        string,
        StaticImageData
    > = {
        "school-readiness": SchoolReadinessImage,
        "december-holiday-group-programs-2026":
            DecemberHolidayImage,
    };

    const localImage =
        localCategoryImages[category.slug];

    const imageUrl =
        localImage ??
        category.imageUrl ??
        ProgramFallbackImage;

    const description = category.description
        ? category.description
              .replace(/<[^>]*>/g, "")
              .substring(0, 150)
        : "";

    const truncatedDescription =
        description.length > 150
            ? `${description}...`
            : description;

    return (
        <div className="bg-white rounded-2xl overflow-hidden border border-gray-200">
            {/* Category Image */}
            <div className="relative w-full aspect-video">
                <Image
                    src={imageUrl}
                    alt={category.name}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                />
            </div>

            {/* Category Content */}
            <div className="p-6 md:p-8">
                <h3 className="text-2xl md:text-3xl font-montserrat font-semibold text-brand-dark-purple mb-4">
                    {category.name}
                </h3>

                {category.description && (
                    <p className="text-gray-600 text-base md:text-lg mb-6 leading-relaxed line-clamp-3">
                        {truncatedDescription}
                    </p>
                )}

                <Link
                    href={`/program-categories/${category.slug}`}
                >
                    <Button className="w-full bg-brand-light-purple hover:bg-brand-dark-purple/90 text-white rounded-full px-6 py-3 font-poppins font-semibold text-base">
                        Learn More
                    </Button>
                </Link>
            </div>
        </div>
    );
}
