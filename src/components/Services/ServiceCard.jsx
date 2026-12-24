
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { servicesData } from "../../Data/services";

const ServiceCardItem = ({ service }) => {
  const cardContent = (
    <>
      <img
        src={service.image}
        alt={service.title}
        loading="lazy"
        className="h-[130px] w-full shrink-0 rounded-xl object-cover sm:h-[130px] lg:w-[158px]"
      />

      <div className="flex min-w-0 flex-1 items-center gap-2">
        <div className="min-w-0 flex-1">
          <h3 className="text-base font-extrabold leading-snug text-[#073574]">
            {service.title}
          </h3>

          <p className="mt-2 text-[13px] leading-[1.5] text-[#293D59]">
            {service.description}
          </p>
        </div>

        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#D6E5FA] text-[#0754B5] transition-all duration-300 group-hover:border-[#0754B5] group-hover:bg-[#0754B5] group-hover:text-white">
          <ArrowRight size={19} strokeWidth={2.5} />
        </span>
      </div>
    </>
  );

  return (
    <article className="group flex flex-col gap-4 rounded-xl border border-[#E6EDF6] bg-white p-3 shadow-[0_3px_12px_rgba(10,55,110,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(10,55,110,0.12)] sm:flex-row sm:items-center sm:gap-4 sm:p-3">
      {service.path ? (
        <Link
          to={service.path}
          aria-label={`Learn more about ${service.title}`}
          className="flex flex-1 flex-col gap-4 sm:flex-row sm:items-center"
        >
          {cardContent}
        </Link>
      ) : (
        <div className="flex flex-1 flex-col gap-4 sm:flex-row sm:items-center">
          {cardContent}
        </div>
      )}
    </article>
  );
};

const ServiceCard = () => {
  return (
    <section className="bg-white px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-7">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {servicesData.map((service) => (
            <ServiceCardItem
              key={service.id}
              service={service}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceCard;
