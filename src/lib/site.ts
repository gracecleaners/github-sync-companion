// Company facts from the WinALL Life content pack. Items marked "pending" await company confirmation.
export const SITE_NAME = "WinALL Life – SMC Limited";
export const TAGLINE = "Transforming Lives. Developing Leaders. Building Stronger Teams.";

// Change this once the company confirms its official WhatsApp number (digits only, with country code).
export const WHATSAPP_NUMBER = "256788443359";
export const whatsappLink = (text = "Hello WinALL Life, I'd like to learn more about your services.") =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export const contacts = [
  { name: "Winston Mukasa", role: "Founder & Director", phone: "+256 788 443 359", email: "winstonmm@winalllife.com" },
  { name: "Patricia Ajulong", role: "Partner & Co-Director", phone: "+256 778 911 597", email: "patricia@winalllife.com" },
] as const;

// Gmail SMTP sender chosen by the project owner. Its app password stays in project secrets.
export const SMTP_SENDER_EMAIL = "okumuoscar1712@gmail.com";
// The owner asked for alerts to reach only their own Gmail inbox.
export const INQUIRY_NOTIFICATION_RECIPIENTS = [SMTP_SENDER_EMAIL];

export const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/programs", label: "Programs" },
  { to: "/team", label: "Our Team" },
  { to: "/insights", label: "Insights" },
  { to: "/success-stories", label: "Success Stories" },
  { to: "/speaking-events", label: "Speaking & Events" },
  { to: "/contact", label: "Contact" },
] as const;

export const serviceOptions = [
  "Personal Growth & Coaching",
  "Leadership Development",
  "Team Building & Culture",
  "HR & People Development",
  "Corporate Training",
  "Organizational Development",
  "Speaking & Facilitation",
  "Youth & Next-Generation Leadership",
  "Other / Not sure yet",
];
