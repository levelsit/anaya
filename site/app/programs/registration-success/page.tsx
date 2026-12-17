"use client";

import { useMemo, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import http from "@/lib/http";
import Program from "@/models/program-model";
import Clinic from "@/models/clinic-model";
import GoogleCalendarIcon from "@/assets/svg/google-calendar.svg";
import OutlookCalendarIcon from "@/assets/svg/outlook.svg";

function RegistrationSuccessContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const slug = searchParams.get("slug");
    const clinicId = searchParams.get("clinicId");
    const scheduleDate = searchParams.get("scheduleDate");

    const { data: program } = useQuery({
        queryKey: ['program', slug],
        queryFn: async () => {
            if (!slug) return null;
            const response = await http.get<{ data: Program[] }>('/programs/all');
            const programs = response.data.data || [];
            return programs.find((p: Program) => p.slug === slug) || null;
        },
        enabled: !!slug,
    });

    const { data: clinic } = useQuery({
        queryKey: ['clinic', slug, clinicId],
        queryFn: async () => {
            if (!clinicId || !slug) return null;
            const response = await http.get<{ data: Clinic[] }>(`/programs/${slug}/available-clinics`);
            const clinics = response.data.data || [];
            return clinics.find((c: Clinic) => c.id === parseInt(clinicId)) || null;
        },
        enabled: !!clinicId && !!slug,
    });

    const programName = program?.name || "Program";
    const clinicName = clinic?.name || "Clinic";

    const formattedDate = useMemo(() => {
        if (!scheduleDate) return "";
        try {
            const date = new Date(scheduleDate);
            return format(date, "EEEE, MMMM d, yyyy");
        } catch {
            return scheduleDate;
        }
    }, [scheduleDate]);

    const shortFormattedDate = useMemo(() => {
        if (!scheduleDate) return "";
        try {
            const date = new Date(scheduleDate);
            return format(date, "EEEE, MMMM d, yyyy");
        } catch {
            return scheduleDate;
        }
    }, [scheduleDate]);

    const googleCalendarUrl = useMemo(() => {
        if (!scheduleDate || !programName || !clinicName) return "";

        try {
            const date = new Date(scheduleDate);
            const startDate = format(date, "yyyyMMdd");
            const endDate = format(date, "yyyyMMdd");

            const title = encodeURIComponent(programName);
            const details = encodeURIComponent(`Location: ${clinicName}`);
            const location = encodeURIComponent(clinicName);

            return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startDate}/${endDate}&details=${details}&location=${location}`;
        } catch {
            return "";
        }
    }, [scheduleDate, programName, clinicName]);

    const outlookCalendarUrl = useMemo(() => {
        if (!scheduleDate || !programName || !clinicName) return "";

        try {
            const date = new Date(scheduleDate);
            // Format: YYYY-MM-DDTHH:MM:SSZ (UTC timezone)
            const startDate = format(date, "yyyy-MM-dd'T'10:00:00") + 'Z';
            const endDate = format(new Date(date.getTime() + 60 * 60 * 1000), "yyyy-MM-dd'T'11:00:00") + 'Z';

            const subject = encodeURIComponent(programName);
            const body = encodeURIComponent(`Location: ${clinicName}`);
            const location = encodeURIComponent(clinicName);

            // Use outlook.office.com with deeplink format
            return `https://outlook.office.com/calendar/deeplink/compose?path=/calendar/action/compose&rru=addevent&startdt=${startDate}&enddt=${endDate}&subject=${subject}&body=${body}&location=${location}`;
        } catch {
            return "";
        }
    }, [scheduleDate, programName, clinicName]);

    const handleBackToPrograms = () => {
        router.push("/");
    };

    const handleGoogleCalendar = () => {
        if (googleCalendarUrl) {
            window.open(googleCalendarUrl, "_blank");
        }
    };

    const handleOutlookCalendar = () => {
        if (outlookCalendarUrl) {
            window.open(outlookCalendarUrl, "_blank");
        }
    };

    if (!slug) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <p className="text-gray-600 mb-4">No registration data found.</p>
                    <Button onClick={handleBackToPrograms}>Back to Programs</Button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-8">
            <div className="max-w-2xl w-full">
                <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
                    <div className="text-center mb-8">
                        <div className="flex justify-center mb-6">
                            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center">
                                <CheckCircle2 className="w-12 h-12 text-white" />
                            </div>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-montserrat font-semibold text-gray-900 mb-4">
                            Registration Completed!
                        </h1>
                        <p className="text-lg text-gray-700">
                            Welcome to <span className="font-semibold font-montserrat">{programName}</span> Program
                        </p>
                        {formattedDate && (
                            <p className="text-lg text-gray-700 mt-2">
                                Your spot has been secured for{" "}
                                <span className="font-semibold text-brand-light-purple">{formattedDate}</span>
                            </p>
                        )}
                    </div>

                    <div className="bg-gray-50 rounded-xl p-6 mb-8">
                        <h2 className="text-lg font-semibold text-brand-dark-purple mb-4">Registration Detail</h2>
                        <div className="space-y-3 grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <p className="text-sm text-gray-600">Selected Program</p>
                                <p className="text-base font-medium text-gray-900 mt-1">{programName}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">Clinic Location</p>
                                <p className="text-base font-medium text-gray-900 mt-1">{clinicName}</p>
                            </div>
                            {shortFormattedDate && (
                                <div>
                                    <p className="text-sm text-gray-600">Session Date</p>
                                    <p className="text-base font-medium text-gray-900 mt-1">{shortFormattedDate}</p>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="flex flex-col gap-4">
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button
                                onClick={handleGoogleCalendar}
                                disabled={!googleCalendarUrl}
                                className="flex-1 px-6 py-3 bg-white border-2 border-brand-dark-purple text-brand-dark-purple rounded-lg font-medium hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                <img src={GoogleCalendarIcon.src} alt="Google Calendar" className="w-5 h-5" />
                                Add to Google Calendar
                            </Button>
                            <Button
                                onClick={handleOutlookCalendar}
                                disabled={!outlookCalendarUrl}
                                className="flex-1 px-6 py-3 bg-white border-2 border-brand-dark-purple text-brand-dark-purple rounded-lg font-medium hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                <img src={OutlookCalendarIcon.src} alt="Outlook Calendar" className="w-5 h-5" />
                                Add to Outlook Calendar
                            </Button>
                        </div>
                        <Button
                            onClick={handleBackToPrograms}
                            className="w-full px-6 py-3 bg-brand-dark-purple text-white rounded-lg font-medium hover:bg-opacity-90 transition-colors"
                        >
                            Back to Home
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function RegistrationSuccessPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <p className="text-gray-600">Loading...</p>
                </div>
            </div>
        }>
            <RegistrationSuccessContent />
        </Suspense>
    );
}
