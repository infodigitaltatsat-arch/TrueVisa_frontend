
import { commitmentData } from "../../Data/about";

const CommitmentSection = () => {
  return (
    <section className="bg-white px-5 py-12 sm:px-8 lg:py-6">
      <div className="mx-auto grid max-w-[1440px] items-center gap-8 lg:grid-cols-2">

        {/* Image */}
        <div>
          <img
            src={commitmentData.image}
            alt="Airplane flying over international destinations"
            className="h-[220px] w-full rounded-2xl object-cover sm:h-[350px]"
          />
        </div>

        {/* Progress content */}
        <div>
          <span className="mb-2 block h-[2px] w-10 bg-[#0754A5]" />

          <h2 className="text-2xl font-extrabold text-[#102C55] sm:text-3xl">
            {commitmentData.title}
          </h2>

          <p className="mt-2 text-sm leading-6 text-[#43546B]">
            {commitmentData.description}
          </p>

          <div className="mt-5 space-y-4">
            {commitmentData.progress.map((item, index) => (
              <div key={item.label}>
                <div className="mb-1.5 flex items-center justify-between gap-3">
                  <span className="text-sm font-bold text-[#102C55]">
                    {item.label}
                  </span>

                  <span className="text-sm font-bold text-[#102C55]">
                    {item.value}%
                  </span>
                </div>

                <div
                  className="h-[7px] overflow-hidden rounded-full bg-[#E7EEF8]"
                  role="progressbar"
                  aria-label={item.label}
                  aria-valuenow={item.value}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className={`h-full rounded-full ${
                      index === 3 ? "bg-[#D9253E]" : "bg-[#0867CE]"
                    }`}
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommitmentSection;
