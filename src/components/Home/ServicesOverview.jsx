
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { servicesData } from "../../Data/home";

const ServicesSection = () => {
  return (
    <section className="bg-white px-5 py-16 sm:px-8 lg:py-20">
      <div className="mx-auto max-w-[1440px]">

        <div className="mb-10 text-center">
          <div className="mb-2 flex items-center justify-center gap-4">
            <span className="h-[2px] w-10 bg-[#D9253E]" />
            <p className="font-bold text-[#C3263B]">Our Services</p>
            <span className="h-[2px] w-10 bg-[#D9253E]" />
          </div>

          <h2 className="text-3xl font-extrabold text-[#102C55] sm:text-4xl">
            What We Do
          </h2>

          <p className="mt-2 text-sm text-gray-600 sm:text-base">
            Comprehensive visa support for your global journey
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5">
          {servicesData.map((service) => {
            const Icon = service.icon;

            return (
              <Link
                to={service.path}
                key={service.id}
                className="group flex min-h-[170px] flex-col items-center justify-center rounded-2xl border border-[#E1EAF4] bg-[#FAFCFF] px-3 py-6 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#0754A5] hover:shadow-lg"
              >
                <Icon
                  size={37}
                  strokeWidth={2.1}
                  className="mb-3 text-[#0754A5] transition group-hover:scale-110"
                />

                <h3 className="text-sm font-bold leading-5 text-[#142B4B]">
                  {service.title}
                </h3>

                <ArrowRight
                  size={21}
                  className="mt-3 text-[#C3263B] transition group-hover:translate-x-1"
                />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
