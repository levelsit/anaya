import Link from "next/link";

export default function ILoveNDISCard() {
  return (
    <div className="bg-brand-yellow rounded-2xl p-6 md:p-8">
      <h3 className="font-montserrat font-bold text-xl md:text-2xl text-gray-800 mb-4">
        Registered NDIS Provider
      </h3>

      <p className="font-poppins text-base md:text-md text-gray-800 leading-relaxed">
        Anaya Therapy supports clients through eligible NDIS plans, Medicare referrals,
        and private funding options.
      </p>

      <p className="font-poppins text-base md:text-md text-gray-800 leading-relaxed mt-4">
        <Link 
          href="/refer-now"
          className="font-semibold hover:underline"
        >
          Refer now
        </Link>{" "}
        or{" "}
        <a
          href="tel:1300555000"
          className="font-semibold hover:underline"
        >
          contact our team
        </a>{" "}
        for more information.
      </p>
    </div>
  );
}
