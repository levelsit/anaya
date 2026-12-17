import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Anaya Therapy",
  description:
    "Anaya Therapy is committed to protecting the privacy of an individual's personal information. Learn about how we collect, use, and disclose your personal information.",
  keywords: [
    "privacy policy",
    "data protection",
    "personal information",
    "privacy act",
    "Australian privacy principles",
    "Anaya Therapy privacy",
  ],
  openGraph: {
    title: "Privacy Policy | Anaya Therapy",
    description:
      "Anaya Therapy is committed to protecting the privacy of an individual's personal information.",
    url: "/privacy-policy",
    type: "website",
  },
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 md:px-8 py-8 md:py-12">
        <div className="bg-white rounded-xl border border-gray-200 p-6 md:p-8">
          <div className="mb-6">
            <h1 className="text-2xl md:text-3xl font-montserrat font-semibold text-brand-dark-purple mb-2">
              Privacy Policy
            </h1>
          </div>

          <div className="space-y-6 text-sm md:text-base text-gray-700 font-poppins">
            <section>
              <h2 className="text-lg md:text-xl font-montserrat font-semibold text-brand-dark-purple mb-3">
                Privacy Statement
              </h2>
              <p className="mb-4">
                Anaya Therapy is committed to protecting the privacy of an individual's personal information. The following sets out how we aim to protect the privacy of your personal information, your rights in relation to your personal information managed by us, and the way we collect, use and disclose your personal information.
              </p>
              <p className="mb-4">
                In handling your personal information, we will comply with the Privacy Act 1988(Cth) (Privacy Act) and with the thirteen Australian Privacy Principles in the Privacy Act.
              </p>
              <p className="mb-4">
                We have policies and procedures in place to ensure that:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 mb-4">
                <li>personal information is managed in an open and transparent way</li>
                <li>the privacy of personal information of participants and staff are protected</li>
                <li>we collect and handle personal information fairly</li>
                <li>personal information we collect is used and disclosed for legally permitted purposes only</li>
                <li>we regulate access to and correction of personal information</li>
                <li>we maintain the confidentiality of personal information through appropriate storage and security.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-montserrat font-semibold text-brand-dark-purple mb-3">
                The kinds of information we collect
              </h2>
              <p className="mb-4">
                Consumer personal information is collected to provide care and services. Personal information we collect could include your:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 mb-4">
                <li>name, address, telephone number and email address</li>
                <li>date of birth</li>
                <li>gender</li>
                <li>advocate or emergency contact's telephone number and email</li>
                <li>health information</li>
                <li>diversity status (ethnicity, lifestyle preferences).</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-montserrat font-semibold text-brand-dark-purple mb-3">
                How we collect personal information
              </h2>
              <p className="mb-4">
                Participant personal information may be collected from:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 mb-4">
                <li>you, the participant</li>
                <li>your family members or significant others</li>
                <li>your advocate</li>
                <li>your doctor or other service providers or facilities.</li>
              </ul>
              <p className="mb-4">
                We will collect personal information directly from you unless:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 mb-4">
                <li>we have your consent to collect the information from someone else</li>
                <li>we are required or authorised by law to collect the information from someone else</li>
                <li>it is unreasonable or impractical to do so.</li>
              </ul>
              <p className="mb-4">
                You can withdraw your consent at any time by contacting us; although you should be advised that this may impact on our capacity to provide services.
              </p>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-montserrat font-semibold text-brand-dark-purple mb-3">
                Purpose of collecting personal information
              </h2>
              <p className="mb-4">
                Personal information is collected for the purposes of providing care and services. The information may be used to:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 mb-4">
                <li>provide support services</li>
                <li>enable service providers and medical practitioners to provide care and services</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-montserrat font-semibold text-brand-dark-purple mb-3">
                Disclosure of personal information
              </h2>
              <p className="mb-4">
                We may disclose your personal and health information, for the purpose of your care and services, to:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 mb-4">
                <li>service providers who assist us in providing care and services, medical practitioners, external health agencies such as the ambulance service, hospitals, the National Disability Insurance Scheme, and other relevant government organisations</li>
                <li>a person you have nominated as being your advocate, e.g. parent, child or sibling, spouse, a relative, a member of your household, a guardian, an enduring power of attorney, or a person you have nominated to be contacted in case of emergency, provided they are at least 18 years of age.</li>
              </ul>
              <p className="mb-4">
                We may not use or disclose personal information for a purpose other than providing care and services, unless:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 mb-4">
                <li>you have consented</li>
                <li>the purpose is related to providing care and services, and you would reasonably expect disclosure of the information for that purpose</li>
                <li>we believe on reasonable grounds that the disclosure is necessary to prevent or lessen a serious and imminent threat to your life, health or safety or a serious threat to public health or public safety</li>
                <li>we have reason to suspect unlawful activity and disclosure is required or authorised by law.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-montserrat font-semibold text-brand-dark-purple mb-3">
                Security of personal information
              </h2>
              <p className="mb-4">
                We take all reasonable steps to ensure that the personal information we hold is protected against misuse, loss, unauthorised access, modification or disclosure. We hold personal information in both hard copy and electronic forms in secure databases on secure premises and on secure, cloud-based technology, accessible only by our authorised staff.
              </p>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-montserrat font-semibold text-brand-dark-purple mb-3">
                Accessing the personal information that we hold about you
              </h2>
              <p className="mb-4">
                Under the Privacy Act, you have a right to access your personal information that is collected and held by us. If at any time you would like to access or change the personal information that we hold about you, or you would like more information on our approach to privacy, please contact us.
              </p>
              <p className="mb-4">
                To obtain access to your personal information, you will have to provide us with proof of identity. We will take all reasonable steps to provide access to your personal information within seven (7) days from your request.
              </p>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-montserrat font-semibold text-brand-dark-purple mb-3">
                Employee information
              </h2>
              <p className="mb-4">
                Records of current and past employees which are related to the employment relationship are managed in accordance with workplace laws. Privacy laws may apply to employee personal information if the information is used for something that is not related to the employment relationship between our organisation and the employee.
              </p>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-montserrat font-semibold text-brand-dark-purple mb-3">
                Volunteer records
              </h2>
              <p className="mb-4">
                Personal information collected and held by us in relation to our volunteers will be managed in accordance with the Privacy Act.
              </p>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-montserrat font-semibold text-brand-dark-purple mb-3">
                Privacy data breaches
              </h2>
              <p className="mb-4">
                In the event that your personal information is lost, stolen or subject to unauthorised access or disclosure, we will implement our Management of Data Breach Policy and Procedure.
              </p>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-montserrat font-semibold text-brand-dark-purple mb-3">
                Privacy complaints
              </h2>
              <p className="mb-4">
                All complaints regarding privacy can be lodged via our complaint handling process.
              </p>
              <p className="mb-4">
                At all times, privacy complaints will:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 mb-4">
                <li>be treated seriously</li>
                <li>be dealt with as promptly as possible</li>
                <li>be dealt with in a confidential manner</li>
                <li>not affect your existing obligations or affect the commercial arrangements between you and us.</li>
              </ul>
              <p className="mb-4">
                You will be informed of the outcome of your complaint following completion of the investigation.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
