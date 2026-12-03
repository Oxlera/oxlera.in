import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import logo from "./../assets/logo.png";

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [mobileWhatWeDoOpen, setMobileWhatWeDoOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const navigate = useNavigate();
  const location = useLocation();

  const whatWeDoItems = [
    {
      name: "ESG Consulting & Advisory",
      type: "section",
      target: "enquiry",
    },
    {
      name: "Carbon Intelligence Tool",
      type: "route",
      target: "/carbon-emission-calculator",
    },
    {
      name: "Decarbonisation technology",
      type: "section",
      target: "enquiry",
    },
  ];

  const goToSection = (id) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({
          behavior: "smooth",
        });
      }, 150);
    } else {
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  const handleServiceClick = (item) => {
    setIsOpen(false);
    if (item.type === "route") {
      navigate(item.target);
    } else {
      goToSection(item.target);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;

      setScrolled(y > 40);

      if (y > lastScrollY && y > 120) {
        setVisible(false);
      } else {
        setVisible(true);
      }

      setLastScrollY(y);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [lastScrollY]);

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-500 ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <header
        className={`transition-all duration-500 ${
          scrolled
            ? "bg-white/70 backdrop-blur-xl py-3 shadow-[0_10px_40px_rgba(0,0,0,0.06)]"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-[1400px] mx-auto flex items-center justify-between px-5 sm:px-8 md:px-10">

          {/* LOGO */}
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src={logo}
              alt="Logo"
              className="h-9 sm:h-10 transition-transform duration-500 group-hover:rotate-6"
            />
            <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-950">
              OXLERA
            </span>
          </Link>

          {/* DESKTOP NAV */}
          <nav className="hidden md:flex items-center gap-2">

            {/* Home */}
            <button
              onClick={() => {
                if (location.pathname !== "/") {
                  navigate("/");
                } else {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className="px-5 py-2 text-[16px] font-semibold text-slate-600 hover:text-emerald-900 hover:bg-emerald-50/60 rounded-xl transition-all"
            >
              Home
            </button>

            {/* About */}
            <button
              onClick={() => goToSection("about")}
              className="px-5 py-2 text-[16px] font-semibold text-slate-600 hover:text-emerald-900 hover:bg-emerald-50/60 rounded-xl transition-all"
            >
              About
            </button>

            {/* What We Do */}
            <div className="relative group">
              <button
                className="px-5 py-2 text-[16px] font-semibold text-slate-600 hover:text-emerald-900 hover:bg-emerald-50/60 rounded-xl transition-all flex items-center gap-1"
              >
                What We Do
                <span className="text-xs group-hover:translate-y-[2px] transition-transform">
                  ▾
                </span>
              </button>

              <div className="absolute top-full left-0 pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <div className="w-64 bg-white/90 backdrop-blur-xl rounded-2xl border border-emerald-100/60 shadow-xl p-2">
                  {whatWeDoItems.map((item) => (
                    <button
                      key={item.name}
                      onClick={() => handleServiceClick(item)}
                      className="w-full text-left px-4 py-3 text-sm font-medium text-slate-600 rounded-xl hover:bg-emerald-50 hover:text-emerald-900 transition-all"
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Blogs */}
            <Link
              to="/publications/blogs"
              className="px-5 py-2 text-[16px] font-semibold text-slate-600 hover:text-emerald-900 hover:bg-emerald-50/60 rounded-xl transition-all"
            >
              Blogs
            </Link>

          </nav>

          {/* CTA / CONTACT US */}
          <div className="flex items-center gap-4">

            {/* Desktop CTA (Maintains same design, opens Contact page) */}
            <Link
              to="/contact"
              className="hidden sm:flex px-6 py-3 text-sm font-bold text-white bg-emerald-900 rounded-full hover:bg-black transition-all shadow-lg"
            >
              Contact Us
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Menu"
              className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1 rounded-full bg-white/60 backdrop-blur-xl border border-emerald-100"
            >
              <span
                className={`w-5 h-[2px] bg-slate-900 transition-all ${
                  isOpen ? "rotate-45 translate-y-1.5" : ""
                }`}
              />
              <span
                className={`w-5 h-[2px] bg-slate-900 transition-all ${
                  isOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`w-5 h-[2px] bg-slate-900 transition-all ${
                  isOpen ? "-rotate-45 -translate-y-1.5" : ""
                }`}
              />
            </button>

          </div>
        </div>
      </header>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-xl border-b border-emerald-100 shadow-xl">
          <div className="flex flex-col px-6 py-4 gap-2">

            {/* Home */}
            <button
              onClick={() => {
                setIsOpen(false);
                if (location.pathname !== "/") {
                  navigate("/");
                } else {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className="py-3 text-left font-medium text-slate-700 hover:text-emerald-800"
            >
              Home
            </button>

            {/* About */}
            <button
              onClick={() => {
                setIsOpen(false);
                goToSection("about");
              }}
              className="py-3 text-left font-medium text-slate-700 hover:text-emerald-800"
            >
              About
            </button>

            {/* What We Do */}
            <div className="flex flex-col">
              <button
                onClick={() => setMobileWhatWeDoOpen(!mobileWhatWeDoOpen)}
                className="py-3 flex items-center justify-between font-semibold text-slate-800"
              >
                <span>What We Do</span>
                <span
                  className={`transition-transform duration-300 ${
                    mobileWhatWeDoOpen ? "rotate-180" : ""
                  }`}
                >
                  ▾
                </span>
              </button>

              {mobileWhatWeDoOpen && (
                <div className="flex flex-col pb-2 pl-4">
                  {whatWeDoItems.map((item) => (
                    <button
                      key={item.name}
                      onClick={() => handleServiceClick(item)}
                      className="py-2.5 text-sm text-left text-slate-600 hover:text-emerald-800"
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Blogs */}
            <Link
              to="/publications/blogs"
              onClick={() => setIsOpen(false)}
              className="py-3 text-left font-medium text-slate-700 hover:text-emerald-800"
            >
              Blogs
            </Link>

            {/* Mobile CTA */}
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="mt-2 px-5 py-3 text-center text-white bg-emerald-900 rounded-xl font-semibold hover:bg-black transition-all"
            >
              Contact Us
            </Link>

          </div>
        </div>
      )}
    </div>
  );
}

export default Header;
