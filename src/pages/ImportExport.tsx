import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Globe, Ship, FileCheck, Truck, Package, ShieldCheck,
  ArrowRight, CheckCircle, Search, ClipboardList
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const workflowSteps = [
  { icon: Search, title: "Sourcing & Procurement", desc: "Identify and source premium industrial equipment from global manufacturers" },
  { icon: ClipboardList, title: "Documentation & Compliance", desc: "Complete trade documentation, LC handling, and regulatory compliance" },
  { icon: Ship, title: "Shipping & Logistics", desc: "Coordinate international freight, sea/air cargo, and transit insurance" },
  { icon: FileCheck, title: "Customs Clearance", desc: "End-to-end customs clearance and duty management at destination ports" },
  { icon: Truck, title: "Local Delivery", desc: "Last-mile delivery, warehousing, and on-site placement of equipment" },
  { icon: ShieldCheck, title: "Installation & Support", desc: "Professional installation, commissioning, and after-sales warranty" },
];

const services = [
  { title: "Industrial Machinery Import", desc: "Sourcing and importing packaging, processing, pharma, and bakery machinery from Europe, China, and USA." },
  { title: "Spare Parts & Components", desc: "Fast procurement and delivery of OEM spare parts, sensors, PLCs, and automation components." },
  { title: "Custom Clearing & Forwarding", desc: "Complete customs brokerage, duty optimization, and port clearing services across Pakistan." },
  { title: "Export Services", desc: "Exporting locally manufactured machinery, parts, and turnkey solutions to international markets." },
  { title: "Project Cargo Handling", desc: "Oversized and heavy-lift project cargo logistics for complete production lines." },
  { title: "Regulatory & Compliance", desc: "Product certifications, import permits, and regulatory compliance management." },
];

const ImportExport = () => {
  return (
    <Layout>
      <title>Import/Export & Clearing Services | SmartLink</title>

      {/* Hero */}
      <section className="bg-dark-steel section-padding">
        <div className="container-wide text-center">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-accent font-semibold text-sm uppercase tracking-wider">Global Trade Services</motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-4xl md:text-5xl font-bold text-dark-steel-foreground mt-3 mb-4">
            Import, Export & Clearing Forwarding
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-dark-steel-foreground/70 max-w-2xl mx-auto text-lg">
            End-to-end global trade solutions — from sourcing industrial machinery worldwide to customs clearance and doorstep delivery.
          </motion.p>
        </div>
      </section>

      {/* Workflow Diagram */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Our Process</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 text-foreground">How It Works</h2>
            <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">A seamless workflow from global sourcing to on-site delivery.</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {workflowSteps.map((step, i) => (
              <motion.div
                key={step.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
                className="relative p-6 rounded-xl bg-card border hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm shrink-0">
                    {i + 1}
                  </div>
                  <step.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding bg-muted">
        <div className="container-wide">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Our Services</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 text-foreground">Comprehensive Trade Solutions</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, i) => (
              <motion.div
                key={svc.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
                className="p-6 rounded-xl bg-card border"
              >
                <CheckCircle className="w-6 h-6 text-accent mb-3" />
                <h3 className="font-semibold text-foreground mb-2">{svc.title}</h3>
                <p className="text-sm text-muted-foreground">{svc.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary">
        <div className="container-wide section-padding text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">Need Import/Export Assistance?</h2>
            <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
              Contact us for sourcing, customs clearance, or international shipping of industrial equipment.
            </p>
            <Link to="/contact">
              <Button variant="accent" size="lg" className="font-bold gap-2">
                Get a Free Consultation <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default ImportExport;
