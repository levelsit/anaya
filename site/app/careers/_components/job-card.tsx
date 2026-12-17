"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MapPin, Calendar } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface JobCardProps {
    id: number;
    title: string;
    description: string;
    location: string;
    workType: string;
    employmentType: string;
    salaryRange?: string;
    postedAt: string;
    slug: string;
}

export default function JobCard({
    id,
    title,
    description,
    location,
    workType,
    employmentType,
    salaryRange,
    postedAt,
    slug,
}: JobCardProps) {
    const formatPostedDate = (dateString: string) => {
        try {
            const date = new Date(dateString);
            return formatDistanceToNow(date, { addSuffix: true });
        } catch {
            return "Recently";
        }
    };

    return (
        <Link href={`/careers/${slug}`} className="block h-full">
            <div className="bg-white border border-purple-200 rounded-xl p-6 hover:shadow-lg transition-shadow h-full flex flex-col">
                <h3 className="text-lg font-bold text-brand-light-purple font-montserrat">
                    {title.toUpperCase()}
                </h3>

                <p className="text-sm text-gray-600 mb-2 font-poppins line-clamp-2">
                    {description}
                </p>

                {/* <div className="flex items-center gap-2 text-sm text-gray-500 mb-4 font-poppins">
                    <Calendar className="h-4 w-4 flex-shrink-0" />
                    <span>{formatPostedDate(postedAt)}</span>
                </div> */}

                <div className="mb-4 border-y border-purple-100 overflow-hidden">
                    <table className="w-full text-sm font-poppins">
                        <tbody>
                            <tr>
                                <td className="px-3 py-2 text-brand-dark-purple font-semibold border-r border-purple-100">{workType}</td>
                                {employmentType && (
                                    <td className="px-3 py-2 text-brand-dark-purple font-semibold border-r border-purple-100">{employmentType}</td>
                                )}
                                {salaryRange && (
                                    <td className="px-3 py-2 text-brand-dark-purple font-semibold">{salaryRange}</td>
                                )}
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div className="flex items-center justify-between space-x-4 mt-auto">
                    <div className="flex items-center min-w-0">
                        <MapPin className="h-4 w-4 flex-shrink-0" />
                        <span className="truncate">{location}</span>
                    </div>

                    <Button
                        asChild
                        className="flex-shrink-0 bg-primary-500 hover:bg-primary-600 text-white font-montserrat font-medium rounded-full"
                    >
                        <Link href={`/careers/${slug}`}>View Details</Link>
                    </Button>
                </div>
            </div>
        </Link>
    );
}
