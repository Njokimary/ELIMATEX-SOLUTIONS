// ------------------------------------------------------------------
// Site-wide settings. Update your real contact details here once —
// they are used in the navbar, footer, contact page and SEO.
// ------------------------------------------------------------------

export const site = {
  name: "Elimatex Solutions",
  shortName: "elimatex",
  url: "https://elimatexsolutions.com", // ← change to your live domain
  tagline:
  "Software, websites, POS systems, IoT and automation for businesses.",

description:
  "Elimatex Solutions is a technology company providing website development, custom business software, POS and inventory systems, e-commerce, managed hosting, bulk SMS and email, IoT solutions, AI integration and insurance software.",
  email: "info@elimatexsolutions.com", // temporary — switch to hello@elimatex.co.ke once domain email is set up
  phone: "+254 741 243 693", // display format
  whatsapp: "254741243693", // digits only, country code first
  location: "Nairobi, Kenya",
  hours: "Mon – Fri, 8:00 – 17:00",
  social: {
    linkedin: "https://www.linkedin.com/", // ← your company pages
    tiktok: "https://www.tiktok.com/@elimatex_solutions",
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
    x: "https://x.com/",
  },
  founder: {
    name: "Mary Njoki",
    role: "Founder & Lead Engineer",
    photo: "/illustrations/founder-placeholder.svg", // ← replace with /images/founder.jpg
  },
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Our Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const whatsappLink = (message = "Hi Elimatex, I'd like to talk about a project.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
