import Layout from "@/components/Layout";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { Target, Eye, Users, Award, Globe, Cog, CheckCircle, ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import heroIndustrial from "@/assets/hero-industrial.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const timeline = [
  { year: "1998", title: "Company Founded", desc: "SmartLink established as an industrial engineering and automation firm in Karachi, Pakistan." },
  { year: "2004", title: "ISO 9001 Certified", desc: "Achieved ISO 9001 certification, setting the benchmark for quality management." },
  { year: "2010", title: "Global Expansion", desc: "Expanded operations to serve clients across 30+ countries worldwide." },
  { year: "2015", title: "IIoT & Industry 4.0", desc: "Pioneered Industry 4.0 integration and IIoT monitoring platforms in the region." },
  { year: "2020", title: "500+ Projects Milestone", desc: "Successfully delivered the 500th project with a 100% completion and satisfaction rate." },
  { year: "2024", title: "AI-Driven Manufacturing", desc: "Leading AI-powered smart manufacturing and robotic automation solutions across Pakistan." },
];

const clientLogos = [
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

const AnimatedCounter = ({ target, suffix = "" }: { target: number; suffix?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v));

  useEffect(() => {
    const controls = animate(count, target, { duration: 2.5, ease: "easeOut" });
    const unsubscribe = rounded.on("change", (v) => {
      if (ref.current) ref.current.textContent = `${v}${suffix}`;
    });
    return () => { controls.stop(); unsubscribe(); };
  }, [target, suffix, count, rounded]);

  return <span ref={ref}>0{suffix}</span>;
};

