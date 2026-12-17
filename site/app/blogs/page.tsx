import type { Metadata } from "next";
import { Suspense } from "react";
import Post from "@/models/post-model";
import { BlogsList } from "./_components/blogs-list";

function BlogsListFallback() {
    return (
        <div className="animate-pulse space-y-8" aria-hidden>
            <div className="h-64 md:h-96 rounded-lg bg-gray-100" />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="h-64 rounded-lg bg-gray-100" />
                ))}
            </div>
        </div>
    );
}



interface PostResponse {
    data: Post[];
    total: number;
    per_page: number;
    current_page: number;
    last_page: number;
    from: number;
    to: number;
    success: boolean;
}

interface PageProps {
    searchParams: Promise<{ page?: string }>;
}

async function getPosts(page: number = 1): Promise<PostResponse> {
    try {
        const apiUrl = process.env.API_INTERNAL_URL;
        const response = await fetch(
            `${apiUrl}/api/published-posts?page=${page}&featured_list=1&sort=created_at&sort_by=desc&with_deleted=false`,
            {
                cache: 'force-cache',
            }
        );

        if (!response.ok) {
            throw new Error(`Failed to fetch: ${response.status}`);
        }

        return (await response.json()) as PostResponse;
    } catch (error) {
        console.error('Error fetching posts:', error);
        return {
            data: [],
            total: 0,
            per_page: 10,
            current_page: 1,
            last_page: 1,
            from: 0,
            to: 0,
            success: false,
        };
    }
}

const title = "Blogs | Allied Health Articles | Anaya Therapy";
const description = "Read the latest articles and insights from Anaya Therapy. Expert advice on therapy, NDIS support, and helping children and families thrive.";
export const metadata: Metadata = {
    title: title,
    description: description,
    keywords: [
        "blog",
        "articles",
        "therapy advice",
        "NDIS support",
        "paediatric therapy",
        "allied health",
        "Australia",
    ],
    openGraph: {
        title: title,
        description: description,
        url: "/blogs",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description,
    },
    alternates: {
        canonical: "/blogs",
    },
};

export default async function BlogsPage() {
    const currentPage = 1;
    const lastPage = 1;
    const posts: Post[] = [];

    return (
        <main className="min-h-screen bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl py-8 md:py-12">
                <div className="mb-12">
                    <h1 className="text-4xl md:text-5xl font-semibold text-brand-dark-purple mb-4 font-poppins">
                        Our Blogs
                    </h1>
                    <p className="text-lg text-gray-600 max-w-2xl">
                        Stay updated with the latest insights, tips, and stories from Anaya Therapy
                    </p>
                </div>

                <Suspense fallback={<BlogsListFallback />}>
                    <BlogsList
                        posts={posts}
                        currentPage={currentPage}
                        lastPage={lastPage}
                    />
                </Suspense>
            </div>
        </main>
    );
}
