import Link from "next/link";

interface PaginationProps {
    currentPage: number;
    lastPage: number;
    baseUrl?: string;
}

/** First/last page, current ± neighbours; ellipsis between gaps. */
function getVisiblePages(currentPage: number, lastPage: number): (number | "ellipsis")[] {
    if (lastPage <= 1) return [];

    const delta = 1;
    const pageSet = new Set<number>();
    pageSet.add(1);
    pageSet.add(lastPage);
    for (let p = currentPage - delta; p <= currentPage + delta; p++) {
        if (p >= 1 && p <= lastPage) pageSet.add(p);
    }

    const sorted = [...pageSet].sort((a, b) => a - b);
    const out: (number | "ellipsis")[] = [];
    let prev: number | undefined;

    for (const p of sorted) {
        if (prev !== undefined && p - prev > 1) {
            out.push("ellipsis");
        }
        out.push(p);
        prev = p;
    }

    return out;
}

export default function Pagination({
    currentPage,
    lastPage,
    baseUrl = "/blogs",
}: PaginationProps) {
    if (lastPage <= 1) {
        return null;
    }

    const items = getVisiblePages(currentPage, lastPage);

    return (
        <nav
            className="flex flex-wrap justify-center items-center gap-2 sm:gap-4 mt-12"
            aria-label="Blog list pagination"
        >
            {currentPage > 1 && (
                <Link
                    href={`${baseUrl}?page=${currentPage - 1}`}
                    rel="prev"
                    className="px-4 py-2 border border-gray-300 rounded-lg text-brand-dark-purple hover:bg-brand-light-purple hover:text-white transition-colors"
                >
                    Previous
                </Link>
            )}

            <div className="flex flex-wrap justify-center items-center gap-2">
                {items.map((item, idx) =>
                    item === "ellipsis" ? (
                        <span
                            key={`e-${idx}`}
                            className="px-2 text-gray-500 select-none"
                            aria-hidden
                        >
                            …
                        </span>
                    ) : (
                        <Link
                            key={item}
                            href={`${baseUrl}?page=${item}`}
                            className={`min-w-[2.5rem] text-center px-3 py-2 rounded-lg transition-colors ${
                                item === currentPage
                                    ? "bg-brand-dark-purple text-white"
                                    : "border border-gray-300 text-brand-dark-purple hover:bg-brand-light-purple hover:text-white"
                            }`}
                            aria-current={item === currentPage ? "page" : undefined}
                        >
                            {item}
                        </Link>
                    ),
                )}
            </div>

            {currentPage < lastPage && (
                <Link
                    href={`${baseUrl}?page=${currentPage + 1}`}
                    rel="next"
                    className="px-4 py-2 border border-gray-300 rounded-lg text-brand-dark-purple hover:bg-brand-light-purple hover:text-white transition-colors"
                >
                    Next
                </Link>
            )}
        </nav>
    );
}
