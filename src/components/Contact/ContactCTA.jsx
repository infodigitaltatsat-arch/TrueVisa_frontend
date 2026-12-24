import { ArrowRight } from "lucide-react";

const ContactCTA = () => {
  return (
    <section
      className="relative overflow-hidden bg-cover bg-center mt-5 mb-5"
      style={{
        backgroundImage: "url('/images/home/faq.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-[#061B58]/95 via-[#082C83]/90 to-[#0756B9]/80" />

      <div className="relative mx-auto flex max-w-[1440px] flex-col justify-between gap-6 px-6 py-8 md:flex-row md:items-center md:px-12 md:py-10 lg:px-16">
        <div>
          <h2 className="text-2xl font-bold leading-tight text-white md:text-4xl">
            Expert Support for Every Step Abroad.
          </h2>

          <div className="mt-3 h-1 w-24 rounded-full bg-blue-500" />
        </div>

        <a
          href="mailto:info@truevisakarnal.com"
          className="inline-flex shrink-0 items-center gap-3 self-start rounded-full bg-white px-6 py-3 font-semibold text-[#102C59] transition hover:bg-blue-50 md:self-auto"
        >
          Send Email
          <ArrowRight size={19} />
        </a>
      </div>
    </section>
  );
};

export default ContactCTA;