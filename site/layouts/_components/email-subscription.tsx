"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Mail, User } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import http from "@/lib/http";

const HUBSPOT_PORTAL_ID = process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID;
const HUBSPOT_FORM_ID = process.env.NEXT_PUBLIC_HUBSPOT_EMAIL_FORM_ID;

type SubscribeFormValues = {
  name: string;
  email: string;
};

export default function EmailSubscription() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<SubscribeFormValues>({
    defaultValues: { name: "", email: "" },
  });

  const submitToHubSpot = async (name: string, email: string) => {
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
        const timeoutId = setTimeout(() => controller.abort(), 3000); // 3 second timeout
        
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
        { name: "firstname", value: name || "" },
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
  };

  const onSubscribe = async (values: SubscribeFormValues) => {
    setIsSubmitting(true);
    try {
      const response = await http.post("/email-subscriptions/store", {
        name: values.name || undefined,
        email: values.email,
        source: "footer",
      });
      const data = response.data;

      if (data.success) {
        try {
          await submitToHubSpot(values.name?.trim() ?? "", values.email);
        } catch {
          // HubSpot optional; subscription already saved
        }
        toast.success(data.message || "Successfully subscribed!");
        reset();
      } else {
        toast.error(data.message || "Failed to subscribe");
      }
    } catch (error: unknown) {
      const err = error as { response?: { data?: { errors?: Record<string, string[]>; message?: string } } };
      if (err.response?.data?.errors) {
        const validationErrors = err.response.data.errors;
        const firstError = Object.values(validationErrors)[0];
        toast.error(Array.isArray(firstError) ? firstError[0] : String(firstError));
      } else {
        const errorMessage =
          err.response?.data?.message ||
          (error as Error)?.message ||
          "Failed to subscribe. Please try again.";
        toast.error(errorMessage);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-3 max-w-md">
      <form onSubmit={handleSubmit(onSubscribe)} className="space-y-3">
        <div className="space-y-1">
          <div className="relative">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center z-10">
              <User className="w-4 h-4 text-gray-300" />
            </div>
            <input
              type="text"
              placeholder="First name"
              {...register("name", {
                required: "First name is required",
                maxLength: { value: 255, message: "First name must be 255 characters or less" },
              })}
              className="w-full pl-12 pr-4 py-3 bg-gray-800/50 border border-gray-700 rounded-full text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-brand-light-purple focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isSubmitting}
            />
          </div>
          {errors.name && (
            <p className="text-red-400 text-xs font-poppins pl-2">{errors.name.message}</p>
          )}
        </div>
        <div className="space-y-1">
          <div className="relative">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center z-10">
              <Mail className="w-4 h-4 text-gray-300" />
            </div>
            <input
              type="email"
              placeholder="Enter your email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Invalid email address",
                },
              })}
              className="w-full pl-12 pr-4 py-3 bg-gray-800/50 border border-gray-700 rounded-full text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-brand-light-purple focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isSubmitting}
            />
          </div>
          {errors.email && (
            <p className="text-red-400 text-xs font-poppins pl-2">{errors.email.message}</p>
          )}
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-auto cursor-pointer bg-brand-light-purple text-white py-2 px-5 rounded-full font-semibold hover:bg-opacity-90 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Subscribing..." : "Subscribe"}
        </button>
      </form>
      <p className="text-xs text-white/70 font-poppins">
        By subscribing you agree to our{" "}
        <Link href="/privacy-policy" className="text-white hover:underline">
          Privacy Policy
        </Link>
      </p>
    </div>
  );
}

