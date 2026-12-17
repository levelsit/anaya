import Link from "next/link";
import { Button } from "@/components/ui/button";
import BlogCard from "@/components/blog-card";
import Post from "@/models/post-model";
import { getClientFileUrl } from "@/lib/utils";
import Blog1 from "@/assets/images/landing-page/blog-sample.webp";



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

async function getLatestPosts(limit: number = 3): Promise<Post[]> {
    try {
        const apiUrl = process.env.API_INTERNAL_URL;
        const response = await fetch(
            `${apiUrl}/api/published-posts?page=1&per_page=${limit}&sort=created_at&sort_by=desc&with_deleted=false`,
            {
                cache: 'force-cache',
            }
        );

        if (!response.ok) {
            throw new Error(`Failed to fetch: ${response.status}`);
        }

        const result: PostResponse = await response.json();
        return result.data || [];
    } catch (error) {
        console.error('Error fetching posts:', error);
        return [];
    }
}

export default async function BlogsSection() {
    const posts = await getLatestPosts(3);

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12 md:mb-16 gap-4">
                    <div className="flex flex-col gap-2">
                        <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-brand-dark-purple font-rethink-sans">
                            Check Out Our <span className="text-brand-light-purple">Tips and Resources</span>
                        </h2>
                        <p className="text-base md:text-lg text-brand-lighter-purple">
                            Keep up to date with our practical resources, information and news
                        </p>
                    </div>

                    <Link href="/blogs">
                        <Button className="w-full md:w-auto px-8 py-6 bg-brand-light-purple text-white rounded-full font-thin hover:bg-opacity-90 transition-all duration-300 text-base md:text-lg">
                            View Blogs
                        </Button>
                    </Link>
                </div>

                {posts.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                        {posts.map((post) => {
                            const imageUrl = post.featured_image_path 
                                ? getClientFileUrl(post.featured_image_path) 
                                : Blog1.src;
                            
                            return (
                                <BlogCard
                                    key={post.id}
                                    title={post.title}
                                    description={post.excerpt || post.title}
                                    image={imageUrl}
                                    link={`/blogs/${post.slug}`}
                                />
                            );
                        })}
                    </div>
                ) : (
                    <div className="text-center py-8">
                        <p className="text-gray-500">No blog posts available yet.</p>
                    </div>
                )}
            </div>
        </section>
    );
}

