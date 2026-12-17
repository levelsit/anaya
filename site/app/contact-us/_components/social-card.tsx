import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { ReactNode } from "react";

interface SocialCardProps {
    /** Lucide icon component or custom SVG (img, inline SVG, or React node) */
    icon: ReactNode;
    title: string;
    url: string;
    iconBgColor?: string;
    iconColor?: string;
    iconBgGradient?: string;
}

export default function SocialCard({
    icon,
    title,
    url,
    iconBgColor,
    iconColor,
    iconBgGradient
}: SocialCardProps) {
    const iconBgClass = iconBgGradient || iconBgColor || "bg-gray-100";

    return (
        <Link
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white border border-gray-200 rounded-xl p-2 md:p-4 hover:shadow-lg transition-all group relative"
        >
            <div className="flex items-center justify-between mb-4 border-b border-gray-200 pb-2">
                <h3 className="text-lg md:text-xl font-semibold text-brand-dark-purple font-montserrat mb-2">
                    {title}
                </h3>
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-brand-light-purple transition-colors" />
            </div>

            <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-lg ${iconBgClass} flex items-center justify-center flex-shrink-0 [&_svg]:h-6 [&_svg]:w-6 [&_img]:h-6 [&_img]:w-6 ${iconColor || "text-brand-light-purple"}`}>
                    {icon}
                </div>
                <p className="text-sm md:text-sm text-gray-600 font-poppins break-all">
                    {url}
                </p>
            </div>
        </Link>
    );
}
