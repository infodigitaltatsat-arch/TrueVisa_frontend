import { contactDetails } from "../../Data/contact";

const ContactInfo = () => {
  return (
    <div className="rounded-xl bg-gradient-to-br from-[#073D91] to-[#071F59] p-6 text-white shadow-lg md:p-8">
      {contactDetails.map((item, index) => {
        const Icon = item.icon;

        return (
          <div key={item.id}>
            <div className="flex items-start gap-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0865DC]">
                <Icon size={25} strokeWidth={2.5} />
              </div>

              <div>
                <h3 className="mb-1 text-base font-bold md:text-lg">
                  {item.title}
                </h3>

                {item.details.map((detail) => (
                  item.title === "Call For More Info." ? (
                    <a
                      key={detail}
                      href={`tel:+91${detail.replace(/\D/g, "").slice(-10)}`}
                      className="block text-sm leading-6 text-white/95 hover:text-white md:text-base"
                    >
                      {detail}
                    </a>
                  ) : item.title === "Mail Us" ? (
                    <a
                      key={detail}
                      href={`mailto:${detail}`}
                      className="block break-all text-sm leading-6 text-white/95 hover:text-white md:text-base"
                    >
                      {detail}
                    </a>
                  ) : (
                    <p
                      key={detail}
                      className="text-sm leading-6 text-white/95 md:text-base"
                    >
                      {detail}
                    </p>
                  )
                ))}
              </div>
            </div>

            {index !== contactDetails.length - 1 && (
              <div className="my-5 h-px bg-white/30" />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default ContactInfo;