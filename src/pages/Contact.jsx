import ContactHero from "../components/Contact/ContactHero";
import ContactInfo from "../components/Contact/ContactInfo";
import ContactForm from "../components/Contact/ContactForm";
import ContactMap from "../components/Contact/ContactMap";
import ContactCTA from "../components/Contact/ContactCTA";

const Contact = () => {
  return (
    <main className="w-full overflow-hidden bg-white">

      {/* CONTACT HERO */}
      <ContactHero />

      {/* GET IN TOUCH */}
      <section
        className="bg-cover bg-center px-5 py-10 md:px-10 md:py-14 lg:px-16"
        
      >
        <div className="mx-auto max-w-[1440px]">

          {/* Heading */}
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-[#102C59] md:text-4xl">
              Get in <span className="text-[#E52535]">Touch</span>
            </h2>

            <p className="mt-2 text-sm text-[#102C59] md:text-base">
              We'd love to hear from you. Send us your queries and we'll
              get back to you shortly.
            </p>

            <div className="mx-auto mt-4 flex max-w-[150px] items-center gap-3">
              <div className="h-px flex-1 bg-blue-300" />
              <span className="text-[#0754AD]">
                <SendIcon />
              </span>
              <div className="h-px flex-1 bg-blue-300" />
            </div>
          </div>

          {/* Contact Layout */}
          <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-[0.75fr_1.5fr] md:gap-6">
            <ContactInfo />
            <ContactForm />
          </div>
        </div>
      </section>

      {/* MAP */}
      <ContactMap />

      {/* SUPPORT CTA */}
      <ContactCTA />

    </main>
  );
};

const SendIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="23"
    height="23"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M2.5 21.5 23 12 2.5 2.5 2 10l14 2-14 2z" />
  </svg>
);

export default Contact;