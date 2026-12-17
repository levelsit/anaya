"use client";

import { useRouter } from "next/navigation";
import { MoveRight } from "lucide-react";

interface BlogCardProps {
  title: string;
  description: string;
  image: string | any;
  link: string;
}

export default function BlogCard({ title, description, image, link }: BlogCardProps) {
  const router = useRouter();
  
  // Handle both string URLs and image objects with .src property
  const imageSrc = typeof image === 'string' ? image : image?.src || image;
  
  return (
    <div 
      onClick={()=>router.push(link)}
      className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col group cursor-pointer"
    >
      {/* Blog Image */}
      <div className="p-4 pb-0">
        <div className="relative w-full aspect-video overflow-hidden rounded-lg">
          <img
            src={imageSrc}
            alt={title}
            className="object-cover rounded-lg"
            loading="lazy"
          />
        </div>
      </div>

      {/* Blog Content */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold text-brand-dark-purple group-hover:text-brand-light-purple transition-colors mb-3 font-montserrat">
          {title}
        </h3>
        <p className="text-sm text-brand-lighter-purple mb-4 flex-grow font-poppins">
          {description}
        </p>
        <span className="flex items-center gap-2 text-brand-light-purple font-medium transition-colors text-sm md:text-base">
          Read blog
          <MoveRight className="w-4 h-4" />
        </span>
      </div>
    </div>
  );
}

