import { contactAddress } from "../../Data/contact";

const ContactMap = () => {
  return (
    <section className="w-full">
      <iframe
        title="TrueVisa Office Location"
        src={`https://maps.google.com/maps?q=${encodeURIComponent(contactAddress)}&output=embed`}
        width="100%"
        height="280"
        style={{ border: 0 }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </section>
  );
};

export default ContactMap;