import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import ContactInformationSection from "./_components/contact-information-section";

const title = "Contact Us | Anaya Therapy";
const description = "Get in touch with Anaya Therapy. Reach out for partnership opportunities, general inquiries, or connect with us on social media. We're here to support you and your family's allied health journey.";

export const metadata: Metadata = {
  title: title,
  description: description,
  keywords: [
    "contact Anaya Therapy",
    "allied health contact",
    "therapy contact",
    "NDIS provider contact",
    "partnership opportunities",
    "allied health inquiries",
    "paediatric therapy contact",
    "Australia",
  ],
  openGraph: {
    title: title,
    description: description,
    url: "/contact-us",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: title,
    description: description,
  },
  alternates: {
    canonical: "/contact-us",
  },
};

export default function ContactUsPage() {
    return (
        <div className="min-h-screen bg-white pb-8 mx-4 md:mx-10">
            <HeroSection />
            <ContactInformationSection />
        </div>
    );
}