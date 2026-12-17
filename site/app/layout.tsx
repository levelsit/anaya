import type { Metadata } from "next";
import Script from "next/script";
import "@fontsource/montserrat/300.css";
import "@fontsource/montserrat/400.css";
import "@fontsource/montserrat/500.css";
import "@fontsource/montserrat/600.css";
import "@fontsource/montserrat/700.css";
import "@fontsource/poppins/300.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/rethink-sans/400.css";
import "@fontsource/rethink-sans/500.css";
import "@fontsource/rethink-sans/600.css";
import "@fontsource/rethink-sans/700.css";
import "@fontsource/rethink-sans/800.css";
import "./globals.css";
import Navbar from "@/layouts/navbar";
import Footer from "@/layouts/footer";
import { Providers } from "./providers";
import { Toaster } from "sonner";
import Accessibilik from "accessibility-react-widget/next";

const montserrat = { variable: "" };
const poppins = { variable: "" };
const rethinkSans = { variable: "" };

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

const SITE_TITLE =
  "Anaya Therapy – Trusted NDIS Allied Health Support Across Australia";

const SITE_DESCRIPTION =
  "Trusted NDIS allied health provider across Australia. Occupational Therapy, Speech Pathology, Psychology, Behaviour Support, Physiotherapy & Exercise Physiology. Get support today.";

const SOCIAL_SHARE_IMAGE = "/og-image.png";

export const metadata: Metadata = {
  title: {
    default: SITE_TITLE,
    template: "%s",
  },

  description: SITE_DESCRIPTION,

  keywords: [
    "NDIS provider",
    "allied health services",
    "occupational therapy",
    "speech pathology",
    "physiotherapy",
    "psychology",
    "behaviour support",
    "exercise physiology",
    "telehealth",
    "Australia",
  ],

  authors: [{ name: "Anaya Therapy" }],
  creator: "Anaya Therapy",
  publisher: "Anaya Therapy",

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://anayatherapy.com.au"
  ),

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_AU",
    url: "/",
    siteName: "Anaya Therapy",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: SOCIAL_SHARE_IMAGE,
        width: 1200,
        height: 630,
        alt: "Meet Anaya Therapy",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [SOCIAL_SHARE_IMAGE],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  icons: {
    icon: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/favicon.ico`,
    apple: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/favicon.ico`,
  },

  manifest: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/site.webmanifest`,

  verification: {
    // Add verification codes if needed.
    // google: "your-google-verification-code",
    // yandex: "your-yandex-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-white">
      <body
        className={`${poppins.variable} ${montserrat.variable} ${rethinkSans.variable} min-h-screen bg-white font-poppins antialiased`}
      >
          <Providers>
            <Navbar />
            {children}
          </Providers>

        <Accessibilik />
        <Footer />

        <Toaster
          position="top-center"
          richColors
          toastOptions={{
            className: "font-sans",
          }}
        />

        {GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />

            <Script id="gtag-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_MEASUREMENT_ID}');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
