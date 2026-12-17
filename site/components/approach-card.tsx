import { LucideIcon } from "lucide-react";

interface ApproachCardProps {
    icon: LucideIcon;
    title: string;
    description: string;
}

export default function ApproachCard({ icon: Icon, title, description }: ApproachCardProps) {
    return (
        <div className="bg-white border border-gray-200 rounded-xl p-4 md:p-5 transition-shadow">

            <div className="flex-shrink-0 mb-4">
                <div className="w-8 h-8 md:w-10 md:h-10 bg-brand-light-purple rounded-lg flex items-center justify-center">
                    <Icon className="w-4 h-4 md:w-5 md:h-5 text-white" />
                </div>
            </div>
            <div className="flex items-start gap-3">
                <div className="flex-1">
                    <h3 className="text-base md:text-lg font-montserrat font-semibold text-brand-dark-purple mb-2">
                        {title}
                    </h3>
                    <p className="text-sm text-gray-700 font-poppins leading-relaxed">
                        {description}
                    </p>
                </div>
            </div>
        </div>
    );
}
