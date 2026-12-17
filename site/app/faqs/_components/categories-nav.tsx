"use client";

import { FAQCategory } from "./faqs-section";

interface CategoriesNavProps {
    categories: FAQCategory[];
    selectedCategory: string;
    onCategorySelect: (categoryId: string) => void;
}

export default function CategoriesNav({
    categories,
    selectedCategory,
    onCategorySelect,
}: CategoriesNavProps) {
    return (
        <div>
            <h2 className="text-lg md:text-xl font-semibold font-montserrat text-brand-dark-purple mb-4">
                Categories
            </h2>
            <div className="space-y-2">
                {categories.map((category) => {
                    const isSelected = selectedCategory === category.id;
                    return (
                        <button
                            key={category.id}
                            onClick={() => onCategorySelect(category.id)}
                            className={`
                                w-full text-left px-4 py-3 rounded-lg font-poppins text-sm md:text-base
                                transition-colors
                                ${
                                    isSelected
                                        ? "bg-purple-50 border-2 border-brand-light-purple text-brand-dark-purple font-medium"
                                        : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
                                }
                            `}
                        >
                            {category.name}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
