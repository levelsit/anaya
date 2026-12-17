"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MoveRight } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: string | any;
  link: string;
  image?: string | any;
}

export default function ServiceCard({ title, description, icon, link, image }: ServiceCardProps) {
  const [isActive, setIsActive] = useState(false);

  const handleMouseEnter = () => {
    setIsActive(true);
  };

  const handleMouseLeave = () => {
    setIsActive(false);
  };

  const handleClick = () => {
    setIsActive(!isActive);
  };

  return (
    <div
      className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col relative group overflow-hidden h-full"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
    >
      {/* Overlay Image - slides up from bottom */}
      {image && (
        <div
          className={`absolute inset-0 transition-all duration-500 ease-in-out rounded-xl overflow-hidden w-full h-full ${
            isActive
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-full"
          }`}
        >
          <Image
            src={image}
            alt={title}
            className="object-cover rounded-xl w-full h-full"
          />
          
          {/* Button overlay on image */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-[calc(100%-2rem)] z-20">
            <Link
              href={link}
              className="flex items-center justify-between bg-white/90 backdrop-blur-sm rounded-full px-4 py-3 text-brand-dark-purple font-semibold hover:bg-white transition-all duration-300"
            >
              <span className="font-montserrat">{title}</span>
              <div className="w-8 h-8 rounded-full bg-brand-light-purple flex items-center justify-center ml-3">
                <MoveRight className="w-4 h-4 text-white" />
              </div>
            </Link>
          </div>
        </div>
      )}

      {/* Content - visible on top */}
      <div className={`relative z-10 flex flex-col h-full transition-opacity duration-300 select-none ${isActive && image ? "opacity-0" : "opacity-100"}`}>
        <div className="mb-4 w-8 h-8">
          <Image
            src={icon}
            alt={`${title} icon`}
            width={32}
            height={32}
            className="w-full h-full"
          />
        </div>

        <h3 className="text-md font-semibold text-brand-dark-purple mb-3 font-montserrat">
          {title}
        </h3>

        <p className="text-sm text-brand-lighter-purple mb-2 font-poppins line-clamp-3">
          {description}
        </p>

        {/* Button at the bottom */}
        <div className="mt-auto pt-2">
          <Link
            href={link}
            className="w-10 h-10 flex items-center justify-center text-brand-light-purple ml-auto"
            aria-label={`Learn more about ${title}`}
          >
            <MoveRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
