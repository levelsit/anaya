
export default function ReferNowPage() {
    return (
        <main className="min-h-screen bg-white px-4 md:px-10 py-12 md:py-20">
            <div className="mx-auto max-w-3xl rounded-2xl bg-brand-dark-purple px-6 py-12 md:px-12 md:py-16 text-center">
                <h1 className="text-3xl md:text-5xl font-montserrat font-semibold text-white leading-tight mb-4">
                    Make a <span className="text-brand-yellow">Referral</span>
                </h1>
                <p className="font-poppins text-white/80 text-base md:text-lg max-w-xl mx-auto mb-8">
                    Refer yourself, a family member or a client to Anaya Therapy. Fill in our referral form and our intake team will be in touch to discuss next steps.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/#refer`} className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-brand-yellow text-brand-dark-purple font-poppins font-semibold hover:opacity-90 transition-opacity">
                        Open referral form
                    </a>
                    <a href="tel:1300555000" className="inline-flex items-center justify-center h-12 px-8 rounded-full border border-white/40 text-white font-poppins font-medium hover:bg-white/10 transition-colors">
                        Call 1300 555 000
                    </a>
                </div>
                <p className="font-poppins text-white/60 text-sm mt-6">
                    Or email <a href="mailto:hello@anayatherapy.com.au" className="underline">hello@anayatherapy.com.au</a>
                </p>
            </div>
        </main>
    );
}
