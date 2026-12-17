"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MoveUpRight } from "lucide-react";
import { ReactNode } from "react";
import ServicesEnhancingContactUsImage from "@/assets/images/shared/services-enhancing-contact-us.webp";

interface ServiceContactUsCardProps {
  children: ReactNode;
  className?: string;
}

export default function ServiceContactUsCard({ 
  children, 
  className = "" 
}: ServiceContactUsCardProps) {
  return (
    <div className={`md:row-span-2 flex ${className}`}>
      <div className="bg-primary-500 rounded-2xl p-4 md:p-6 text-white w-full h-full flex flex-col justify-between">
        {/* Top Content - Customizable via children */}
        <div className="flex-shrink">
          {children}
        </div>

        {/* Bottom Contact Section - Fixed */}
        <div className="mt-auto flex-shrink-0">
          <div className="bg-primary-400 rounded-full px-2 md:px-3 py-2 flex items-center gap-2 md:gap-2 w-full min-w-0">
            {/* Thumbnail Image - Circular */}
            <div className="relative w-32 h-10 md:w-32 md:h-12 rounded-full overflow-hidden flex-shrink-0">
              <Image
                src={ServicesEnhancingContactUsImage}
                alt="Anaya Therapy Contact Us"
                fill
                className="object-cover"
              />
            </div>

            {/* Contact Text */}
            <span className="text-white font-montserrat text-lg md:text-sm flex-1 min-w-0 whitespace-nowrap">
              Contact Us
            </span>

            {/* Circular Button */}
            <Link href="/contact-us" className="flex-shrink-0">
              <Button
                className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary-700 hover:bg-primary-800 p-0 flex items-center justify-center flex-shrink-0"
                variant="default"
              >
                <MoveUpRight className="w-5 h-5 md:w-6 md:h-6 text-white" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
