import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="max-w-2xl mx-auto text-center">
        {/* 404 Number */}
        <h1 className="text-9xl md:text-[12rem] font-montserrat font-bold text-brand-dark-purple mb-4 leading-none">
          404
        </h1>
        
        {/* Error Message */}
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-montserrat font-semibold text-gray-900 mb-4">
          Page Not Found
        </h2>
        
        {/* Description */}
        <p className="font-poppins text-base md:text-lg text-gray-600 mb-8 leading-relaxed">
          Sorry, we couldn't find the page you're looking for. The page might have been moved, deleted, or the URL might be incorrect.
        </p>
        
        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a href={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/`}>
            <Button className="bg-brand-dark-purple text-white px-8 py-6 md:px-10 rounded-full font-montserrat font-semibold hover:bg-opacity-90 transition-all duration-300 text-sm md:text-base flex items-center gap-2">
              <Home className="w-5 h-5" />
              Go Back Home
            </Button>
          </a>
          <Link href="/services">
            <Button 
              variant="outline" 
              className="px-8 py-6 md:px-10 rounded-full font-montserrat font-semibold transition-all duration-300 text-sm md:text-base border-2 border-brand-dark-purple text-brand-dark-purple hover:bg-brand-dark-purple hover:text-white"
            >
              Our Services
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}

