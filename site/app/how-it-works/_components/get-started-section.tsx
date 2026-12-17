import { FileText, Phone, CalendarCheck, Video } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import ImageBackDrop from "@/components/image-back-drop";
import GetStartedImage from "@/assets/images/how-it-works/how it works-your-simple.webp";

const steps = [
    {
      number: 1,
      title: "Submit a Referral",
      description:
        "Complete our secure online referral form or ask your support coordinator, GP, or case manager to refer you. We’ll review your needs and get started quickly.",
      accent: "brand-light-purple",
      icon: FileText,
    },
    {
      number: 2,
      title: "Assessment & Consultation",
      description:
        "We’ll contact you to complete an initial consultation, understand your goals, and carry out a simple assessment to determine the right support for you.",
      accent: "brand-light-purple",
      icon: Phone,
    },
    {
      number: 3,
      title: "Personalised Therapy Plan",
      description:
        "Based on your assessment, we create a tailored therapy plan and schedule sessions that fit your routine.",
      accent: "brand-light-purple",
      icon: CalendarCheck,
    },
    {
      number: 4,
      title: "Ongoing Support & Progress",
      description:
        "Start your sessions with a qualified therapist and receive continuous support, progress tracking, and adjustments to help you achieve your goals.",
      accent: "brand-light-purple",
      icon: Video,
    },
  ];



export default function GetStartedSection() {
  return (
    <section id="how-it-works" className="relative py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-heading font-semibold tracking-tight text-deep-midnight-blue">
            Your Simple Step-by-Step{" "}
            <span className="text-brand-light-purple"> Allied Health Journey</span>
          </h2>
          <p className="mt-3 text-sm text-deep-midnight-blue/80 leading-relaxed sm:text-base">
            We’ve streamlined the process so you can focus on outcomes not paperwork or technology. Here’s how your journey with Anaya Therapy begins:

          </p>
        </header>

        <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-12">
          {/* Left panel: image with backdrop (fixed width on desktop) */}
          <div className="w-full shrink-0 lg:w-2/5">
            <div className="relative aspect-[4/3] w-full">
              <ImageBackDrop
                imageUrl={GetStartedImage.src}
                backdropColor="#5F7552"
                offset={14}
                className="h-full w-full"
                alt="Getting started with allied health services"
              />
            </div>
          </div>

          {/* Right panel: steps in 2 columns */}
          <div className="min-w-0 flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {steps.map((step) => {

              return (
                <Card key={step.number} className="group overflow-hidden">
                  <CardContent>
                    <div className="flex items-center gap-3">
                      <div
                        className="inline-flex h-12 w-12 shrink-0 flex-col items-center justify-center gap-0.5 rounded-full bg-brand-light-purple/10 text-brand-light-purple"
                      >
                        <span className="text-xs font-bold leading-none">{step.number}</span>
                      </div>
                      <h3 className="text-base font-heading font-semibold text-deep-midnight-blue sm:text-lg">
                        {step.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm font-body leading-snug text-deep-midnight-blue/75">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
