import JobCard from "./job-card";
import { WORK_TYPE_REMOTE, WORK_TYPE_ON_SITE, WORK_TYPE_HYBRID } from "@/constants/work-type";
import { EMPLOYMENT_TYPE_FULL_TIME, EMPLOYMENT_TYPE_PART_TIME, EMPLOYMENT_TYPE_CONTRACT, EMPLOYMENT_TYPE_CASUAL } from "@/constants/employment-type";
import Career from "@/models/career-model";

interface CareersResponse {
    data: Career[];
    success: boolean;
    message: string;
}

function formatWorkType(workType: number): string {
    switch (workType) {
        case WORK_TYPE_REMOTE:
            return "Remote";
        case WORK_TYPE_ON_SITE:
            return "On-site";
        case WORK_TYPE_HYBRID:
            return "Hybrid";
        default:
            return "N/A";
    }
}

function formatEmploymentType(employmentType: number): string {
    switch (employmentType) {
        case EMPLOYMENT_TYPE_FULL_TIME:
            return "Full-time";
        case EMPLOYMENT_TYPE_PART_TIME:
            return "Part-time";
        case EMPLOYMENT_TYPE_CONTRACT:
            return "Contract";
        case EMPLOYMENT_TYPE_CASUAL:
            return "Casual";
        default:
            return "N/A";
    }
}

async function getActiveCareers(): Promise<Career[]> {
    const apiUrl = process.env.API_INTERNAL_URL;
    const response = await fetch(`${apiUrl}/api/careers/active`, {
        cache: 'force-cache',
    });

    if (!response.ok) {
        throw new Error('Failed to fetch careers');
    }

    const result: CareersResponse = await response.json();
    return result.data || [];
}

export default async function CareersSection() {
    let activeCareers: Career[] = [];

    try {
        const careers = await getActiveCareers();
        activeCareers = careers.filter(
            (career) => career.is_active && new Date(career.expires_at) > new Date()
        );
    } catch (error) {
        console.error('Error fetching careers:', error);
    }

    return (
        <section id="open-positions" className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                <div className="text-center mb-12">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-brand-dark-purple mb-4">
                        Current Opportunities
                    </h2>
                    <p className="text-gray-600 font-poppins">
                        Submit your resume and cover letter to{" "} <br/>
                        <a href="mailto:careers@anayatherapy.com.au" className="text-primary-500 hover:underline">
                            careers@anayatherapy.com.au
                        </a>
                    </p>
                </div>

                {activeCareers.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-gray-600 font-poppins">No open positions at the moment. Please check back later.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                        {activeCareers.map((career) => (
                            <div key={career.id} className="min-h-[280px]">
                                <JobCard
                                id={career.id}
                                title={career.title}
                                description={career.description}
                                location={career.location}
                                workType={formatWorkType(career.work_type)}
                                employmentType={formatEmploymentType(career.employment_type)}
                                salaryRange={career.salary_range}
                                postedAt={career.posted_at}
                                slug={career.slug}
                            />
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
