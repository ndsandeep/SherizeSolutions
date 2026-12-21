import { useState, useEffect } from "react";
import { Mail, MapPin, Phone, Instagram, Facebook, Linkedin, ArrowRight } from "lucide-react";
import { FaWhatsapp, FaGooglePlay } from "react-icons/fa";
import { Reveal } from "@/components/shared/Reveal";
import { FooterAura } from "@/components/shared/FooterAura";
import logo from "@/assets/images/iconshe.png";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { dataService } from "@/admin_services/dataService";

export function Footer() {
  const [contact, setContact] = useState({
    email: "", phone: "", address: "", instagram: "", whatsapp: "", facebook: "", linkedin: ""
  });

  useEffect(() => {
    const loadData = () => {
      const contactData = dataService.getContact() || {};
      const socialData = dataService.getSocial() || {};
      setContact({ ...contactData, ...socialData });
    };
    loadData();

    window.addEventListener("sherize_data_updated", loadData);
    return () => window.removeEventListener("sherize_data_updated", loadData);
  }, []);

  const rawEmail = (contact.email || "").trim();
  const displayEmail =
    !rawEmail || rawEmail.toLowerCase().endsWith("@sherize.com")
      ? "info@sherize.in"
      : rawEmail;
  const normalizedPhone = (contact.phone || "").replace(/\s+/g, "");
  const displayPhone =
    !normalizedPhone || normalizedPhone === "+7672073746" || normalizedPhone === "7672073746"
      ? "+91 76720 73746"
      : contact.phone;
  const telPhone = displayPhone.replace(/\s+/g, "");

  return (
    <footer
      id="contact"
      className="relative py-12 sm:py-16 overflow-hidden bg-[#0D1B28] text-white border-t border-white/10 z-20"
    >
      <FooterAura />
      <div className="footer-sweep" aria-hidden="true" />

      {/* Massive Background Typography */}
      <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none select-none overflow-hidden opacity-[0.03] -translate-y-24" aria-hidden="true">
        <span className="text-[25vw] font-display font-bold text-white whitespace-nowrap leading-none tracking-tighter">
          SHERIZE
        </span>
      </div>

      <div className="w-full max-w-[1280px] mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 mb-12">
          {/* Brand Info & Subscribe (Left Side, 5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full">
            <Reveal>
              <div className="flex items-center gap-4 mb-8">
                <div className="h-14 w-14 rounded-[1rem] bg-white border border-white/10 p-2 flex items-center justify-center shadow-lg">
                  <img src={logo} alt="Sherize" loading="lazy" decoding="async" className="w-full h-full object-contain" />
                </div>
                <div>
                  <div className="text-2xl font-display font-semibold text-white tracking-tight">
                    Sherize <span className="text-white/50">Solutions</span>
                  </div>
                  <div className="text-xs text-primary tracking-widest uppercase font-medium mt-1">
                    Private Limited
                  </div>
                </div>
              </div>

              <p className="text-lg text-white/60 max-w-sm font-light leading-relaxed mb-10">
                A premium digital agency powered by a remote workforce of exceptional women.
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const email = e.currentTarget.email.value;
                  const mailtoUrl = `mailto:info@sherize.in?subject=New Subscriber&body=New subscriber alert! Please add this email to the newsletter: ${email}`;

                  toast.success("Subscribed successfully!");

                  setTimeout(() => {
                    window.open(mailtoUrl, "_blank");
                  }, 500);

                  e.currentTarget.reset();
                }}
                className="flex items-center gap-3 max-w-sm mt-2"
              >
                <input
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 bg-transparent border-b border-white/20 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-primary transition-colors"
                  required
                />
                <button
                  type="submit"
                  className="flex-shrink-0 h-12 w-12 rounded-full bg-primary/20 text-primary hover:bg-primary hover:text-white flex items-center justify-center transition-all duration-300 group shadow-lg hover:shadow-primary/50"
                  aria-label="Subscribe"
                >
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </form>
            </Reveal>
          </div>

          {/* Links Grid (Right Side, 7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-12 lg:-ml-8">
            <Reveal delay={100}>
              <div className="flex flex-col">
                <h4 className="text-white font-semibold tracking-wide uppercase text-sm mb-6">
                  Quick Links
                </h4>
                <ul className="space-y-4">
                  {[
                    { label: "Home", to: "/" },
                    { label: "About", to: "/about" },
                    { label: "Careers Opportunities", to: "/opportunities" },
                    { label: "Services", to: "/services" },
                    { label: "Gallery", to: "/gallery" },
                    { label: "Contact", to: "/contact" },
                    { label: "Admin Login", to: "/admin" },
                  ].map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className="text-white/50 hover:text-white transition-colors text-sm"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* <Reveal delay={200}>
              <FooterCol
                title="Expertise"
                links={["Digital Strategy", "Design Systems", "Web Development", "Growth Ops"]}
              />
            </Reveal> */}


            <Reveal delay={200}>
              <div className="flex flex-col">
                <h4 className="text-white font-semibold tracking-wide uppercase text-sm mb-6">
                  Explore
                </h4>

                <ul className="space-y-4">
                  <li>
                    <Link
                      to="/about"
                      className="text-white/50 hover:text-white transition-colors text-sm"
                    >
                      About Sherize
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/services"
                      className="text-white/50 hover:text-white transition-colors text-sm"
                    >
                      Our Services
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/opportunities"
                      className="text-white/50 hover:text-white transition-colors text-sm"
                    >
                      Career Opportunities
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/gallery"
                      className="text-white/50 hover:text-white transition-colors text-sm"
                    >
                      Sherize Gallery
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/contact"
                      className="text-white/50 hover:text-white transition-colors text-sm"
                    >
                      Contact Sherize
                    </Link>
                  </li>
                </ul>
              </div>
            </Reveal>

            <Reveal delay={300} className="col-span-2 sm:col-span-1">
              <div className="flex flex-col">
                <h4 className="text-white font-semibold tracking-wide uppercase text-sm mb-6">
                  Contact
                </h4>
                <ul className="space-y-4 text-white/50 text-sm">
                  <li>
                    <a
                      href={`mailto:${displayEmail}`}
                      className="relative z-10 hover:text-primary transition-colors inline-flex items-center gap-2 cursor-pointer"
                    >
                      <Mail size={14} className="shrink-0" aria-hidden="true" />
                      <span>{displayEmail}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={`tel:${telPhone}`}
                      className="hover:text-primary transition-colors flex items-center gap-2"
                    >
                      <Phone size={14} /> {displayPhone}
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <a
                      href={contact.mapUrl || "https://maps.app.goo.gl/DgGVjhvx31cUVycM9"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary transition-colors flex items-center gap-2"
                    >
                      <MapPin size={14} className="shrink-0" /> 
                      <span className="break-words line-clamp-2">{contact.address}</span>
                    </a>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Bottom Bar */}
        <Reveal delay={400}>
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6 text-sm text-white/40">
              <Link to="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
            </div>

            <div className="flex items-center gap-4">
              <a
                href="https://play.google.com/store/apps/details?id=in.sherize.app"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
              >
                <FaGooglePlay className="h-4 w-4 text-[#00E676]" />
                <span className="text-xs font-medium text-white/90">Get it on Google Play</span>
              </a>
            </div>

            <div className="flex items-center gap-4">
              <SocialLink
                href={contact.instagram}
                icon={<Instagram size={18} />}
                label="Instagram"
              />
              <SocialLink
                href={contact.whatsapp}
                icon={<FaWhatsapp size={18} />}
                label="WhatsApp"
              />
              <SocialLink
                href={contact.facebook}
                icon={<Facebook size={18} />}
                label="Facebook"
              />
              <SocialLink
                href={contact.linkedin}
                icon={<Linkedin size={18} />}
                label="LinkedIn"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }) {
  return (
    <div className="flex flex-col">
      <h4 className="text-white font-semibold tracking-wide uppercase text-sm mb-6">{title}</h4>
      <ul className="space-y-4">
        {links.map((link) => (
          <li key={link}>
            <a
              href={`#${link.toLowerCase().replace(/[^a-z]/g, "")}`}
              className="text-white/50 hover:text-white transition-colors text-sm"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SocialLink({ href, icon, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex items-center justify-center h-10 w-10 rounded-full bg-white/5 border border-white/10 text-white/70 hover:bg-primary hover:border-primary hover:text-white hover:scale-110 hover:shadow-[0_0_15px_rgba(255,106,85,0.5)] transition-all duration-300"
    >
      {icon}
    </a>
  );
}




