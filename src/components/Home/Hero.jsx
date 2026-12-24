
import { Link } from "react-router";
import {
  ArrowRight,
  ShieldCheck,
  Zap,
  Users,
} from "lucide-react";
import { heroData, trustFeatures } from "../../Data/home";

const featureIcons = {
  shield: ShieldCheck,
  zap: Zap,
  users: Users,
};

const Hero = () => {
  return (
    <section
      className="relative overflow-hidden bg-[#f2f8ff] bg-cover bg-center"
      style={{ backgroundImage: "url('/images/home/HeroBG.png')" }}
    >
      {/* <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F2F8FF] via-[#F2F8FF]/95 to-[#F2F8FF]/20 lg:bg-gradient-to-r lg:from-[#F2F8FF] lg:via-[#F2F8FF]/30 lg:to-[#F2F8FF]/0" /> */}
      <div className="relative mx-auto flex max-w-[1440px] items-center lg:min-h-[420px]">

        {/* Content */}
        <div className="relative z-10 px-6 py-14 sm:px-10 lg:w-[58%] lg:py-16 lg:pl-12">
          <div className="mb-4 flex items-center gap-3">
            <p className="text-xs font-bold tracking-wide text-[#102C55] sm:text-sm">
              {heroData.eyebrow}
            </p>
            <span className="h-[2px] w-12 bg-[#D9253E]" />
          </div>

          <h1 className="max-w-[550px] text-4xl font-extrabold leading-[1.12] text-[#092D5B] sm:text-5xl lg:text-[56px]">
            Your Trusted Visa Partner{" "}
            <span className="text-[#0754A5]">in Karnal</span>
          </h1>

          <p className="mt-5 max-w-[480px] text-base leading-7 text-[#27374D]">
            {heroData.description}
          </p>

          <div className="mt-7 flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#0754A5] px-6 py-3 font-semibold text-white shadow-md transition hover:bg-[#063C7A]"
            >
              {heroData.primaryButton}
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full border border-[#123B70] px-6 py-3 font-semibold text-[#123B70] transition hover:bg-[#123B70] hover:text-white"
            >
              {heroData.secondaryButton}
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-4">
            {trustFeatures.map((feature) => {
              const Icon = featureIcons[feature.icon];

              return (
                <div
                  key={feature.label}
                  className="flex items-center gap-2 text-xs font-medium text-[#19385F]"
                >
                  <Icon size={21} className="text-[#0754A5]" />
                  {feature.label}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
