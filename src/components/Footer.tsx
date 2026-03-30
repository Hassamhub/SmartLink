import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Linkedin, Youtube, Instagram } from "lucide-react";
import smartlinkLogo from "@/assets/smartlink-logo.png";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-dark-steel text-dark-steel-foreground">
      <div className="container-wide section-padding">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-5">
              <img src={smartlinkLogo} alt="SmartLink Logo" className="h-10" />
            </div>
            <p className="text-sm text-dark-steel-foreground/70 leading-relaxed mb-5">
              Leading provider of industrial automation, smart manufacturing, and turnkey project solutions. 25+ years of engineering excellence trusted by 200+ global clients.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: Facebook, href: "#", label: "Facebook" },
                { Icon: Linkedin, href: "#", label: "LinkedIn" },
                { Icon: Youtube, href: "#", label: "YouTube" },
                { Icon: Instagram, href: "#", label: "Instagram" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-dark-steel-foreground/10 hover:bg-accent flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-base mb-5">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              {[
                { label: "About Us", href: "/about" },
                { label: "Products & Solutions", href: "/products" },
                { label: "Case Studies", href: "/case-studies" },
                { label: "Import / Export", href: "/import-export" },
                { label: "Become a Partner", href: "/partner" },
                { label: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-dark-steel-foreground/70 hover:text-accent transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h4 className="font-semibold text-base mb-5">Solutions</h4>
            <ul className="space-y-3 text-sm">
              {[
                { label: "Packaging Machines", cat: "packaging" },
                { label: "Processing Lines", cat: "processing" },
                { label: "Robotics & Automation", cat: "robotics" },
                { label: "IIoT & Industry 4.0", cat: "iiot" },
                { label: "Pharmaceutical Systems", cat: "pharmaceutical" },
                { label: "Control Systems & BMS", cat: "controls" },
              ].map((p) => (
                <li key={p.label}>
                  <Link
                    to={`/products?cat=${p.cat}`}
                    className="text-dark-steel-foreground/70 hover:text-accent transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-base mb-5">Contact Info</h4>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-accent shrink-0" />
                <span className="text-dark-steel-foreground/70">Industrial Area, Karachi, Sindh, Pakistan</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-accent shrink-0" />
                <a href="tel:+923332301595" className="text-dark-steel-foreground/70 hover:text-accent transition-colors">
                  +92 333 2301595
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-accent shrink-0" />
                <a href="tel:+923170268376" className="text-dark-steel-foreground/70 hover:text-accent transition-colors">
                  +92 317 0268376
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-accent shrink-0" />
                <a href="mailto:info@smartlink-pk.com" className="text-dark-steel-foreground/70 hover:text-accent transition-colors">
                  info@smartlink-pk.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-dark-steel-foreground/10">
        <div className="container-wide px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-dark-steel-foreground/50">
          <span>© {year} SmartLink — Power Electronic & Auto Control. All rights reserved.</span>
          <div className="flex gap-5">
            <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
