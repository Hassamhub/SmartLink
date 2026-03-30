import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { CheckCircle, TrendingUp, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const caseStudies = [
  {
    title: "Automated Pharma Packaging Line",
    client: "GSK Pakistan",
    category: "Packaging & Serialization",
    problem: "Manual packaging causing quality issues and low throughput of 200 units/hour with no serialization compliance.",
    solution: "Designed and installed a fully automated blister packaging line with vision inspection, serialization track-and-trace, and integration with GSK's global ERP system.",
    results: ["Throughput increased to 2,000 units/hour", "99.8% quality rate achieved", "Full serialization compliance", "ROI within 14 months"],
    successRate: "100%",
  },
  {
    title: "IIoT-Enabled Production Monitoring",
    client: "Nestlé Pakistan",
    category: "IIoT & Industry 4.0",
    problem: "No real-time visibility into production efficiency, unplanned downtime causing significant losses.",
    solution: "Deployed 200+ IoT sensors across 8 production lines with cloud-based SCADA dashboards, predictive maintenance alerts, and OEE tracking.",
    results: ["35% reduction in unplanned downtime", "Real-time OEE visibility", "Predictive maintenance savings of $500K/year", "Data-driven decision making"],
    successRate: "100%",
  },
  {
    title: "Robotic Pick-and-Place System",
    client: "Hilal Foods",
    category: "Robotics & Automation",
    problem: "Labor-intensive manual product placement causing inconsistency and high operational costs.",
    solution: "Installed 6-axis robotic pick-and-place system with vision guidance for automated product sorting, placement, and carton loading.",
    results: ["60% labor cost reduction", "3x throughput increase", "Zero product damage", "24/7 continuous operation"],
    successRate: "100%",
  },
  {
    title: "Blister Inspection & Rejection System",
    client: "PharmEvo",
    category: "Inspection Systems",
    problem: "Manual visual inspection missing defective blisters, leading to quality complaints and regulatory risk.",
    solution: "Implemented high-speed camera-based blister inspection with automated air-jet rejection, integrated with the packaging line for 100% inline quality assurance.",
    results: ["99.99% defect detection rate", "Zero regulatory complaints", "100% inline inspection", "Reduced quality team by 40%"],
    successRate: "100%",
  },
  {
    title: "Complete Bakery Production Line",
    client: "Leading Bakery Chain",
    category: "Turnkey Solutions",
    problem: "Inconsistent product quality across manual processes, high labor costs, and inability to scale.",
    solution: "Turnkey automated bakery line from dough mixing to packaging with SCADA monitoring, recipe management, and energy-efficient tunnel ovens.",
    results: ["50% labor cost reduction", "Consistent product quality", "3x production capacity", "30% energy savings"],
    successRate: "100%",
  },
  {
    title: "BMS & Control System Upgrade",
    client: "Aga Khan Hospital",
    category: "Control Systems & BMS",
    problem: "Aging building management system causing HVAC inefficiencies and high energy consumption.",
    solution: "Complete BMS upgrade with IoT-enabled HVAC, lighting, and energy management. Integrated PLC/SCADA with central monitoring dashboard.",
    results: ["40% energy reduction", "Centralized monitoring", "Improved air quality compliance", "Predictive HVAC maintenance"],
    successRate: "100%",
  },
  {
    title: "Snack Processing Plant Modernization",
    client: "Denpak",
    category: "Machine Upgradation",
    problem: "Aging equipment causing frequent breakdowns, high maintenance costs, and low production output.",
    solution: "Complete line retrofit with modern extruders, fryers, and seasoning systems. Added IoT monitoring, new PLC controls, and servo-driven conveyors.",
    results: ["40% reduction in downtime", "25% energy savings", "Real-time production analytics", "2x output increase"],
    successRate: "100%",
  },
  {
    title: "Dairy Processing Automation",
    client: "Olpers / Engro Foods",
    category: "Processing Lines",
    problem: "Manual processes unable to meet growing demand and food safety regulations.",
    solution: "Installed automated milk processing, UHT pasteurization, and aseptic filling systems with CIP integration and SCADA control.",
    results: ["200% capacity increase", "Full regulatory compliance", "Reduced product waste by 30%", "Automated CIP cleaning"],
    successRate: "100%",
  },
];

const CaseStudies = () => {
  return (
    <Layout>
      <title>Case Studies | SmartLink Success Stories</title>

      <section className="bg-dark-steel section-padding">
        <div className="container-wide text-center">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-accent font-semibold text-sm uppercase tracking-wider">Case Studies</motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-4xl md:text-5xl font-bold text-dark-steel-foreground mt-3 mb-4">
            Our Success Stories
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-dark-steel-foreground/70 max-w-2xl mx-auto">
            100% project success ratio across automation, IIoT, robotics, serialization, and turnkey solutions.
          </motion.p>
        </div>
      </section>

      {/* Success stat bar */}
      <section className="bg-accent">
        <div className="container-wide px-4 py-6 flex flex-wrap items-center justify-center gap-8 md:gap-16 text-accent-foreground">
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold">100%</div>
            <div className="text-sm opacity-80">Success Ratio</div>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold">{caseStudies.length}+</div>
            <div className="text-sm opacity-80">Featured Projects</div>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold">500+</div>
            <div className="text-sm opacity-80">Total Projects Completed</div>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold">15+</div>
            <div className="text-sm opacity-80">MNC Clients</div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-wide space-y-8">
          {caseStudies.map((cs, i) => (
            <motion.div
              key={cs.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={i}
              className="bg-card rounded-xl border overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="p-8 md:p-10">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="text-accent text-sm font-medium uppercase tracking-wider">{cs.client}</span>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary font-medium">{cs.category}</span>
                  <span className="ml-auto inline-flex items-center gap-1 text-xs font-bold text-accent">
                    <TrendingUp className="w-3.5 h-3.5" />
                    {cs.successRate} Complete
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-6">{cs.title}</h2>
                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <h3 className="font-semibold text-foreground text-sm mb-2">Challenge</h3>
                    <p className="text-sm text-muted-foreground">{cs.problem}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm mb-2">Solution</h3>
                    <p className="text-sm text-muted-foreground">{cs.solution}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm mb-2">Results</h3>
                    <ul className="space-y-1.5">
                      {cs.results.map((r) => (
                        <li key={r} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <CheckCircle className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary">
        <div className="container-wide section-padding text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">Have a Similar Project?</h2>
            <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">Let's discuss how SmartLink can deliver a 100% success outcome for your manufacturing challenge.</p>
            <Link to="/contact">
              <Button variant="accent" size="lg" className="font-bold gap-2">
                Discuss Your Project <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default CaseStudies;
