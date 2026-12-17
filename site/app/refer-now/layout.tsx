import type { Metadata } from "next";

const title = "Refer Now | Anaya Therapy";
const description = "Submit a referral to Anaya Therapy for allied health services. Our easy-to-use referral form helps you refer participants for the care they need.";
export const metadata: Metadata = {
    title: title,
    description: description,
    keywords: [
        "refer now",
        "referral form",
        "NDIS referral",
        "allied health referral",
        "therapy referral",
        "occupational therapy referral",
        "speech pathology referral",
        "psychology referral",
        "NDIS services",
        "allied health services",
        "paediatric therapy",
        "referral process",
        "Australia",
    ],
    openGraph: {
        title: title,
        description: description,
        url: "/refer-now",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description,
    },
    alternates: {
        canonical: "/refer-now",
    },
};

export default function ReferNowLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
