"use client";

interface BreadcrumbItem {
  label: string;
}

interface ServiceHeroSectionProps {
  breadcrumbs: BreadcrumbItem[];
  title: string;
  description: string;
  height?: string;
  className?: string;
}

export default function ServiceHeroSection({
  breadcrumbs,
  title,
  description,
  height = "h-[200px]",
  className = "",
}: ServiceHeroSectionProps) {
  return (
    <section className={`relative w-full ${height} overflow-hidden rounded-2xl md:mx-8 lg:mx-auto  mt-4 md:mt-6 lg:mt-8 ${className}`}>
      {/* Dark Purple Background with Wavy Pattern */}
      <div 
        className="absolute inset-0 w-full h-full rounded-2xl bg-brand-dark-purple"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(95,117,82, 0.3) 0%, transparent 50%),
                            radial-gradient(circle at 80% 80%, rgba(95,117,82, 0.2) 0%, transparent 50%),
                            linear-gradient(135deg, rgba(49,64,43, 0.1) 0%, transparent 100%)`,
        }}
      />
      
      {/* Content Container */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center px-4 md:px-8 py-4">
        {/* Breadcrumb Badge */}
        <div className="mb-3">
          <div className="inline-flex items-center px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 shadow-lg">
            {breadcrumbs.map((crumb, index) => (
              <div key={index} className="flex items-center">
                {index > 0 && (
                  <span className="text-xs md:text-sm lg:text-base text-white/70 font-poppins mx-1.5">/</span>
                )}
                <span className="text-xs md:text-sm lg:text-base text-white/90 font-poppins">
                  {crumb.label}
                </span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Main Heading */}
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-white mb-3 text-center">
          {title}
        </h1>
        
        {/* Description */}
        <p className="text-xs md:text-sm lg:text-lg text-white/90 text-center max-w-3xl leading-relaxed font-poppins px-4">
          {description}
        </p>
      </div>
    </section>
  );
}

