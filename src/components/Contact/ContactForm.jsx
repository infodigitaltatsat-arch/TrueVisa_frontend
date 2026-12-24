import { useState } from "react";
import { Send } from "lucide-react";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = `${formData.firstName.trim()} ${formData.lastName.trim()}`.trim();
    const subject = encodeURIComponent(`Website enquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    setStatus("Opening your email app...");
    window.location.href = `mailto:info@truevisakarnal.com?subject=${subject}&body=${body}`;
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-slate-100 bg-white p-6 shadow-[0_5px_20px_rgba(15,45,90,0.12)] md:p-7"
    >
      {/* Name */}
      <div className="mb-5">
        <label
          htmlFor="firstName"
          className="mb-2 block text-sm font-bold text-[#102C59]"
        >
          Name <span className="text-red-500">*</span>
        </label>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <input
            id="firstName"
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            placeholder="First"
            required
            className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />

          <input
            id="lastName"
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            placeholder="Last"
            required
            className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>
      </div>

      {/* Email */}
      <div className="mb-5">
        <label
          htmlFor="email"
          className="mb-2 block text-sm font-bold text-[#102C59]"
        >
          Email <span className="text-red-500">*</span>
        </label>

        <input
          id="email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email address"
          required
          className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      {/* Message */}
      <div className="mb-5">
        <label
          htmlFor="message"
          className="mb-2 block text-sm font-bold text-[#102C59]"
        >
          Comment or Message
        </label>

        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Type your message here..."
          rows={4}
          required
          className="w-full resize-y rounded-md border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-md bg-[#0863D8] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#074BA9]"
      >
        <Send size={17} />
        Submit
      </button>
      {status && (
        <p className="mt-3 text-sm text-[#102C59]" role="status">
          {status}
        </p>
      )}
    </form>
  );
};

export default ContactForm;