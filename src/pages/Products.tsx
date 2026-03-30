import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight, Package, Factory, CookingPot, Pill, Popcorn, Wrench,
  Bot, Cpu, ScanLine, Shield, Gauge, Cog
} from "lucide-react";

// Unique per-product images
import imgBlisterPackaging from "@/assets/products/blister-packaging.jpg";
import imgFlowWrapper from "@/assets/products/flow-wrapper.jpg";
import imgVffs from "@/assets/products/vffs-machine.jpg";
import imgBiscuitLine from "@/assets/products/biscuit-line.jpg";
import imgMilkProcessing from "@/assets/products/milk-processing.jpg";
import imgBreadOven from "@/assets/products/bread-oven.jpg";
import imgDoughMixer from "@/assets/products/dough-mixer.jpg";
import imgTabletPress from "@/assets/products/tablet-press.jpg";
import imgCapsuleFiller from "@/assets/products/capsule-filler.jpg";
import imgSnackFryer from "@/assets/products/snack-fryer.jpg";
import imgExtruder from "@/assets/products/extruder.jpg";
import imgSpareParts from "@/assets/products/spare-parts.jpg";
import imgRoboticArm from "@/assets/products/robotic-arm.jpg";
import imgPalletizer from "@/assets/products/palletizer.jpg";
import imgIiotPlatform from "@/assets/products/iiot-platform.jpg";
import imgSmartSensors from "@/assets/products/smart-sensors.jpg";
import imgSerialization from "@/assets/products/serialization.jpg";
import imgBlisterInspection from "@/assets/products/blister-inspection.jpg";
import imgRejectionSystem from "@/assets/products/rejection-system.jpg";
import imgPlcScada from "@/assets/products/plc-scada.jpg";
import imgBmsSystem from "@/assets/products/bms-system.jpg";
import imgRetrofit from "@/assets/products/retrofit.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

const allProducts = [
  { id: 1, title: "Automatic Blister Packaging Machine", cat: "packaging", desc: "High-speed blister packaging for pharmaceutical and consumer goods.", features: ["Up to 400 blisters/min", "PLC controlled", "GMP compliant"], image: imgBlisterPackaging },
  { id: 2, title: "Horizontal Flow Wrapper", cat: "packaging", desc: "Versatile flow wrapping for food, snacks, and bakery products.", features: ["Servo driven", "Quick changeover", "Multi-format"], image: imgFlowWrapper },
  { id: 3, title: "Vertical Form Fill Seal", cat: "packaging", desc: "Automated VFFS machines for powders, granules, and liquids.", features: ["Multi-head weigher", "Touch screen HMI", "Nitrogen flushing"], image: imgVffs },
  { id: 4, title: "Complete Biscuit Line", cat: "processing", desc: "Turnkey biscuit production from mixing to packaging.", features: ["1000 kg/hr capacity", "Automated controls", "Energy efficient"], image: imgBiscuitLine },
  { id: 5, title: "Milk Processing Plant", cat: "processing", desc: "Full dairy processing with pasteurization and homogenization.", features: ["CIP system", "SCADA monitoring", "Modular design"], image: imgMilkProcessing },
  { id: 6, title: "Industrial Bread Oven", cat: "bakery", desc: "Tunnel and rack ovens for high-volume bread production.", features: ["Steam injection", "Zone control", "Energy saving"], image: imgBreadOven },
  { id: 7, title: "Dough Mixing System", cat: "bakery", desc: "Automated dough preparation and mixing solutions.", features: ["Spiral & planetary", "Auto ingredient dosing", "Recipe management"], image: imgDoughMixer },
  { id: 8, title: "Tablet Press Machine", cat: "pharmaceutical", desc: "High-speed rotary tablet press for pharma manufacturing.", features: ["45 stations", "Force monitoring", "21 CFR Part 11"], image: imgTabletPress },
  { id: 9, title: "Capsule Filling Machine", cat: "pharmaceutical", desc: "Automatic capsule filling for pharmaceutical applications.", features: ["90,000 caps/hr", "Weight checking", "Dust extraction"], image: imgCapsuleFiller },
  { id: 10, title: "Snack Frying Line", cat: "snack", desc: "Continuous frying systems for chips, pellets, and snacks.", features: ["Oil filtration", "Temperature control", "Modular belt"], image: imgSnackFryer },
  { id: 11, title: "Extruder System", cat: "snack", desc: "Twin-screw extruders for puffed and shaped snacks.", features: ["Co-rotating", "Variable speed", "Multi-die heads"], image: imgExtruder },
  { id: 12, title: "Conveyor Belts & Parts", cat: "accessories", desc: "Replacement belts, chains, and spare parts for all machines.", features: ["OEM quality", "Quick delivery", "All brands"], image: imgSpareParts },
  { id: 13, title: "Industrial Robotic Arms", cat: "robotics", desc: "6-axis robotic arms for pick-and-place, welding, and assembly.", features: ["High payload", "Vision guided", "Collaborative option"], image: imgRoboticArm },
  { id: 14, title: "Automated Palletizing System", cat: "robotics", desc: "Robotic palletizing for end-of-line packaging automation.", features: ["Multi-pattern", "High speed", "Space efficient"], image: imgPalletizer },
  { id: 15, title: "IIoT Monitoring Platform", cat: "iiot", desc: "Real-time production monitoring with smart sensors and cloud dashboards.", features: ["OEE tracking", "Predictive maintenance", "Cloud analytics"], image: imgIiotPlatform },
  { id: 16, title: "Smart Sensor Integration", cat: "iiot", desc: "Retrofit existing machines with IoT sensors for data-driven decisions.", features: ["Wireless sensors", "Edge computing", "API integration"], image: imgSmartSensors },
  { id: 17, title: "Pharma Serialization System", cat: "serialization", desc: "Complete track-and-trace serialization for pharmaceutical compliance.", features: ["GS1 compliant", "Tamper-evident", "Cloud reporting"], image: imgSerialization },
  { id: 18, title: "Blister Inspection System", cat: "inspection", desc: "Vision-based automated inspection for blister pack quality.", features: ["Camera inspection", "Reject mechanism", "100% inline check"], image: imgBlisterInspection },
  { id: 19, title: "Rejection & Sorting System", cat: "inspection", desc: "High-speed automated rejection and sorting for defective products.", features: ["Air jet rejection", "Multi-lane", "Data logging"], image: imgRejectionSystem },
  { id: 20, title: "PLC/SCADA Control System", cat: "controls", desc: "Complete automation control with PLC programming and SCADA.", features: ["Siemens/AB", "Remote access", "Recipe management"], image: imgPlcScada },
  { id: 21, title: "Building Management System", cat: "controls", desc: "Integrated BMS for HVAC, lighting, energy, and fire safety.", features: ["Central monitoring", "Energy optimization", "IoT enabled"], image: imgBmsSystem },
  { id: 22, title: "Legacy Machine Retrofitting", cat: "upgradation", desc: "Upgrade old machines with modern PLCs, HMIs, and servo drives.", features: ["Cost effective", "Minimal downtime", "Performance boost"], image: imgRetrofit },
];

