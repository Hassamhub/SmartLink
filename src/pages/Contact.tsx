import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const WHATSAPP_NUMBER = "923332301595";

const contactItems = [
  {
    icon: MapPin,
    title: "Office Address",
    lines: ["LA-1/R3, Blocl 21 FB Area", "Sindh, Pakistan"],
  },
  {
    icon: Phone,
    title: "Phone / WhatsApp",
    lines: ["+92 333 2301595", "+92 317 0268376"],
    href: "tel:+923332301595",
  },
  {
    icon: Mail,
    title: "Email",
    lines: ["info@smartlink-pk.com", "sales@smartlink-pk.com"],
    href: "mailto:info@smartlink-pk.com",
  },
  {
    icon: Clock,
    title: "Working Hours",
    lines: ["Mon – Fri: 8:00 AM – 6:00 PM", "Saturday: 9:00 AM – 1:00 PM"],
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    lines: ["Chat with us instantly"],
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
    isWhatsApp: true,
  },
];

const inquiryTypes = ["General Inquiry", "Request a Quote", "Technical Support", "Partnership", "Import/Export"];

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    inquiry: "General Inquiry",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 800));
    toast({
      title: "✅ Message Sent Successfully!",
      description: "Our team will get back to you within 24 business hours.",
    });
    setForm({ name: "", company: "", email: "", phone: "", inquiry: "General Inquiry", message: "" });
    setSubmitting(false);
  };

  return (
    <Layout>
      <title>Contact SmartLink | Get a Free Quote</title>
      <meta name="description" content="Contact SmartLink for a free consultation or quote on industrial automation, packaging machinery, IIoT, and robotics solutions. Located in Karachi, Pakistan." />

      {/* Hero */}
      <section className="bg-dark-steel section-padding">
        <div className="container-wide text-center">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-accent font-semibold text-sm uppercase tracking-wider">
            Contact Us
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-dark-steel-foreground mt-3 mb-4"
          >
            Get in Touch
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-dark-steel-foreground/70 max-w-2xl mx-auto text-lg"
          >
            Ready to transform your manufacturing? Our team is here to help — reach out for a free consultation, quote, or technical discussion.
          </motion.p>
        </div>
      </section>

      {/* Contact Form + Info */}
      <section className="section-padding bg-background">
        <div className="container-wide grid lg:grid-cols-5 gap-10">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <div className="bg-card rounded-2xl border p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-foreground mb-2">Send Us a Message</h2>
              <p className="text-muted-foreground text-sm mb-6">Fill in the form below and we'll respond within 24 hours.</p>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Full Name *</label>
                    <Input
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Hassam Basit"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Company</label>
                    <Input
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder="Your Company Name"
                    />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Email Address *</label>
                    <Input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="Hassam@smartlink-pk.com"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Phone Number</label>
                    <Input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+92 300 0000000"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Inquiry Type</label>
                  <div className="flex flex-wrap gap-2">
                    {inquiryTypes.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setForm({ ...form, inquiry: type })}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                          form.inquiry === type
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground hover:bg-secondary"
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Message *</label>
                  <Textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about your project, requirements, or any questions..."
                    rows={5}
                    required
                  />
                </div>
                <Button
                  type="submit"
                  variant="accent"
                  size="lg"
                  className="w-full sm:w-auto gap-2 font-semibold"
                  disabled={submitting}
                >
                  {submitting ? "Sending..." : (<><Send className="w-4 h-4" /> Send Message</>)}
                </Button>
              </form>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-4"
          >
            <h2 className="text-xl font-bold text-foreground mb-2">Contact Information</h2>
            {contactItems.map((item) => (
              <div key={item.title} className="flex gap-4 p-5 rounded-xl bg-card border hover:border-primary/20 hover:shadow-sm transition-all">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-sm mb-1">{item.title}</h3>
                  {item.lines.map((line) => (
                    <p key={line} className="text-sm text-muted-foreground">{line}</p>
                  ))}
                  {item.href && (
                    <a
                      href={item.href}
                      target={item.isWhatsApp ? "_blank" : undefined}
                      rel={item.isWhatsApp ? "noopener noreferrer" : undefined}
                      className={`inline-block mt-1.5 text-xs font-medium transition-colors ${
                        item.isWhatsApp
                          ? "text-[hsl(142,68%,40%)] hover:text-[hsl(142,68%,35%)]"
                          : "text-primary hover:text-primary/80"
                      }`}
                    >
                      {item.isWhatsApp ? "→ Open WhatsApp Chat" : "→ Contact Now"}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

     {/* Google Maps Embed */}
      <section className="bg-background pb-0">
        <div className="container-wide px-4 pb-16">
          <div className="rounded-2xl overflow-hidden border shadow-sm">
            <div className="bg-card px-6 py-4 border-b flex items-center gap-3">
              <MapPin className="w-5 h-5 text-accent" />
              <span className="font-semibold text-foreground">
                Our Location — LA1/R3 Block 21 FB Area, Karachi, Pakistan
              </span>
            </div>
            <iframe
              src="https://maps.google.com/maps?q=LA1%2FR3%20Block%2021%20FB%20Area%20Karachi%20Pakistan%20near%20luckyone%20mall&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="420"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="SmartLink Office Location - FB Area, Karachi"
            />
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
