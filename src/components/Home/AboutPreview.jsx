
import { CheckCircle2, MapPin, Plane } from "lucide-react";
import { aboutData } from "../../Data/home";

const AboutSection = () => {
  return (
    <section className="overflow-hidden bg-white px-5 py-12 sm:px-8 lg:py-16">
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 lg:grid-cols-2">

        {/* Image */}
        <div className="relative">
          <img
            src={aboutData.image}
            alt="Passport and travel luggage at airport"
            className="h-[280px] w-full rounded-3xl object-cover shadow-md sm:h-[380px]"
          />
        </div>

        {/* Content */}
        <div className="relative">
          <p className="mb-2 text-sm font-bold text-[#C3263B]">
            {aboutData.eyebrow}
          </p>

          <h2 className="max-w-[540px] text-3xl font-extrabold leading-tight text-[#102C55] sm:text-4xl">
            {aboutData.title}
          </h2>

          <p className="mt-4 max-w-[540px] text-sm leading-6 text-gray-600 sm:text-base">
            {aboutData.description}
          </p>

          <ul className="mt-5 space-y-3">
            {aboutData.benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-center gap-3 text-sm font-semibold text-[#172E4E]"
              >
                <CheckCircle2
                  size={21}
                  className="shrink-0 fill-[#0754A5] text-white"
                />
                {benefit}
              </li>
            ))}
          </ul>

          <div className="pointer-events-none absolute -right-10 bottom-0 hidden items-center gap-2 text-[#0754A5]/30 lg:flex">
            <MapPin size={30} />
            <Plane size={35} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
