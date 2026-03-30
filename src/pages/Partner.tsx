import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { Handshake, Globe, TrendingUp, HeadphonesIcon, CheckCircle, Award, Send } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const benefits = [
  {
    icon: Globe,
    title: "Global Network",
    desc: "Access to our international supplier and client network across 30+ countries."
  },
  {
    icon: TrendingUp,
    title: "Business Growth",
    desc: "Comprehensive marketing support, co-branding, and lead generation programs."
  },
  {
    icon: HeadphonesIcon,
    title: "Technical Training",
    desc: "Extensive product training, certifications, and ongoing technical support."
  },
  {
    icon: Handshake,
    title: "Exclusive Territory",
    desc: "Protected territory rights with competitive pricing and profit margins."
  },
  {
    icon: Award,
    title: "Brand Credibility",
    desc: "Leverage SmartLink's 25+ year brand reputation and MNC client portfolio."
  },
  {
    icon: CheckCircle,
    title: "Dedicated Manager",
    desc: "A dedicated partner success manager for seamless onboarding and growth."
  },
];

const partnerTypes = [
  {
    title: "Reseller / Distributor",
    desc: "Distribute SmartLink products and solutions in your region with exclusive rights.",
    ideal: "Ideal for engineering firms, machine dealers, and industrial suppliers."
  },
  {
    title: "System Integrator",
    desc: "Integrate SmartLink automation and IIoT solutions into client projects.",
    ideal: "Ideal for automation companies, EPC contractors, and technology firms."
  },
  {
    title: "Service Partner",
    desc: "Provide installation, maintenance, and after-sales support for SmartLink products.",
    ideal: "Ideal for field service companies and technical service providers."
  },
];

const Partner = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    country: "",
    partnerType: "Reseller / Distributor",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 800));
    toast({
      title: "✅ Application Submitted!",
      description: "Our partnership team will review and contact you within 48 hours."
    });
    setForm({ name: "", company: "", email: "", phone: "", country: "", partnerType: "Reseller / Distributor", message: "" });
    setSubmitting(false);
  };

  return (
    <Layout>
      <title>Become a Partner | SmartLink Global Partnership Program</title>
      <meta name="description" content="Join SmartLink's global partnership network. Become a reseller, distributor, or system integrator for world-class industrial automation solutions." />

      {/* Hero */}
      <section className="bg-dark-steel section-padding">
        <div className="container-wide text-center">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-accent font-semibold text-sm uppercase tracking-wider">
            Partnership Program
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-dark-steel-foreground mt-3 mb-4"
          >
            Become a SmartLink Partner
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-dark-steel-foreground/70 max-w-2xl mx-auto text-lg"
          >
            Join our global network of resellers, distributors, and system integrators. Grow your business with world-class industrial automation solutions backed by 25+ years of excellence.
          </motion.p>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-primary">
        <div className="container-wide px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-primary-foreground">
            {[
              { value: "30+", label: "Countries" },
              { value: "200+", label: "Active Partners" },
              { value: "25+", label: "Years Experience" },
              { value: "100%", label: "Partner Satisfaction" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-2xl md:text-3xl font-bold">{s.value}</div>
                <div className="text-sm opacity-75 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Types */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="text-center mb-12">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Partnership Types</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 text-foreground">Choose Your Partnership Model</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-0">
            {partnerTypes.map((type, i) => (
              <motion.div
                key={type.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-7 rounded-xl bg-card border hover:border-primary/30 hover:shadow-lg transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Handshake className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-bold text-foreground text-lg mb-2">{type.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{type.desc}</p>
                <p className="text-xs text-accent font-medium">{type.ideal}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding bg-muted">
        <div className="container-wide">
          <div className="text-center mb-12">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Why Partner With Us</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 text-foreground">Partnership Benefits</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-6 rounded-xl bg-card border flex gap-4"
              >
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                  <b.icon className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{b.title}</h3>
                  <p className="text-sm text-muted-foreground">{b.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="section-padding bg-background">
        <div className="container-wide max-w-2xl mx-auto">
          <div className="bg-card rounded-2xl border p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-foreground mb-2 text-center">Partnership Application</h2>
            <p className="text-muted-foreground text-sm text-center mb-7">Complete the form below and our team will reach out within 48 hours.</p>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Full Name *</label>
                  <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your Full Name" required />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Company Name *</label>
                  <Input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} placeholder="Company Name" required />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Email Address *</label>
                  <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="email@company.com" required />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Phone Number</label>
                  <Input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+92 300 0000000" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Country / Region *</label>
                <Input value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} placeholder="e.g. Pakistan, UAE, UK" required />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Partnership Type</label>
                <div className="flex flex-wrap gap-2">
                  {partnerTypes.map((type) => (
                    <button
                      key={type.title}
                      type="button"
                      onClick={() => setForm({ ...form, partnerType: type.title })}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                        form.partnerType === type.title
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground hover:bg-secondary"
                      }`}
                    >
                      {type.title}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Tell us about your business</label>
                <Textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Describe your business, current clients, geographic coverage, and what you're looking for..."
                  rows={4}
                />
              </div>
              <Button type="submit" variant="accent" size="lg" className="w-full gap-2 font-semibold" disabled={submitting}>
                {submitting ? "Submitting..." : (<><Send className="w-4 h-4" /> Submit Application</>)}
              </Button>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Partner;
