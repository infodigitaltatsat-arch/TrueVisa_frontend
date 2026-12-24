
import { MapPin, Quote, Star } from "lucide-react";
import { testimonialsData } from "../../Data/home";

const TestimonialsSection = () => {
  return (
    <section className="bg-white px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-[1440px]">

        <div className="mb-10 text-center">
          <div className="mb-2 flex items-center justify-center gap-4">
            <span className="h-[2px] w-9 bg-[#D9253E]" />
            <p className="font-bold text-[#C3263B]">Testimonials</p>
            <span className="h-[2px] w-9 bg-[#D9253E]" />
          </div>

          <h2 className="text-3xl font-extrabold text-[#102C55]">
            Real Stories. Real Success.
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {testimonialsData.map((item) => (
            <article
              key={item.name}
              className="rounded-2xl border border-[#E5EAF1] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <Quote
                size={27}
                className="mb-3 fill-[#102C55] text-[#102C55]"
              />

              <p className="min-h-[72px] text-sm leading-6 text-gray-700">
                "{item.review}"
              </p>

              <div className="mt-4 flex items-center gap-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-12 w-12 rounded-full border border-[#DCE7F4] object-cover"
                />

                <div>
                  <h3 className="text-sm font-bold text-[#102C55]">
                    {item.name}
                  </h3>

                  <p className="mt-1 flex items-center gap-1 text-xs text-gray-500">
                    <MapPin size={13} />
                    {item.location}
                  </p>

                  <div className="mt-1 flex gap-0.5">
                    {Array.from({ length: item.rating }).map((_, index) => (
                      <Star
                        key={index}
                        size={13}
                        className="fill-[#F5B800] text-[#F5B800]"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
