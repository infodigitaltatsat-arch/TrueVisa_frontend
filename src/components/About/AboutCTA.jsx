
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { aboutCTAData } from "../../Data/about";

const AboutCTA = () => {
  return (
    <section className="px-4 pb-6 pt-2 sm:px-8">
      <div className="relative mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-5 overflow-hidden rounded-2xl bg-cover bg-center px-7 py-7 sm:px-10 lg:min-h-[105px] lg:flex-row lg:items-center"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(5,65,139,0.97), rgba(5,90,175,0.40)), url('/images/home/cta-plane.png')",
        }}
      >
        <div className="relative z-10">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            {aboutCTAData.title}
          </h2>

          <p className="mt-1 text-sm text-white/90">
            {aboutCTAData.description}
          </p>
        </div>

        <Link
          to="/contact"
          className="relative z-10 inline-flex shrink-0 items-center gap-2 rounded-full bg-[#D9253E] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#B71930]"
        >
          {aboutCTAData.button}
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#D9253E]">
            <ArrowRight size={15} />
          </span>
        </Link>
      </div>
    </section>
  );
};

export default AboutCTA;
