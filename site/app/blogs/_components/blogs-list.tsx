"use client";

import { useEffect, useMemo } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
const posthog = { capture: (..._a: unknown[]) => {} };
import { Clock, ArrowRight } from "lucide-react";
import { getClientFileUrl } from "@/lib/utils";
import Pagination from "./pagination";

type BlogPost = {
  id: number;
  slug: string;
  title: string;
  excerpt?: string | null;
  featured_image_path?: string | null;
  published_at?: string | null;
  created_at: string;
  minutes_to_read?: number | null;
};

export function BlogsList({
  posts,
  currentPage,
  lastPage,
}: {
  posts: BlogPost[];
  currentPage: number;
  lastPage: number;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    // Ensure a pageview is captured on client navigation.
    // (Also helpful if capture_pageview is disabled later.)
    try {
      posthog.capture("$pageview", {
        $current_url:
          typeof window !== "undefined"
            ? window.location.href
            : `${pathname}${searchParams?.toString() ? `?${searchParams}` : ""}`,
      });
    } catch {
      // no-op
    }
  }, [pathname, searchParams]);

  const { latestPost, otherPosts } = useMemo(() => {
    if (currentPage > 1) {
      return { latestPost: null, otherPosts: posts };
    }
    const latest = posts.length > 0 ? posts[0] : null;
    const others = posts.length > 1 ? posts.slice(1) : [];
    return { latestPost: latest, otherPosts: others };
  }, [posts, currentPage]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-AU", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const captureOpen = (p: BlogPost, meta: Record<string, unknown>) => {
    try {
      posthog.capture("blog_opened", {
        post_id: p.id,
        post_slug: p.slug,
        post_title: p.title,
        ...meta,
      });
    } catch {
      // no-op
    }
  };

  return (
    <>
      {/* Featured Latest Post */}
      {latestPost && (
        <article className="mb-16">
          <Link
            href={`/blogs/${latestPost.slug}`}
            className="block group"
            onClick={() => captureOpen(latestPost, { placement: "featured" })}
          >
            <div className="grid md:grid-cols-2 gap-6 lg:gap-8 items-center">
              {/* Featured Image */}
              {latestPost.featured_image_path && (
                <div className="relative h-64 md:h-96 rounded-lg overflow-hidden">
                  <img
                    src={getClientFileUrl(latestPost.featured_image_path) || ""}
                    alt={latestPost.title}
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              )}

              {/* Content */}
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <time dateTime={latestPost.published_at || latestPost.created_at}>
                    {formatDate(latestPost.published_at || latestPost.created_at)}
                  </time>
                  {latestPost.minutes_to_read && (
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{latestPost.minutes_to_read} min read</span>
                    </div>
                  )}
                </div>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-brand-dark-purple group-hover:text-brand-light-purple transition-colors font-poppins">
                  {latestPost.title}
                </h2>
                {latestPost.excerpt && (
                  <p className="text-gray-600 text-lg leading-relaxed">{latestPost.excerpt}</p>
                )}
                <div className="flex items-center text-brand-light-purple group-hover:text-brand-dark-purple transition-colors font-medium">
                  Read more
                  <ArrowRight className="ml-2 h-4 w-4" />
                </div>
              </div>
            </div>
          </Link>
        </article>
      )}

      {/* Other Posts Grid */}
      {otherPosts.length > 0 && (
        <div className="mb-12">
          <h2 className="text-2xl md:text-3xl font-semibold text-brand-dark-purple mb-8 font-poppins">
            {currentPage === 1 ? "More Articles" : "Articles"}
            {lastPage > 1 && (
              <span className="block sm:inline sm:ml-3 text-base font-normal text-gray-500 mt-1 sm:mt-0">
                Page {currentPage} of {lastPage}
              </span>
            )}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {otherPosts.map((post, idx) => {
              const featuredImageUrl = post.featured_image_path
                ? getClientFileUrl(post.featured_image_path)
                : null;

              return (
                <article key={post.id} className="group">
                  <Link
                    href={`/blogs/${post.slug}`}
                    className="block"
                    onClick={() =>
                      captureOpen(post, { placement: "grid", index: idx + 1 })
                    }
                  >
                    {featuredImageUrl && (
                      <div className="relative h-48 rounded-lg overflow-hidden mb-4">
                        <img
                          src={featuredImageUrl}
                          alt={post.title}
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}
                    <div className="space-y-3">
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <time dateTime={post.published_at || post.created_at}>
                          {formatDate(post.published_at || post.created_at)}
                        </time>
                        {post.minutes_to_read && (
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>{post.minutes_to_read} min</span>
                          </div>
                        )}
                      </div>
                      <h3 className="text-xl font-semibold text-brand-dark-purple group-hover:text-brand-light-purple transition-colors font-poppins line-clamp-2">
                        {post.title}
                      </h3>
                      {post.excerpt && (
                        <p className="text-gray-600 line-clamp-3">{post.excerpt}</p>
                      )}
                      <div className="flex items-center text-brand-light-purple group-hover:text-brand-dark-purple transition-colors text-sm font-medium">
                        Read more
                        <ArrowRight className="ml-2 h-3 w-3" />
                      </div>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      )}

      <Pagination currentPage={currentPage} lastPage={lastPage} />

      {posts.length === 0 && (
        <div className="text-center py-16">
          <p className="text-gray-600 text-lg">No blog posts available yet.</p>
        </div>
      )}
    </>
  );
}

