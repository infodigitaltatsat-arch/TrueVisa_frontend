
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { missionVisionData } from "../../Data/about";

const MissionVision = () => {
  const { mission, vision, image } = missionVisionData;

  const renderContent = (item) => (
    <div>
      <span className="mb-2 block h-[2px] w-16 bg-[#0754A5]" />

      <h2 className="text-2xl font-extrabold text-[#102C55] sm:text-3xl">
        {item.title}
      </h2>

      <p className="mt-3 text-sm leading-[1.7] text-[#34445B]">
        {item.description}
      </p>

      <Link
        to="/contact"
        className="mt-5 inline-flex items-center gap-3 rounded-full bg-[#0754A5] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#063B79]"
      >
        {item.button}
        <ArrowRight size={17} />
      </Link>
    </div>
  );

  return (
    <section className="bg-white px-5 py-12 sm:px-8 lg:py-16">
      <div className="mx-auto grid max-w-[1440px] items-center gap-8 lg:grid-cols-[0.9fr_1.35fr_0.9fr] lg:gap-7">

        {/* Mission */}
        <div>{renderContent(mission)}</div>

        {/* Central image */}
        <div className="relative -skew-x-6">
          <img
            src={image}
            alt="Airplane and travel luggage at airport"
            className="h-[250px] lg:h-[250px] w-full rounded-[28px] object-cover shadow-md sm:h-[340px] "
          />
        </div>

        {/* Vision */}
        <div>{renderContent(vision)}</div>

      </div>
    </section>
  );
};

export default MissionVision;
