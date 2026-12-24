
import { useState } from "react";
import { NavLink, Link } from "react-router";
import {
  Phone,
  ArrowRight,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import { navigation, contactNumber } from "../../Data/navigation";
import logo from "../../assets/logo.png";

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `relative whitespace-nowrap py-2 text-sm font-semibold transition-colors duration-200 ${
      isActive
        ? "text-[#0754A5] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-[#0754A5]"
        : "text-[#101D36] hover:text-[#0754A5]"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
      <div className="mx-auto flex min-h-[76px] max-w-[1440px] items-center justify-between gap-6 px-5 py-3 lg:px-10">

        {/* Logo */}
        <Link to="/" className="flex shrink-0 items-center">
          <img src={logo} alt="True Visa" className="h-14 w-24 object-contain" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 lg:flex ml-20">
          {navigation.map((item) => (
            <div key={item.path} className="relative">
              <div className="flex items-center gap-1">
                <NavLink to={item.path} className={navLinkClass}>
                  {item.label}
                </NavLink>

                {item.dropdown && (
                  <ChevronDown
                    size={15}
                    className="text-[#101D36]"
                  />
                )}
              </div>
            </div>
          ))}
        </nav>

        {/* Desktop Contact */}
        <div className="hidden items-center gap-6 lg:flex">
          <a
            href={`tel:${contactNumber.replace(/\s/g, "")}`}
            className="hidden items-center gap-2 whitespace-nowrap text-sm font-semibold text-[#102C55] transition hover:text-[#0865B7] lg:flex"
          >
            <Phone size={17} />
            {contactNumber}
          </a>

          <Link
            to="/contact"
            className="flex items-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-[#0754A5] to-[#0874C9] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:shadow-lg"
          >
            Get Free Consultation
            <ArrowRight size={17} />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-lg p-2 text-[#0754A5] hover:bg-blue-50 lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="border-t border-gray-100 bg-white px-5 py-5 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-4">
            {navigation.map((item) => (
              <div key={item.path}>
                <div className="flex items-center justify-between">
                  <NavLink
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className={navLinkClass}
                  >
                    {item.label}
                  </NavLink>

                  {item.dropdown && (
                    <button
                      type="button"
                      onClick={() => setServicesOpen(!servicesOpen)}
                      aria-label="Toggle services menu"
                      aria-expanded={servicesOpen}
                      className="rounded-md p-2 text-[#0754A5]"
                    >
                      <ChevronDown
                        size={18}
                        className={`transition-transform ${
                          servicesOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  )}
                </div>

                {item.dropdown && servicesOpen && (
                  <p className="mt-2 rounded-md bg-blue-50 px-3 py-2 text-xs text-gray-600">
                    Explore our visa and immigration services.
                  </p>
                )}
              </div>
            ))}
          </nav>

          <div className="mt-5 border-t border-gray-100 pt-5">
            <a
              href={`tel:${contactNumber.replace(/\s/g, "")}`}
              className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#102C55]"
            >
              <Phone size={18} />
              {contactNumber}
            </a>

            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 rounded-lg bg-[#0754A5] px-5 py-3 font-semibold text-white"
            >
              Get Free Consultation
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
