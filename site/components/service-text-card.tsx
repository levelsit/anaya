"use client";

import { ReactNode } from "react";

interface ServiceTextCardProps {
  children: ReactNode;
  className?: string;
}

export default function ServiceTextCard({ 
  children, 
  className = "" 
}: ServiceTextCardProps) {
  return (
    <div className={`bg-primary-500 rounded-2xl p-6 md:p-8 text-white ${className}`}>
      <p className="font-poppins text-base md:text-md leading-relaxed">
        {children}
      </p>
    </div>
  );
}

