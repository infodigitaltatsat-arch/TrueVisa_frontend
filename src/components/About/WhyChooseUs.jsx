
import { whyChooseUsData } from "../../Data/about";

const WhyChooseUs = () => {
  return (
    <section className="bg-[#F3F7FD] px-5 py-12 sm:px-8 lg:py-14">
      <div className="mx-auto max-w-[1440px]">

        <div className="mb-8 flex items-center justify-center gap-5 text-center">
          <span className="hidden h-[2px] max-w-[190px] flex-1 bg-[#0754A5] sm:block" />

          <div>
            <h2 className="text-2xl font-extrabold text-[#0754A5] sm:text-3xl">
              {whyChooseUsData.title}
            </h2>
            <p className="text-sm font-medium text-[#183C6B]">
              {whyChooseUsData.subtitle}
            </p>
          </div>

          <span className="hidden h-[2px] max-w-[190px] flex-1 bg-[#0754A5] sm:block" />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUsData.features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="flex min-h-[165px] flex-col items-center justify-center rounded-2xl bg-white px-5 py-6 text-center shadow-[0_5px_20px_rgba(15,60,110,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#0874E8] text-white">
                  <Icon size={27} strokeWidth={2.2} />
                </div>

                <h3 className="text-base font-bold text-[#0754A5]">
                  {feature.title}
                </h3>

                <p className="mt-2 max-w-[220px] text-sm leading-5 text-[#45566D]">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
