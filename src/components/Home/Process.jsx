
import { ArrowRight, ChevronRight } from "lucide-react";
import { processData } from "../../Data/home";

const ProcessSection = () => {
  return (
    <section className="bg-[#F7FAFE] px-5 py-14 sm:px-8">
      <div className="mx-auto max-w-[1440px]">

        <div className="mb-10 text-center">
          <div className="mb-2 flex items-center justify-center gap-4">
            <span className="h-[2px] w-9 bg-[#D9253E]" />
            <p className="font-bold text-[#C3263B]">Our Process</p>
            <span className="h-[2px] w-9 bg-[#D9253E]" />
          </div>

          <h2 className="text-2xl font-extrabold text-[#102C55] sm:text-3xl">
            A Simple 3-Step Process
          </h2>
        </div>

        <div className="grid items-center gap-5 md:grid-cols-3 md:gap-4">
          {processData.map((step, index) => {
            const Icon = step.icon;

            return (
              <div key={step.number} className="relative">
                <div className="flex min-h-[115px] items-center gap-4 rounded-full bg-white p-4 shadow-sm">
                  <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#EAF3FD]">
                    <Icon size={32} className="text-[#0754A5]" />

                    <span className="absolute -right-1 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#D9253E] text-xs font-bold text-white">
                      {index + 1}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-[#102C55]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-gray-600 sm:text-sm">
                      {step.description}
                    </p>
                  </div>
                </div>

                {index !== processData.length - 1 && (
                  <ChevronRight
                    size={23}
                    className="absolute -right-4 top-1/2 z-10 hidden -translate-y-1/2 text-[#102C55] md:block"
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
