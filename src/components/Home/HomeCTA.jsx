
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { homeCTAData } from "../../Data/home";

const HomeCTA = () => {
  return (
    <section className="px-5 pb-5 sm:px-8">
      <div
        className="relative mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 overflow-hidden rounded-2xl bg-cover bg-center px-7 py-8 sm:px-10 lg:min-h-[135px] lg:flex-row lg:items-center"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(5,62,130,0.98), rgba(5,80,160,0.50)), url(${homeCTAData.image})`,
        }}
      >
        <div className="relative z-10">
          <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
            {homeCTAData.title}
          </h2>

          <p className="mt-2 text-sm text-white/90 sm:text-base">
            {homeCTAData.description}
          </p>
        </div>

        <Link
          to="/contact"
          className="relative z-10 inline-flex shrink-0 items-center gap-2 rounded-full bg-[#D9253E] px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-[#B91930]"
        >
          {homeCTAData.button}
          <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
};

export default HomeCTA;
