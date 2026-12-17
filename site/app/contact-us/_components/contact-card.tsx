import { withBase } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface ContactCardProps {
    icon: LucideIcon;
    title: string;
    contactInfo: string;
    href: string;
}

export default function ContactCard({ icon: Icon, title, contactInfo, href }: ContactCardProps) {
    return (
        <div className="bg-white border border-gray-200 rounded-xl p-6 md:p-8 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-center mb-4">
                <div className="w-14 h-14 rounded-full bg-purple-100 flex items-center justify-center">
                    <Icon className="h-8 w-8 text-brand-light-purple" />
                </div>
            </div>
            <h3 className="text-lg md:text-xl font-semibold text-brand-dark-purple font-montserrat mb-2">
                {title}
            </h3>
            <a 
                href={withBase(href)} 
                className="text-sm md:text-base text-gray-600 font-poppins hover:text-brand-light-purple transition-colors"
            >
                {contactInfo}
            </a>
        </div>
    );
}
