import { Link } from "wouter";
import { motion } from "framer-motion";
import { MAIN_SERVICES } from "@/lib/constants";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
        {/* Background photo */}
        <div className="absolute inset-0 z-0">
          <img
            src="/hero-bg.jpg"
            alt=""
            className="w-full h-full object-cover object-center"
          />
          {/* Dark navy overlay — keeps text readable, blends WV photo into brand color */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, rgba(8,10,26,0.72) 0%, rgba(8,10,26,0.55) 50%, rgba(8,10,26,0.82) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-4 md:px-6 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full border border-white/20 bg-white/5 text-white/80 text-sm mb-8">
              Local technology help for rural West Virginia
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-[3.25rem] font-display font-bold text-white leading-tight mb-6">
              Technology Solutions Built for Rural West Virginia
            </h1>

            <p className="text-white/60 text-base md:text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
              Home technology services, business technology services, and wireless networking
              solutions for homes, small businesses, farms, campgrounds, and cabins.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <Link href="/contact" data-testid="button-hero-request">
                <button
                  className="px-7 py-3 text-white font-semibold rounded-lg transition-colors text-sm"
                  style={{ backgroundColor: "#4169e1" }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#3358d4")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#4169e1")}
                >
                  Request Service
                </button>
              </Link>
              <Link href="/services" data-testid="button-hero-services">
                <button className="px-7 py-3 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold rounded-lg transition-colors text-sm">
                  View Services
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* WHAT LANETECH DOES */}
      <section className="py-20 px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-2">
              What LaneTech Does
            </h2>
            <p className="text-white/50 text-sm md:text-base">
              Focused technology support and networking solutions without the corporate runaround.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {MAIN_SERVICES.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-card border border-white/10 rounded-xl p-6 hover:border-white/20 transition-colors"
                data-testid={`card-service-${service.id}`}
              >
                <h3
                  className="font-mono font-semibold text-base mb-3 leading-snug"
                  style={{ color: "#4169e1" }}
                >
                  {service.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* NEED HELP CTA */}
      <section className="py-16 px-4 md:px-6">
        <div className="max-w-2xl mx-auto bg-card border border-white/10 rounded-2xl px-8 py-12 text-center">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-3">
            Need Help With Technology?
          </h2>
          <p className="text-white/50 text-sm mb-8">
            Submit a service request and LaneTech will reach out to discuss your issue.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link href="/contact">
              <button
                className="px-7 py-3 text-white font-semibold rounded-lg transition-colors text-sm"
                style={{ backgroundColor: "#4169e1" }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#3358d4")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#4169e1")}
                data-testid="button-cta-request"
              >
                Request Service
              </button>
            </Link>
            <Link href="/services">
              <button
                className="px-7 py-3 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold rounded-lg transition-colors text-sm"
                data-testid="button-cta-services"
              >
                View Services
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
