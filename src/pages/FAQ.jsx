import { Mail, ArrowRight } from "lucide-react";
import FAQAccordion from "../components/faq/FAQAccordion";
import faqs from "../Data/faq";

const FAQ = () => {
  const leftFAQs = faqs.slice(0, 5);
  const rightFAQs = faqs.slice(5, 10);

  return (
    <main className="w-full overflow-hidden bg-white">

      {/* FAQ HERO */}
      <section
        className="relative flex min-h-[260px] items-center bg-cover bg-center md:min-h-[300px]"
        style={{
          backgroundImage: "url('/images/home/faq.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-[#061D48]/50" />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 py-12 md:px-12 lg:px-16">
          <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
            FAQ
          </h1>

          <div className="mt-3 h-1 w-32 rounded-full bg-[#0875E1]" />

          <p className="mt-4 max-w-xl text-sm leading-6 text-white/95 md:text-base md:leading-7">
            Find answers to the most common questions about our visa
            services. If you need further help, our team is available
            to guide you.
          </p>
        </div>
      </section>

      {/* FAQ QUESTIONS */}
      <section className="px-5 py-14 md:px-10 md:py-16 lg:px-16">
        <div className="mx-auto max-w-[1440px]">

          {/* SECTION HEADING */}
          <div className="mb-9 text-center">
            <h2 className="text-3xl font-bold text-[#102C59] md:text-4xl">
              Frequently{" "}
              <span className="text-[#E52535]">Asked</span> Questions
            </h2>

            <p className="mt-3 text-sm text-slate-600 md:text-base">
              Get quick answers to common queries about our visa services
              and process.
            </p>

            <div className="mx-auto mt-5 flex max-w-[550px] items-center gap-3">
              <div className="h-px flex-1 bg-blue-200" />
              <span className="text-[#0754AD]">
                <ArrowRight size={21} className="-rotate-45" />
              </span>
              <div className="h-px flex-1 bg-blue-200" />
            </div>
          </div>

          {/* TWO COLUMN FAQ GRID */}
          <div className="grid grid-cols-1 items-start gap-3 md:grid-cols-2 md:gap-5">

            <div className="flex flex-col gap-3">
              {leftFAQs.map((faq) => (
                <FAQAccordion
                  key={faq.id}
                  question={faq.question}
                  answer={faq.answer}
                />
              ))}
            </div>

            <div className="flex flex-col gap-3">
              {rightFAQs.map((faq) => (
                <FAQAccordion
                  key={faq.id}
                  question={faq.question}
                  answer={faq.answer}
                />
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* SUPPORT CTA */}
      <section
        className="relative overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/home/cta-plane.png')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#061B58] via-[#082C83]/95 to-[#0756B9]/50" />

        <div className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-7 px-6 py-10 md:flex-row md:items-center md:px-12 md:py-12 lg:px-16">

          <div>
            <h2 className="max-w-xl text-3xl font-bold leading-tight text-white md:text-4xl">
              Expert Support for Every Step Abroad.
            </h2>

            <div className="mt-3 h-1 w-32 rounded-full bg-[#0875E1]" />
          </div>

          <a
            href="mailto:info@truevisakarnal.com"
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#D9253E] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#B91930] hover:shadow-lg"
          >
            Send Email
            <ArrowRight size={19} />
          </a>

        </div>
      </section>

    </main>
  );
};

export default FAQ;