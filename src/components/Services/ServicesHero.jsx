
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { servicesHeroData } from "../../Data/services";

const ServicesHero = () => {
  return (
    <section className="relative isolate overflow-hidden bg-[#E7F3FF]">
      {/* Background image */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center object-center"
        style={{
          backgroundImage: `url(${servicesHeroData.image})`,
        }}
      />

      {/* Readability overlay */}
      {/* <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#EAF5FF] via-[#EAF5FF]/65 to-[#EAF5FF]/10" /> */}

      <div className="mx-auto flex min-h-[270px] max-w-[1440px] items-center px-6 py-10 sm:px-10 lg:min-h-[280px] lg:px-20">
        <div className="max-w-[590px]">
          <p className="mb-3 inline-block border-b-2 border-[#D9253E] pb-1 text-sm font-extrabold text-[#103C78]">
            {servicesHeroData.eyebrow}
          </p>

          <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-[#073574] sm:text-5xl lg:text-[52px]">
            {servicesHeroData.title}
            <span className="block text-[#D9253E]">
              {servicesHeroData.highlight}
            </span>
          </h1>

          <p className="mt-4 max-w-[530px] text-sm font-medium leading-6 text-[#123A70] sm:text-base">
            {servicesHeroData.description}
          </p>

          <Link
            to="/contact"
            className="mt-5 inline-flex items-center gap-3 rounded-full bg-[#D9253E] px-5 py-2.5 text-sm font-bold text-white transition-all duration-300 hover:bg-[#B71930] hover:shadow-lg"
          >
            {servicesHeroData.button}

            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#D9253E]">
              <ArrowRight size={17} />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesHero;
