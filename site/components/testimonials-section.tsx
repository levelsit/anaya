"use client";

import { useEffect, useState, type ReactNode } from "react";
import { MoveLeft, MoveRight } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";

export interface Testimonial {
  id: number;
  text: string | ReactNode;
  author: string;
  role?: string;
}

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

export default function TestimonialsSection({
  testimonials,
}: TestimonialsSectionProps) {
  // Change this to false when you want to show testimonials again.
  const HIDE_TESTIMONIALS = true;

  const [api, setApi] = useState<CarouselApi>();
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const handlePrev = () => {
    api?.scrollPrev();
  };

  const handleNext = () => {
    api?.scrollNext();
  };

  useEffect(() => {
    if (!api) return;

    const updateButtonStates = () => {
      setCanScrollPrev(api.canScrollPrev());
      setCanScrollNext(api.canScrollNext());
    };

    updateButtonStates();

    api.on("select", updateButtonStates);
    api.on("reInit", updateButtonStates);

    return () => {
      api.off("select", updateButtonStates);
      api.off("reInit", updateButtonStates);
    };
  }, [api]);

  if (HIDE_TESTIMONIALS) {
    return null;
  }

  return (
    <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
      <div className="mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-brand-dark-purple mb-4">
            Real <span className="text-primary-500">People</span>, Real{" "}
            <span className="text-primary-500">Outcomes</span>
          </h2>

          <p className="text-base md:text-lg text-brand-lighter-purple">
            Real experiences from clients who embraced our approach
          </p>
        </div>

        <Carousel
          setApi={setApi}
          opts={{
            align: "start",
            loop: false,
            dragFree: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {testimonials.map((testimonial) => (
              <CarouselItem key={testimonial.id} className="basis-full">
                <div className="flex flex-col items-center justify-center max-w-4xl mx-auto">
                  <div className="flex flex-col gap-6 relative w-full">
                    <div className="absolute left-0 top-0 bottom-0 w-4 h-32 bg-brand-light-purple" />

                    <div className="pl-8 text-center">
                      <blockquote className="text-base md:text-lg font-poppins text-gray-700 italic leading-relaxed mb-6">
                        &quot;{testimonial.text}&quot;
                      </blockquote>

                      <div className="text-sm md:text-base text-gray-500">
                        <p>
                          - {testimonial.author}
                          {testimonial.role && `, ${testimonial.role}`}
                        </p>
                      </div>

                      <div className="flex items-center justify-center gap-2 mt-8">
                        <button
                          type="button"
                          onClick={handlePrev}
                          disabled={!canScrollPrev}
                          className="w-10 h-10 rounded-full border-2 border-secondary-300 flex items-center justify-center text-brand-light-purple hover:bg-secondary-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          aria-label="Previous testimonial"
                        >
                          <MoveLeft className="w-5 h-5" />
                        </button>

                        <button
                          type="button"
                          onClick={handleNext}
                          disabled={!canScrollNext}
                          className="w-10 h-10 rounded-full bg-brand-light-purple flex items-center justify-center text-white hover:bg-opacity-90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          aria-label="Next testimonial"
                        >
                          <MoveRight className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}
