
import { Link } from "react-router";
import {
  Phone,
  Mail,
  MapPin,
  Camera,
  CirclePlay,
  ChevronRight,
} from "lucide-react";
import logo from "../../assets/logo.png";

import {
  footerServices,
  footerContact,
  socialLinks,
} from "../../data/footer";

import { navigation } from "../../data/navigation";

const socialIcons = {
  Facebook: () => (
    <span className="font-sans text-[19px] font-bold leading-none">f</span>
  ),
  LinkedIn: () => (
    <span className="font-sans text-[13px] font-bold leading-none">in</span>
  ),
  YouTube: CirclePlay,
  Instagram: Camera,
};

const Footer = () => {
  return (
    <footer className="bg-[#062449] text-white">

      {/* Main Footer */}
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-[1.15fr_0.8fr_1.15fr_1.1fr] lg:gap-8 lg:px-10">

        {/* Brand */}
        <div className="lg:border-r lg:border-white/25 lg:pr-8">
          <Link to="/" className="inline-flex items-center">
            <img src={logo} alt="True Visa" className="h-14 w-24 object-contain" />
          </Link>

          <p className="mt-4 max-w-[270px] text-sm leading-6 text-white/90">
            True Visa – Your Trusted Partner for Global Visa Solutions.
          </p>

          <div className="mt-6 flex items-center gap-3">
            {socialLinks.map((social) => {
              const Icon = socialIcons[social.name];

              return (
                <a
                  key={social.name}
                  href={social.url}
                  aria-label={social.name}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/60 transition hover:border-[#39A3F5] hover:bg-[#0754A5]"
                >
                  <Icon size={17} />
                </a>
              );
            })}
          </div>
        </div>

        {/* Quick Links */}
        <div className="lg:border-r lg:border-white/25 lg:pr-8">
          <h3 className="mb-5 text-lg font-bold">
            Quick Links
          </h3>

          <ul className="space-y-2">
            {navigation.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className="text-sm text-white/90 transition hover:text-[#51B3FF]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div className="lg:border-r lg:border-white/25 lg:pr-8">
          <h3 className="mb-5 text-lg font-bold">
            Our Services
          </h3>

          <ul className="space-y-2">
            {footerServices.map((service) => (
              <li key={service}>
                <div className="flex items-center justify-between gap-2 text-sm text-white/90">
                  <span>{service}</span>
                  <ChevronRight
                    size={15}
                    className="shrink-0"
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-5 text-lg font-bold">
            Contact Us
          </h3>

          <div className="space-y-4 text-sm text-white/90">

            <div className="flex items-start gap-3">
              <MapPin size={19} className="mt-0.5 shrink-0" />
              <span>{footerContact.address}</span>
            </div>

            <div className="flex items-start gap-3">
              <Phone size={18} className="mt-0.5 shrink-0" />
              <a
                href={`tel:${footerContact.phone.replace(/\s/g, "")}`}
                className="hover:text-[#51B3FF]"
              >
                {footerContact.phone}
                <br />
                {footerContact.secondaryPhone}
              </a>
            </div>

            <div className="flex items-start gap-3">
              <Mail size={18} className="mt-0.5 shrink-0" />
              <a
                href={`mailto:${footerContact.email}`}
                className="break-all hover:text-[#51B3FF]"
              >
                {footerContact.email}
              </a>
            </div>

          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/40">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-3 px-6 py-5 text-sm text-white/90 sm:flex-row sm:items-center lg:px-10">
          <p>
            © 2026 True Visa. All Rights Reserved.
          </p>

          <p>
            Created by Digital TATSAT
          </p>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
