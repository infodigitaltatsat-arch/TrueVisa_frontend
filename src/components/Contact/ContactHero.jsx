const ContactHero = () => {
  return (
    <section
      className="relative flex min-h-[210px] items-center bg-cover bg-center md:min-h-[260px]"
      style={{
          backgroundImage: "url('/images/home/contact.jpg')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#071D45]/75 via-[#071D45]/30 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 py-12 md:px-12 lg:px-16">
        <h1 className="text-4xl font-bold text-white md:text-5xl">
          Contact
        </h1>

        <p className="mt-3 max-w-lg text-sm leading-6 text-white md:text-base">
          Reach out to us for any event inquiries or assistance.
          We're here to help you with all your questions!
        </p>

        <div className="mt-3 flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
          <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
          <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
          <span className="ml-1 h-1 w-14 rounded-full bg-blue-500" />
        </div>
      </div>
    </section>
  );
};

export default ContactHero;