import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Phone, Mail, Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import smartlinkLogo from "@/assets/smartlink-logo.png";

const productSubmenu = [
  { label: "Packaging Machines", href: "/products?cat=packaging" },
  { label: "Processing Lines", href: "/products?cat=processing" },
  { label: "Bakery Equipment", href: "/products?cat=bakery" },
  { label: "Pharmaceutical Systems", href: "/products?cat=pharmaceutical" },
  { label: "Robotics & Automation", href: "/products?cat=robotics" },
  { label: "IIoT Solutions", href: "/products?cat=iiot" },
  { label: "Serialization", href: "/products?cat=serialization" },
  { label: "Control Systems & BMS", href: "/products?cat=controls" },
  { label: "Inspection Systems", href: "/products?cat=inspection" },
  { label: "Snack Processing", href: "/products?cat=snack" },
  { label: "Machine Upgradation", href: "/products?cat=upgradation" },
  { label: "Accessories & Spare Parts", href: "/products?cat=accessories" },
];

const mainNav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products", submenu: productSubmenu },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Import/Export", href: "/import-export" },
  { label: "Become a Partner", href: "/partner" },
  { label: "Contact Us", href: "/contact" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-dark-steel text-dark-steel-foreground">
        <div className="container-wide flex items-center justify-between py-2 px-4 text-sm">
          <div className="flex items-center gap-6">
            <a href="tel:+923332301595" className="flex items-center gap-1.5 hover:text-accent transition-colors">
              <Phone className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">+92 333 2301595</span>
            </a>
            <a href="mailto:info@smartlink-pk.com" className="flex items-center gap-1.5 hover:text-accent transition-colors">
              <Mail className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">info@smartlink-pk.com</span>
            </a>
          </div>
          <span className="hidden md:block text-muted-foreground text-xs">Power Electronic & Auto Control</span>
        </div>
      </div>

      <nav className="bg-card/95 backdrop-blur-md border-b shadow-sm">
        <div className="container-wide flex items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-2">
            <img src={smartlinkLogo} alt="SmartLink Logo" className="h-10" />
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {mainNav.map((item) => (
              <div key={item.label} className="relative group">
                <Link
                  to={item.href}
                  className={`px-3 py-2 text-sm font-medium rounded-md transition-colors flex items-center gap-1 ${
                    location.pathname === item.href
                      ? "text-primary bg-primary/5"
                      : "text-foreground/80 hover:text-primary hover:bg-primary/5"
                  }`}
                >
                  {item.label}
                  {item.submenu && <ChevronDown className="w-3.5 h-3.5" />}
                </Link>
                {item.submenu && (
                  <div className="absolute top-full left-0 pt-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <div className="bg-card rounded-lg shadow-xl border py-2 min-w-[220px]">
                      {item.submenu.map((sub) => (
                        <Link key={sub.label} to={sub.href} className="block px-4 py-2.5 text-sm text-foreground/80 hover:text-primary hover:bg-primary/5 transition-colors">
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link to="/contact">
              <Button variant="accent" size="default" className="hidden sm:inline-flex">
                Get a Quote
              </Button>
            </Link>
            <button className="lg:hidden p-2 rounded-md hover:bg-muted transition-colors" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="lg:hidden overflow-hidden border-t">
              <div className="px-4 py-4 space-y-1 bg-card">
                {mainNav.map((item) => (
                  <div key={item.label}>
                    <Link
                      to={item.href}
                      onClick={() => {
                        if (!item.submenu) setMobileOpen(false);
                        if (item.submenu) setProductOpen(!productOpen);
                      }}
                      className="flex items-center justify-between px-3 py-2.5 rounded-md text-sm font-medium text-foreground/80 hover:text-primary hover:bg-primary/5"
                    >
                      {item.label}
                      {item.submenu && <ChevronDown className={`w-4 h-4 transition-transform ${item.submenu && productOpen ? "rotate-180" : ""}`} />}
                    </Link>
                    {item.submenu && productOpen && (
                      <div className="ml-4 space-y-1">
                        {item.submenu.map((sub) => (
                          <Link key={sub.label} to={sub.href} onClick={() => setMobileOpen(false)} className="block px-3 py-2 text-sm text-muted-foreground hover:text-primary">
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <Link to="/contact" onClick={() => setMobileOpen(false)}>
                  <Button variant="accent" className="w-full mt-3">Get a Quote</Button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Header;
