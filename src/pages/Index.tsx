import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Package, Factory, CookingPot, Pill, Popcorn, Wrench,
  Shield, Award, Headphones, Globe, CheckCircle, ArrowRight,
  Bot, Cpu, ScanLine, Gauge, Building2, Cog
} from "lucide-react";
import { useState, useEffect } from "react";
import heroImage1 from "@/assets/hero-1.jpg";
import heroImage2 from "@/assets/hero-2.jpg";
import heroImage3 from "@/assets/hero-3.jpg";
import smartlinkLogo from "@/assets/smartlink-logo.png";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

const heroSlides = [
  { image: heroImage1, title: "Advanced Industrial Automation", subtitle: "& Machine Solutions" },
  { image: heroImage2, title: "IIoT & Smart Factory", subtitle: "Industry 4.0 Integration" },
  { image: heroImage3, title: "Pharmaceutical Manufacturing", subtitle: "GMP-Compliant Systems" },
];

const categories = [
  { icon: Package, title: "Packaging Machines", desc: "High-speed automated packaging solutions for all industries", cat: "packaging" },
  { icon: Factory, title: "Processing Lines", desc: "Complete production line engineering and integration", cat: "processing" },
  { icon: CookingPot, title: "Bakery Equipment", desc: "Industrial bakery solutions from mixing to packaging", cat: "bakery" },
  { icon: Pill, title: "Pharmaceutical Systems", desc: "GMP-compliant pharmaceutical manufacturing equipment", cat: "pharmaceutical" },
  { icon: Popcorn, title: "Snack Processing", desc: "End-to-end snack production and processing lines", cat: "snack" },
  { icon: Wrench, title: "Accessories & Spare Parts", desc: "Genuine spare parts and accessories for all machines", cat: "accessories" },
];

const strengths = [
  { icon: Shield, title: "Premium Quality", desc: "High-grade industrial machinery built to international standards" },
  { icon: Factory, title: "Turnkey Solutions", desc: "Custom end-to-end project design, installation, and commissioning" },
  { icon: Award, title: "25+ Years Experience", desc: "Proven track record with multinational corporations worldwide" },
  { icon: Globe, title: "IIoT & Inspection", desc: "Advanced Industry 4.0 integration and smart inspection systems" },
  { icon: Headphones, title: "After-Sales Support", desc: "Dedicated technical support and spare parts availability" },
  { icon: CheckCircle, title: "Trusted by MNCs", desc: "GSK, Abbott, Sanofi, Dentpak, and many more global brands" },
];

const stats = [
  { value: "25+", label: "Years Experience" },
  { value: "500+", label: "Projects Delivered" },
  { value: "100%", label: "Success Ratio" },
  { value: "200+", label: "Active Clients" },
];

const featuredSolutions = [
  { icon: Bot, title: "Robotics & Automation", desc: "Industrial robotic arms, pick-and-place, and automated assembly systems" },
  { icon: Cpu, title: "IIoT Solutions", desc: "Smart sensors, real-time monitoring, and Industry 4.0 connectivity" },
  { icon: ScanLine, title: "Serialization & Track-Trace", desc: "Complete serialization for pharma compliance and product traceability" },
  { icon: Shield, title: "Blister Inspection", desc: "Vision-based inspection systems for blister pack quality assurance" },
  { icon: Gauge, title: "Control Systems & BMS", desc: "PLC, SCADA, DCS, and building management system integration" },
  { icon: Cog, title: "Machine Upgradation", desc: "Retrofitting and upgrading legacy equipment with modern automation" },
];

const clients = [
  { name: "GSK", logo: "/logos/gsk.png" },
  { name: "Abbott", logo: "/logos/abbott.png" },
  { name: "Sanofi", logo: "/logos/sanofi.png" },
  { name: "PharmEvo", logo: "/logos/pharmevo.png" },
  { name: "OGDCL", logo: "/logos/ogdcl.png" },
  { name: "Hilal Foods", logo: "/logos/hilal.png" },
  { name: "Denpak", logo: "/logos/denpak.png" },
  { name: "KANUPP", logo: "/logos/kanupp.png" },
  { name: "Olpers", logo: "/logos/olpers.png" },
  { name: "Martin Dow", logo: "/logos/martindow.png" },
  { name: "Aga Khan Hospital", logo: "/logos/agakhan.png" },
  { name: "Avantis", logo: "/logos/avantis.png" },
  { name: "Unilever", logo: "/logos/unilever.png" },
];

