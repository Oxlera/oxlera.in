import React, { useState } from "react";

const MailIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const PhoneIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const MapPinIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

const CheckCircleIcon = () => (
  <svg className="w-5 h-5 text-emerald-600 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

const LinkedInIcon = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0 0-3.28 1.64 1.64 0 0 0 0 3.28m1.39 9.74v-8.37H5.07v8.37h2.78z" />
  </svg>
);

const TwitterIcon = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const InstagramIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "ESG Consulting & Advisory",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const contactEmail = "Business@oxlera.com";
  const contactPhone = "+91 1800 572 xxxx";
  const operationsHub = "India Operations Hub";

  const socialLinks = [
    {
      name: "LinkedIn",
      icon: <LinkedInIcon />,
      url: "https://www.linkedin.com/company/oxlera",
      handle: "oxlera",
    },
    {
      name: "X (Twitter)",
      icon: <TwitterIcon />,
      url: "https://x.com/oxlera",
      handle: "@oxlera",
    },
    {
      name: "Instagram",
      icon: <InstagramIcon />,
      url: "https://instagram.com/oxlera",
      handle: "@oxlera.in",
    },
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Enquiry from ${formData.name || "Website Visitor"} - ${formData.service}`
    );

    const body = encodeURIComponent(
      `Hello Oxlera Team,

Full Name: ${formData.name}
Business Email: ${formData.email}
Company: ${formData.company}
Interested Service: ${formData.service}

Requirements:
${formData.message}`
    );

    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${contactEmail}&su=${subject}&body=${body}`,
      "_blank"
    );
    setSubmitted(true);
  };

  return (
    <div className="relative pt-[130px] pb-24 px-5 sm:px-8">

      {/* AMBIENT BACKGROUND GLOW */}
      <div className="absolute top-10 left-1/4 w-[500px] h-[500px] bg-emerald-300/15 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[500px] h-[500px] bg-emerald-500/10 blur-[160px] rounded-full pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">

        {/* HEADER */}
        <div className="max-w-2xl mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-10 bg-emerald-400" />
            <span className="text-emerald-800 font-bold tracking-[0.25em] uppercase text-xs">
              Get in Touch
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl font-bold text-slate-900 leading-[1.08] tracking-tight">
            Contact{" "}
            <span className="text-emerald-800 font-serif italic font-normal">
              Oxlera
            </span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-slate-600 leading-relaxed font-normal">
            Whether you have questions about our ESG advisory services, carbon intelligence tools, or decarbonisation technology, our team is here to help.
          </p>
        </div>

        {/* 2-COLUMN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">

          {/* LEFT: CONTACT DETAILS & SOCIAL MEDIA (5 cols) */}
          <div className="lg:col-span-5 space-y-8">

            {/* Direct Contact Card */}
            <div className="p-8 rounded-3xl bg-white/70 backdrop-blur-xl border border-emerald-100/60 shadow-lg space-y-6">
              <h2 className="text-xl font-bold text-slate-900">
                Contact Details
              </h2>

              <div className="space-y-5 text-sm">
                
                {/* Email */}
                <a
                  href={`mailto:${contactEmail}?subject=Inquiry&body=Hello%20Oxlera%20Team,`}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-emerald-50/50 hover:bg-emerald-100/60 transition-all text-slate-700 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-800 text-white flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                    <MailIcon />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                      Email Us
                    </div>
                    <div className="font-semibold text-slate-900 group-hover:text-emerald-900 transition-colors">
                      {contactEmail}
                    </div>
                  </div>
                </a>

                {/* Operations Hub */}
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-emerald-50/50 text-slate-700">
                  <div className="w-10 h-10 rounded-xl bg-emerald-800 text-white flex items-center justify-center flex-shrink-0">
                    <MapPinIcon />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                      Location
                    </div>
                    <div className="font-semibold text-slate-900">
                      {operationsHub}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      Carbon Intelligence & Sustainability Hub
                    </div>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-emerald-50/50 text-slate-700">
                  <div className="w-10 h-10 rounded-xl bg-emerald-800 text-white flex items-center justify-center flex-shrink-0">
                    <PhoneIcon />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                      Phone
                    </div>
                    <div className="font-semibold text-slate-900">
                      {contactPhone}
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Social Media Links Card */}
            <div className="p-8 rounded-3xl bg-white/70 backdrop-blur-xl border border-emerald-100/60 shadow-lg">
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                Connect With Us
              </h2>
              <p className="text-xs text-slate-500 mb-6">
                Follow our official channels for the latest sustainability insights, decarbonisation updates, and industry news.
              </p>

              <div className="space-y-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3.5 rounded-2xl bg-emerald-50/40 hover:bg-emerald-100/70 border border-emerald-100/40 text-slate-700 hover:text-emerald-950 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-white shadow-sm text-emerald-800 flex items-center justify-center group-hover:scale-105 transition-transform">
                        {social.icon}
                      </div>
                      <div>
                        <div className="text-sm font-semibold">{social.name}</div>
                        <div className="text-xs text-slate-400">{social.handle}</div>
                      </div>
                    </div>

                    <div className="text-slate-400 group-hover:translate-x-1 group-hover:text-emerald-800 transition-all">
                      <ArrowRightIcon />
                    </div>
                  </a>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT: ENQUIRY FORM (7 cols) */}
          <div className="lg:col-span-7 bg-white/80 backdrop-blur-xl border border-emerald-100/80 shadow-xl rounded-3xl p-7 sm:p-10">

            <div className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                Send Us an Enquiry
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Fill in your details below and our team will connect with you within 24 hours.
              </p>
            </div>

            {submitted && (
              <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center gap-3">
                <CheckCircleIcon />
                <span className="text-sm font-medium">
                  Your enquiry draft has been prepared! If your email client did not open, please reach us directly at {contactEmail}.
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="e.g. John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 outline-none text-sm transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                    Business Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="e.g. john@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 outline-none text-sm transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                    Company Name
                  </label>
                  <input
                    type="text"
                    name="company"
                    placeholder="e.g. Acme Corp"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 outline-none text-sm transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                    Topic of Interest
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 outline-none text-sm bg-white transition-all"
                  >
                    <option value="ESG Consulting & Advisory">ESG Consulting & Advisory</option>
                    <option value="Carbon Intelligence Tool">Carbon Intelligence Tool</option>
                    <option value="Decarbonisation technology">Decarbonisation technology</option>
                    <option value="General Sustainability Enquiry">General Sustainability Enquiry</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                  Tell us about your requirements
                </label>
                <textarea
                  rows="4"
                  name="message"
                  placeholder="Describe your organization's sustainability goals or inquiries..."
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 outline-none text-sm resize-none transition-all"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-emerald-900 text-white font-bold rounded-xl hover:bg-black transition-all shadow-lg active:scale-[0.99] text-center"
              >
                Submit Enquiry
              </button>

            </form>

            <p className="text-xs text-slate-400 text-center mt-5">
              We never share your information. Secure & confidential.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default ContactPage;
