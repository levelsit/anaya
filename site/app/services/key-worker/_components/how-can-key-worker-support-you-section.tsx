import Image from "next/image";
import KeyworkPrincipals from "@/assets/images/services/keywork-principals.webp";

export default function HowCanKeyWorkerSupportYouSection() {
    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Header */}
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-gray-800 mb-4">
                        How can your Key Worker <span className="text-primary-500">support you</span>?
                    </h2>
                    <p className="text-base md:text-lg text-gray-600 font-poppins max-w-3xl mx-auto">
                        Your Key Worker uses an integrated intervention approach to provide personalised support to address your child's unique needs, founded on four key quality areas:
                    </p>
                </div>

                {/* Diagram Image */}
                <div className="flex justify-center items-center py-8 md:py-12">
                    <div className="relative w-full max-w-4xl">
                        <Image
                            src={KeyworkPrincipals}
                            alt="Key Worker Support Principles Diagram"
                            className="md:w-3/5 mx-auto h-auto rounded-lg"
                            unoptimized
                        />
                    </div>
                </div>

                {/* Principles Table */}
                <div className="overflow-x-auto mt-12 md:mt-16">
                    <table className="w-full border-collapse bg-white rounded-lg shadow-sm">
                        <thead>
                            <tr>
                                <th className="bg-purple-200 text-gray-800 font-semibold font-montserrat p-4 text-left border border-gray-200">
                                    Family
                                </th>
                                <th className="bg-purple-200 text-gray-800 font-semibold font-montserrat p-4 text-left border border-gray-200">
                                    Inclusion
                                </th>
                                <th className="bg-purple-200 text-gray-800 font-semibold font-montserrat p-4 text-left border border-gray-200">
                                    Teamwork
                                </th>
                                <th className="bg-purple-200 text-gray-800 font-semibold font-montserrat p-4 text-left border border-gray-200">
                                    Universal Principles
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className="p-4 border border-gray-200 text-gray-700 font-poppins text-sm md:text-base">
                                    Family-Centred And Strengths-Based Practice That Is Culturally Responsive
                                </td>
                                <td className="p-4 border border-gray-200 text-gray-700 font-poppins text-sm md:text-base">
                                    Inclusive Participatory Practice Which Engages Your Child In Their Natural Environments
                                </td>
                                <td className="p-4 border border-gray-200 text-gray-700 font-poppins text-sm md:text-base">
                                    Collaborative Teamwork And Capacity-Building Practice
                                </td>
                                <td className="p-4 border border-gray-200 text-gray-700 font-poppins text-sm md:text-base">
                                    Evidence-Based And Outcomes-Based Approach Which Adheres To Best Practice Standards And Ensures Accountability
                                </td>
                            </tr>
                            <tr>
                                <td className="p-4 border border-gray-200 text-gray-700 font-poppins text-sm md:text-base bg-gray-50">
                                    Providing Emotional Support
                                </td>
                                <td className="p-4 border border-gray-200 text-gray-700 font-poppins text-sm md:text-base bg-gray-50">
                                    Providing Integrated Therapy Intervention
                                </td>
                                <td className="p-4 border border-gray-200 text-gray-700 font-poppins text-sm md:text-base bg-gray-50">
                                    Coordinating And Linking With Relevant Services
                                </td>
                                <td className="p-4 border border-gray-200 text-gray-700 font-poppins text-sm md:text-base bg-gray-50">
                                    Identifying And Addressing Child And Family Goals And Priorities
                                </td>
                            </tr>
                            <tr>
                                <td className="p-4 border border-gray-200 text-gray-700 font-poppins text-sm md:text-base">
                                    Providing Individualised Information And Advice To The Family
                                </td>
                                <td className="p-4 border border-gray-200 text-gray-700 font-poppins text-sm md:text-base">
                                </td>
                                <td className="p-4 border border-gray-200 text-gray-700 font-poppins text-sm md:text-base">
                                    Using A Collaborative Framework That Builds The Team Around Your Child.
                                </td>
                                <td className="p-4 border border-gray-200 text-gray-700 font-poppins text-sm md:text-base">
                                    Practitioners Integrate The Latest Research With Family Advice To Provide Evidence-Based Practice.
                                </td>
                            </tr>
                            <tr>
                                <td className="p-4 border border-gray-200 text-gray-700 font-poppins text-sm md:text-base bg-gray-50">
                                    Providing Culturally Responsive Care
                                </td>
                                <td className="p-4 border border-gray-200 text-gray-700 font-poppins text-sm md:text-base bg-gray-50">
                                </td>
                                <td className="p-4 border border-gray-200 text-gray-700 font-poppins text-sm md:text-base bg-gray-50">
                                </td>
                                <td className="p-4 border border-gray-200 text-gray-700 font-poppins text-sm md:text-base bg-gray-50">
                                    Adhering To Standards Based On Early Childhood Intervention (ECI) Best Practices Ensures Practitioners Are Accountable To High Quality Service.
                                </td>
                            </tr>
                            <tr>
                                <td className="p-4 border border-gray-200 text-gray-700 font-poppins text-sm md:text-base">
                                    Supporting The Family To Advocate For The Child
                                </td>
                                <td className="p-4 border border-gray-200 text-gray-700 font-poppins text-sm md:text-base">
                                </td>
                                <td className="p-4 border border-gray-200 text-gray-700 font-poppins text-sm md:text-base">
                                </td>
                                <td className="p-4 border border-gray-200 text-gray-700 font-poppins text-sm md:text-base">
                                    Practice-Based Outcomes Approach Which Focuses On Achieving The Outcomes That Parents Want For Their Child And Family.
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    );
}