const Index = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <Layout>
      <title>SmartLink | Advanced Industrial Automation & Machine Solutions</title>
      <meta name="description" content="SmartLink provides advanced industrial automation, custom machine solutions, and turnkey manufacturing projects for global industries. 25+ years of engineering excellence." />

      {/* Hero with animated slideshow */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0"
          >
            <img src={heroSlides[currentSlide].image} alt={heroSlides[currentSlide].title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-dark-steel/95 via-dark-steel/80 to-dark-steel/40" />
          </motion.div>
        </AnimatePresence>
        
        {/* Slide indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-3">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${i === currentSlide ? "bg-accent w-8" : "bg-dark-steel-foreground/40 hover:bg-dark-steel-foreground/60"}`}
            />
          ))}
        </div>

        <div className="relative container-wide px-4 py-20 md:py-32">
          <motion.div initial="hidden" animate="visible" className="max-w-2xl">
            <motion.div variants={fadeUp} custom={0} className="flex items-center gap-3 mb-6">
              <img src={smartlinkLogo} alt="SmartLink Logo" className="h-10" />
              <span className="inline-flex items-center gap-2 bg-accent/20 text-accent px-4 py-1.5 rounded-full text-sm font-medium">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                100% Project Success Ratio
              </span>
            </motion.div>
            <AnimatePresence mode="wait">
              <motion.h1
                key={currentSlide}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-dark-steel-foreground leading-tight mb-6"
              >
                SmartLink – {heroSlides[currentSlide].title}{" "}
                <span className="text-accent">{heroSlides[currentSlide].subtitle}</span>
              </motion.h1>
            </AnimatePresence>
            <motion.p variants={fadeUp} custom={2} className="text-lg md:text-xl text-dark-steel-foreground/80 mb-8 leading-relaxed">
              Custom manufacturing, turnkey solutions, automation, and global import/export expertise. From concept to commissioning, we deliver excellence.
            </motion.p>
            <motion.div variants={fadeUp} custom={3} className="flex flex-wrap gap-4">
              <Link to="/contact">
                <Button variant="hero" size="lg">Get a Quote</Button>
              </Link>
              <Link to="/products">
                <Button variant="hero-outline" size="lg">View Products <ArrowRight className="w-4 h-4 ml-1" /></Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-primary">
        <div className="container-wide px-4 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-primary-foreground">{stat.value}</div>
                <div className="text-sm text-primary-foreground/70 mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Solutions */}
      <section className="section-padding bg-muted">
        <div className="container-wide">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Featured Solutions</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 text-foreground">Advanced Automation Solutions</h2>
            <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">Robotics, IIoT, serialization, inspection systems, and more.</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredSolutions.map((sol, i) => (
              <motion.div key={sol.title} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i}>
                <Link to="/products" className="group block p-6 rounded-xl bg-card border hover:border-accent/30 hover:shadow-lg transition-all duration-300">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                    <sol.icon className="w-6 h-6 text-accent group-hover:text-accent-foreground transition-colors" />
                  </div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">{sol.title}</h3>
                  <p className="text-sm text-muted-foreground">{sol.desc}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-accent mt-4 group-hover:gap-2 transition-all">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Our Solutions</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 text-foreground">Product Categories</h2>
            <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">Comprehensive range of industrial machinery and automation solutions.</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat, i) => (
              <motion.div key={cat.title} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i}>
                <Link to={`/products?cat=${cat.cat}`} className="group block p-6 rounded-xl bg-card border hover:border-primary/30 hover:shadow-lg transition-all duration-300">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <cat.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">{cat.title}</h3>
                  <p className="text-sm text-muted-foreground">{cat.desc}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-primary mt-4 group-hover:gap-2 transition-all">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-muted">
        <div className="container-wide">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Why SmartLink</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 text-foreground">Why Choose SmartLink?</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {strengths.map((item, i) => (
              <motion.div key={item.title} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i} className="p-6 rounded-xl bg-card border hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <item.icon className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Logos Slider */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Our Clients</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 text-foreground">Trusted by Industry Leaders</h2>
            <p className="text-muted-foreground mt-2 text-sm">Serving Pakistan's top multinationals and global corporations</p>
          </motion.div>

          {/* Continuous scroll slider */}
          <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <div className="flex gap-6 animate-[scroll_40s_linear_infinite] hover:[animation-play-state:paused] w-max">
              {[...clients, ...clients].map((client, i) => (
                <div
                  key={`${client.name}-${i}`}
                  className="shrink-0 w-36 h-20 bg-card rounded-xl border flex items-center justify-center p-4 hover:border-primary/40 hover:shadow-md transition-all group"
                >
                  <img
                    src={client.logo}
                    alt={`${client.name} logo`}
                    className="max-w-full max-h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section-padding bg-muted">
        <div className="container-wide">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Certified Excellence</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 text-foreground">Trusted & Certified</h2>
          </motion.div>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14">
            {["ISO 9001:2015", "CE Certified", "GMP Compliant", "ISO 14001", "Industry 4.0"].map((cert, i) => (
              <motion.div key={cert} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Shield className="w-7 h-7 text-primary" />
                </div>
                <span className="text-sm font-medium text-foreground">{cert}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary">
        <div className="container-wide section-padding text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">Ready to Automate Your Production?</h2>
            <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">Contact us today for a free consultation and quote on your manufacturing automation needs.</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/contact"><Button variant="accent" size="lg" className="font-bold">Get a Free Quote</Button></Link>
              <Link to="/import-export"><Button variant="hero-outline" size="lg">Import / Export Services</Button></Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
