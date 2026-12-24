import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQAccordion = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className={`rounded-xl border transition-all duration-300 ${
        isOpen
          ? "border-blue-300 shadow-md"
          : "border-slate-200 shadow-sm hover:border-blue-200"
      }`}
    >
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
      >
        <span className="text-sm font-semibold leading-relaxed text-[#102C59] md:text-base">
          {question}
        </span>

        <span
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0860C8] text-white transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          <ChevronDown size={17} />
        </span>
      </button>

      <div
        className={`grid transition-all duration-300 ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-5 text-sm leading-7 text-slate-600">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
};

export default FAQAccordion;