const About = () => {
  return (
    <Layout>
      <title>About SmartLink | 25+ Years of Industrial Excellence</title>
      <meta name="description" content="Learn about SmartLink's 25+ year legacy in industrial automation, IIoT, robotics, and turnkey manufacturing solutions. Trusted by GSK, Abbott, Sanofi and 200+ global clients." />

      {/* Hero */}
      <section className="relative min-h-[55vh] flex items-center overflow-hidden">
        <img src={heroIndustrial} alt="SmartLink industrial facility" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-steel/95 via-dark-steel/85 to-dark-steel/50" />
        <div className="relative container-wide px-4 py-20">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-accent font-semibold text-sm uppercase tracking-wider">About Us</motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-dark-steel-foreground mt-3 mb-4 max-w-3xl leading-tight"
          >
            Engineering the Future of Manufacturing
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-dark-steel-foreground/80 max-w-2xl text-lg leading-relaxed"
          >
            With over 25 years of experience, SmartLink has been at the forefront of industrial automation — delivering 100% project success across robotics, IIoT, serialization, pharma, and turnkey solutions.
          </motion.p>
        </div>
      </section>

      {/* Animated counters */}
      <section className="bg-primary">
        <div className="container-wide px-4 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { target: 500, suffix: "+", label: "Projects Completed" },
              { target: 200, suffix: "+", label: "Active Clients" },
              { target: 30, suffix: "+", label: "Countries Served" },
              { target: 100, suffix: "%", label: "Success Ratio" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center text-primary-foreground"
              >
                <div className="text-3xl md:text-4xl font-bold">
                  <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                </div>
                <div className="text-sm opacity-75 mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="section-padding bg-background">
        <div className="container-wide grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Who We Are</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-5">Pakistan's Most Trusted Industrial Automation Partner</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              SmartLink is a premier industrial automation company with over 25 years of engineering excellence. We specialize in the design, manufacture, supply, installation, and commissioning of industrial machinery and automation systems for Pakistan's largest industries.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              From pharmaceutical giants like GSK and Abbott to food multinationals like Nestlé and Unilever, we have delivered cutting-edge solutions that transform production lines, reduce costs, and ensure regulatory compliance.
            </p>
            <ul className="space-y-2.5">
              {[
                "25+ years of proven industrial engineering expertise",
                "Certified ISO 9001:2015 quality management system",
                "Trusted by 200+ multinational corporations",
                "Complete turnkey solutions from concept to commissioning",
                "In-house design, fabrication, and automation teams",
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                  <CheckCircle className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { label: "Pharma & Healthcare", icon: "💊" },
              { label: "Food & Beverage", icon: "🏭" },
              { label: "Oil & Gas", icon: "⚙️" },
              { label: "Bakery & Dairy", icon: "🥐" },
              { label: "Packaging Industry", icon: "📦" },
              { label: "Energy & Utilities", icon: "⚡" },
            ].map((industry, i) => (
              <div key={industry.label} className="p-5 rounded-xl bg-muted border text-center">
                <div className="text-3xl mb-2">{industry.icon}</div>
                <p className="text-sm font-medium text-foreground">{industry.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-muted">
        <div className="container-wide grid md:grid-cols-2 gap-8">
          {[
            {
              icon: Target, title: "Our Mission",
              desc: "To empower manufacturers with cutting-edge automation solutions that increase productivity, reduce operational costs, and maintain the highest quality and safety standards across all industries."
            },
            {
              icon: Eye, title: "Our Vision",
              desc: "To be the world's most trusted partner in industrial automation, driving innovation and sustainability in smart manufacturing for generations to come."
            },
          ].map((item, i) => (
            <motion.div key={item.title} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i} className="p-8 rounded-xl bg-card border hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Core Strengths */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="text-center mb-12">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Core Strengths</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 text-foreground">What Sets Us Apart</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Cog, title: "Custom Engineering", desc: "Bespoke machine design and fabrication tailored to your unique production requirements and industry standards." },
              { icon: Globe, title: "Global Import/Export", desc: "Worldwide sourcing, customs clearance, and doorstep delivery of premium industrial equipment and spare parts." },
              { icon: Award, title: "Industry Expertise", desc: "Deep domain knowledge across pharma, food, packaging, oil & gas, bakery, and more." },
              { icon: Users, title: "Dedicated Support", desc: "24/7 technical support, on-site service engineers, and rapid spare parts availability." },
              { icon: CheckCircle, title: "Quality Assurance", desc: "Rigorous QA, factory acceptance tests, and ISO-certified processes ensuring peak performance." },
              { icon: Target, title: "Turnkey Projects", desc: "End-to-end project management from concept, design, procurement, installation, to commissioning." },
            ].map((item, i) => (
              <motion.div key={item.title} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i} className="p-6 rounded-xl bg-card border hover:border-accent/30 hover:shadow-md transition-all">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <item.icon className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-muted">
        <div className="container-wide">
          <div className="text-center mb-12">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Our Journey</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 text-foreground">Company Timeline</h2>
            <p className="text-muted-foreground mt-3">A legacy of excellence spanning over two decades.</p>
          </div>
          <div className="max-w-3xl mx-auto">
            {timeline.map((item, i) => (
              <motion.div key={item.year} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i} className="flex gap-6 pb-10 last:pb-0">
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm shrink-0 shadow-lg">{item.year}</div>
                  {i < timeline.length - 1 && <div className="w-0.5 flex-1 bg-border mt-3" />}
                </div>
                <div className="pt-3 pb-4">
                  <h3 className="font-bold text-foreground text-lg">{item.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted Clients with real logos */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="text-center mb-12">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Trusted Partners</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 text-foreground">Our Valued Clients</h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">Proudly serving Pakistan's largest multinationals and industrial leaders.</p>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-4">
            {clientLogos.map((client, i) => (
              <motion.div
                key={client.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="h-20 bg-card rounded-xl border flex items-center justify-center p-4 hover:border-primary/30 hover:shadow-md transition-all group"
              >
                <img
                  src={client.logo}
                  alt={`${client.name} logo`}
                  className="max-w-full max-h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary">
        <div className="container-wide section-padding text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">Ready to Work With Us?</h2>
            <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">Let SmartLink's experienced team transform your manufacturing operations with world-class automation.</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/contact">
                <Button variant="accent" size="lg" className="font-bold gap-2">
                  Get a Free Consultation <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/products">
                <Button variant="hero-outline" size="lg">View Our Solutions</Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
