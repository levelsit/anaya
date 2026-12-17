
interface KeysAreaCardProps {
    title: string;
    description: string;
}

export default function KeysAreaCard({ title, description }: KeysAreaCardProps) {
    return (
        <div className="bg-white rounded-3xl p-4 md:p-6 shadow-sm transition-shadow h-full flex flex-col group">
            <div className="flex-1">
                <h3 className="text-base md:text-lg font-montserrat font-semibold text-brand-dark-purple mb-2">
                    {title}
                </h3>
                <p className="text-xs md:text-sm text-brand-lighter-purple font-poppins">
                    {description}
                </p>
            </div>
        </div>
    );
}