const categoryInfo: Record<string, { icon: typeof Package; label: string }> = {
  packaging: { icon: Package, label: "Packaging Machines" },
  processing: { icon: Factory, label: "Processing Lines" },
  bakery: { icon: CookingPot, label: "Bakery Equipment" },
  pharmaceutical: { icon: Pill, label: "Pharmaceutical Systems" },
  snack: { icon: Popcorn, label: "Snack Processing" },
  accessories: { icon: Wrench, label: "Spare Parts" },
  robotics: { icon: Bot, label: "Robotics" },
  iiot: { icon: Cpu, label: "IIoT Solutions" },
  serialization: { icon: ScanLine, label: "Serialization" },
  inspection: { icon: Shield, label: "Inspection Systems" },
  controls: { icon: Gauge, label: "Control Systems & BMS" },
  upgradation: { icon: Cog, label: "Machine Upgradation" },
};

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCat = searchParams.get("cat") || "all";
  const filtered = activeCat === "all" ? allProducts : allProducts.filter((p) => p.cat === activeCat);

  return (
    <Layout>
      <title>Products & Solutions | SmartLink Industrial Automation</title>

      <section className="bg-dark-steel section-padding">
        <div className="container-wide text-center">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-accent font-semibold text-sm uppercase tracking-wider">Our Products & Solutions</motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-4xl md:text-5xl font-bold text-dark-steel-foreground mt-3 mb-4">
            Industrial Machinery & Automation Solutions
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-dark-steel-foreground/70 max-w-2xl mx-auto">
            Robotics, IIoT, serialization, inspection, control systems, and complete manufacturing solutions.
          </motion.p>
        </div>
      </section>

      <section className="bg-background border-b sticky top-[105px] z-40">
        <div className="container-wide px-4 py-4 overflow-x-auto">
          <div className="flex gap-2 min-w-max">
            <button onClick={() => setSearchParams({})} className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeCat === "all" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-secondary"}`}>
              All Solutions
            </button>
            {Object.entries(categoryInfo).map(([key, val]) => (
              <button key={key} onClick={() => setSearchParams({ cat: key })} className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-1.5 ${activeCat === key ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-secondary"}`}>
                <val.icon className="w-3.5 h-3.5" />
                {val.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-wide">
          <p className="text-sm text-muted-foreground mb-6">{filtered.length} solution{filtered.length !== 1 ? "s" : ""} found</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((product, i) => {
              const catInfo = categoryInfo[product.cat];
              return (
                <motion.div
                  key={product.id}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  custom={i}
                  className="group rounded-xl bg-card border hover:shadow-lg transition-all duration-300 overflow-hidden"
                >
                  <div className="h-48 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      width={768}
                      height={512}
                    />
                  </div>
                  <div className="p-6">
                    <span className="text-xs font-medium text-accent uppercase tracking-wider">{catInfo.label}</span>
                    <h3 className="text-lg font-semibold text-foreground mt-1 mb-2">{product.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{product.desc}</p>
                    <ul className="space-y-1 mb-5">
                      {product.features.map((f) => (
                        <li key={f} className="text-xs text-muted-foreground flex items-center gap-2">
                          <span className="w-1 h-1 rounded-full bg-accent" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Link to="/contact">
                      <Button variant="default" size="sm" className="w-full gap-2">
                        Request Quote <ArrowRight className="w-3.5 h-3.5" />
                      </Button>
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Products;
