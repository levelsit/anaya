import ProgramCategory from "@/models/program-category-model";
import { getClientFileUrl } from "@/lib/utils";
import ProgramCategoryCard from "./program-category-card";

interface ProgramCategoryResponse {
    data: ProgramCategory[];
    success: boolean;
    message: string;
}

async function getAllProgramCategories(): Promise<ProgramCategory[]> {
    try {
        const apiUrl = process.env.API_INTERNAL_URL;

        const response = await fetch(
            `${apiUrl}/api/program-categories/all`,
            {
                cache: "force-cache",
            }
        );

        if (!response.ok) {
            throw new Error(
                `Failed to fetch: ${response.status}`
            );
        }

        const result: ProgramCategoryResponse =
            await response.json();

        return result.data ?? [];
    } catch (error) {
        console.error(
            "Error fetching program categories:",
            error
        );

        return [];
    }
}

export default async function ExploreOurPrograms() {
    const categories =
        await getAllProgramCategories();

    // Only show active categories
    const activeCategories =
        categories.filter(
            (category) =>
                category.status === 1
        );

    if (activeCategories.length === 0) {
        return (
            <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
                <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                    <div className="text-center">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-montserrat font-semibold text-brand-dark-purple mb-6">
                            Explore Our{" "}
                            <span className="text-brand-light-purple">
                                Programs
                            </span>
                        </h2>

                        <p className="text-brand-dark-purple font-poppins text-xl md:text-2xl lg:text-3xl font-semibold mb-4 max-w-3xl mx-auto">
                            Stay Tuned
                        </p>

                        <p className="text-brand-lighter-purple font-poppins text-base md:text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed">
                            We&apos;re working on exciting new
                            programs designed to nurture growth,
                            creativity, and confidence in every
                            child. Check back soon to discover
                            engaging activities and opportunities
                            that will inspire and support your
                            child&apos;s development.
                        </p>
                    </div>
                </div>
            </section>
        );
    }

    // Add image URLs to categories
    const categoriesWithImages =
        activeCategories.map(
            (category) => {
                const imageUrl =
                    category.image_path
                        ? getClientFileUrl(
                              category.image_path
                          )
                        : null;

                return {
                    ...category,
                    imageUrl:
                        imageUrl ?? null,
                };
            }
        );

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">

                {/* Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-montserrat font-semibold text-brand-dark-purple mb-4">
                        Explore Our{" "}
                        <span className="text-brand-light-purple">
                            Programs
                        </span>
                    </h2>

                    <p className="text-brand-lighter-purple font-poppins text-base md:text-lg max-w-2xl mx-auto">
                        Discover engaging activities designed to
                        nurture growth, creativity, and confidence
                        in every child.
                    </p>
                </div>

                {/* Program Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
                    {categoriesWithImages.map(
                        (category) => (
                            <ProgramCategoryCard
                                key={category.id}
                                category={category}
                            />
                        )
                    )}
                </div>

            </div>
        </section>
    );
}
