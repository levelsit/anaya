"use client";

import { useForm } from "react-hook-form";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import http from "@/lib/http";
import Talking from "@/assets/images/careers/talking.webp";

const HUBSPOT_PORTAL_ID = process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID;
const HUBSPOT_FORM_ID = process.env.NEXT_PUBLIC_HUBSPOT_EMAIL_FORM_ID;

interface FormData {
    name: string;
    email: string;
    phone: string;
}

async function submitToHubSpot(name: string, email: string, phone: string) {
    if (!HUBSPOT_PORTAL_ID || !HUBSPOT_FORM_ID) return;
    const url = `https://api.hsforms.com/submissions/v3/integration/submit/${HUBSPOT_PORTAL_ID}/${HUBSPOT_FORM_ID}`;
    
    const getCookie = (name: string): string | undefined => {
        if (typeof document === "undefined") return undefined;
        const value = `; ${document.cookie}`;
        const parts = value.split(`; ${name}=`);
        if (parts.length === 2) return parts.pop()?.split(";").shift();
        return undefined;
    };
    
    const getIpAddress = async (): Promise<string | undefined> => {
        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 3000);
            
            const response = await fetch("https://api.ipify.org?format=json", {
                method: "GET",
                signal: controller.signal,
            });
            clearTimeout(timeoutId);
            const data = await response.json();
            return data.ip;
        } catch {
            return undefined;
        }
    };
    
    const hutk = getCookie("hubspotutk");
    const pageUri = typeof window !== "undefined" ? window.location.href : undefined;
    const pageName = typeof document !== "undefined" ? document.title : undefined;
    const ipAddress = await getIpAddress();
    
    const body: {
        fields: Array<{ name: string; value: string }>;
        context?: {
            hutk?: string;
            pageUri?: string;
            pageName?: string;
            ipAddress?: string;
        };
        skipValidation?: boolean;
    } = {
        fields: [
            { name: "email", value: email },
            { name: "firstname", value: name?.trim() ?? "" },
            { name: "phone", value: phone?.trim() ?? "" },
        ],
        skipValidation: true,
    };
    
    if (hutk || pageUri || pageName || ipAddress) {
        body.context = {};
        if (hutk) body.context.hutk = hutk;
        if (pageUri) body.context.pageUri = pageUri;
        if (pageName) body.context.pageName = pageName;
        if (ipAddress) body.context.ipAddress = ipAddress;
    }
    
    await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
    });
}

export default function RevUpYourCareerSection() {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm<FormData>();

    const downloadPdf = async () => {
        try {
            const response = await http.get("/graduate-program-pdf", {
                responseType: "blob",
            });
            
            // Create a blob from the response
            const blob = new Blob([response.data], { type: "application/pdf" });
            const url = window.URL.createObjectURL(blob);
            
            // Create a temporary link and trigger download
            const link = document.createElement("a");
            link.href = url;
            link.download = "Allied_X_Graduate_Program_info.pdf";
            document.body.appendChild(link);
            link.click();
            
            // Clean up
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        } catch (error: any) {
            toast.error("Failed to download PDF. Please try again.");
        }
    };

    const onSubmit = async (data: FormData) => {
        try {
            const response = await http.post("/email-subscriptions/store", {
                email: data.email,
                name: data.name,
                phone: data.phone,
                source: "graduate_programs",
            });
            const resData = response.data;

            if (resData?.success !== false) {
                try {
                    await submitToHubSpot(data.name ?? "", data.email, data.phone ?? "");
                } catch {
                    // HubSpot optional; subscription already saved
                }
                toast.success("Information pack request submitted successfully!");
                reset();
                await downloadPdf();
            } else {
                toast.error(resData?.message || "Failed to submit.");
            }
        } catch (error: any) {
            if (error.response?.data?.errors) {
                const validationErrors = error.response.data.errors;
                const firstError = Object.values(validationErrors)[0];
                toast.error(Array.isArray(firstError) ? firstError[0] : firstError);
            } else {
                toast.error(error.response?.data?.message || "Failed to submit. Please try again.");
            }
        }
    };

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                <div className="grid grid-cols-1 lg:grid-cols-7 gap-8 md:gap-12 items-center">
                    {/* Left Section - Promotional Content */}
                    <div className="space-y-6 lg:col-span-3">
                        <div>
                            <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-brand-dark-purple mb-2 uppercase">
                                REV UP YOUR <span className="text-brand-light-purple">CAREER!</span>
                            </h2>
                        </div>
                        <p className="text-base md:text-md text-brand-lighter-purple font-poppins">
                            Download our Graduate Program information Pack
                        </p>
                        <div className="w-full h-[200px] md:h-[220px] md:w-[400px] rounded-xl overflow-hidden">
                            <Image
                                src={Talking.src}
                                alt="Talking"
                                width={600}
                                height={400}
                                className="w-full h-full object-cover rounded-xl"
                                loading="lazy"
                                unoptimized={true}
                            />
                        </div>
                    </div>

                    {/* Right Section - Form */}
                    <div className="w-full lg:col-span-4">
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            <div>
                                <Label htmlFor="name" className="text-brand-dark-purple font-poppins mb-2 block">
                                    Name <span className="text-red-500">*</span>
                                </Label>
                                <Input
                                    id="name"
                                    type="text"
                                    placeholder="Name"
                                    {...register("name", {
                                        required: "Name is required",
                                    })}
                                    disabled={isSubmitting}
                                    className="w-full bg-gray-50 border-gray-200 disabled:opacity-50"
                                />
                                {errors.name && (
                                    <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                                )}
                            </div>

                            <div>
                                <Label htmlFor="email" className="text-brand-dark-purple font-poppins mb-2 block">
                                    Email <span className="text-red-500">*</span>
                                </Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="Enter Email"
                                    {...register("email", {
                                        required: "Email is required",
                                        pattern: {
                                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                            message: "Invalid email address",
                                        },
                                    })}
                                    disabled={isSubmitting}
                                    className="w-full bg-gray-50 border-gray-200 disabled:opacity-50"
                                />
                                {errors.email && (
                                    <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                                )}
                            </div>

                            <div>
                                <Label htmlFor="phone" className="text-brand-dark-purple font-poppins mb-2 block">
                                    Phone Number <span className="text-red-500">*</span>
                                </Label>
                                <Input
                                    id="phone"
                                    type="tel"
                                    placeholder="Enter Phone Number"
                                    {...register("phone", {
                                        required: "Phone number is required",
                                    })}
                                    disabled={isSubmitting}
                                    className="w-full bg-gray-50 border-gray-200 disabled:opacity-50"
                                />
                                {errors.phone && (
                                    <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                                )}
                            </div>

                            <Button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-40 rounded-full bg-brand-light-purple hover:bg-brand-dark-purple text-white font-montserrat py-6 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? "Submitting..." : "Download PDF"}
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}