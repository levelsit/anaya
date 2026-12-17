"use client";

import Image from "next/image";
import Link from "next/link";
import { MoveUpRight } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardAction,
  CardContent,
} from "@/components/ui/card";
import { truncateText } from "@/lib/utils";
import ServiceFeatureImage from "@/assets/images/services/service-feature-sample.webp";

interface ServiceFeatureCardProps {
  title: string;
  description: string;
  image: string | any;
  imageAlt?: string;
  link?: string;
  className?: string;
}

// export default function ServiceFeatureCard({
//   title,
//   description,
//   image,
//   imageAlt,
//   link,
//   className = "",
// }: ServiceFeatureCardProps) {


//   const truncatedDescription = truncateText(description, 120);

//   const cardContent = (
//     <Card
//       className={`
//         group rounded-2xl overflow-hidden
//         !bg-white !text-brand-dark-purple
//         transition-all duration-300 ease-in-out
//         hover:!bg-primary-500 hover:!text-white
//         shadow-sm hover:shadow-xl flex flex-col
//         py-0 gap-0 h-full
//         border border-gray-50
//         p-2
//         ${link ? "cursor-pointer" : ""}
//         ${className}
//       `}
//       title={description}
//     >
//       <CardHeader className="p-4 pb-2">
//         <div className="flex items-start justify-between gap-4">
//           <CardTitle
//             data-slot="card-title"
//             className="text-md md:text-lg font-semibold font-montserrat text-brand-dark-purple group-hover:text-white leading-snug flex-1"
//           >
//             {title}
//           </CardTitle>

//           {link && (
//             <CardAction>
//               <div
//                 className="
//                   flex h-8 w-8 md:h-10 md:w-10 items-center justify-center rounded-full
//                   bg-white text-primary-500
//                   transition-colors flex-shrink-0
//                   group-hover:bg-white group-hover:text-primary-500
//                 "
//               >
//                 <MoveUpRight className="w-4 h-4 md:w-5 md:h-5" />
//               </div>
//             </CardAction>
//           )}
//         </div>
//       </CardHeader>

//       <CardContent className="px-4 pb-2 pt-0">
//         <p className="text-xs md:text-sm font-poppins leading-relaxed text-brand-lighter-purple group-hover:text-white transition-colors duration-300">
//           {truncatedDescription}
//         </p>
//       </CardContent>

//       {/* Image */}
//       <div className="px-4 pb-5 md:pb-6 mt-auto">
//         <div className="relative w-full aspect-[4/3] overflow-hidden rounded-xl">
//           <Image
//             src={image}
//             alt={imageAlt || title}
//             fill
//             className="object-cover transition-transform duration-300 group-hover:scale-105"
//             unoptimized
//           />
//         </div>
//       </div>
//     </Card>
//   );

//   if (link) {
//     return (
//       <Link href={link} className="block h-full">
//         {cardContent}
//       </Link>
//     );
//   }

//   return <div className="h-full">{cardContent}</div>;
// }


export default function ServiceFeatureCard({
    title,
    description,
    image,
    imageAlt,
    link,
    className = "",
  }: ServiceFeatureCardProps) {
  
  const isProduction = process.env.NEXT_PUBLIC_ENV === "production";
  const devInteractive = !isProduction;

  const thereIsImage = image === ServiceFeatureImage;
  const descriptionText = !thereIsImage ? truncateText(description, 120) : description;

  const cardContent = (
    <Card
      className={`
          relative overflow-hidden rounded-2xl
          !bg-white !text-brand-dark-purple
          shadow-sm flex flex-col
          py-0 gap-0 h-full
          border border-gray-50
          p-2
          ${devInteractive ? "transition-shadow duration-300 ease-out group-hover:shadow-xl" : ""}
          ${className}
        `}
      title={devInteractive ? description : undefined}
    >
      {devInteractive && (
        <div
          className="pointer-events-none absolute inset-0 z-0 origin-bottom scale-y-0 bg-primary-500 transition-transform duration-300 ease-out group-hover:scale-y-100"
          aria-hidden
        />
      )}

      <div className="relative z-10 flex min-h-0 flex-1 flex-col">
        <CardHeader className="p-4 pb-2">
          <div className="flex items-start justify-between gap-4">
            <CardTitle
              data-slot="card-title"
              className={`text-md md:text-lg font-semibold font-montserrat text-brand-dark-purple leading-snug flex-1 ${
                devInteractive ? "transition-colors duration-300 ease-out group-hover:text-white" : ""
              }`}
            >
              {title}
            </CardTitle>

            {link && devInteractive && (
              <CardAction>
                <div
                  className="
                  flex h-8 w-8 md:h-10 md:w-10 items-center justify-center rounded-full
                  bg-white text-primary-500
                  transition-colors flex-shrink-0
                  group-hover:bg-white group-hover:text-primary-500
                "
                >
                  <MoveUpRight className="w-4 h-4 md:w-5 md:h-5" />
                </div>
              </CardAction>
            )}
          </div>
        </CardHeader>

        <CardContent className="px-4 pb-2 pt-0">
          <p
            className={`text-xs md:text-sm font-poppins leading-relaxed text-brand-lighter-purple ${
              devInteractive ? "transition-colors duration-300 ease-out group-hover:text-white" : ""
            }`}
          >
            {descriptionText}
          </p>
        </CardContent>

        {!thereIsImage && (
          <div className="mt-auto px-4 pb-5 md:pb-6">
            <div className="relative w-full aspect-[4/3] overflow-hidden rounded-xl">
              <Image
                src={image}
                alt={imageAlt || title}
                fill
                className={`object-cover ${
                  devInteractive ? "transition-transform duration-300 ease-out group-hover:scale-105" : ""
                }`}
                unoptimized
              />
            </div>
          </div>
        )}
      </div>
    </Card>
  );

  if (link && !isProduction) {
    return (
      <Link href={link} className="group block h-full">
        {cardContent}
      </Link>
    );
  }

  return (
    <div className={`h-full ${devInteractive ? "group" : ""}`}>{cardContent}</div>
  );
}