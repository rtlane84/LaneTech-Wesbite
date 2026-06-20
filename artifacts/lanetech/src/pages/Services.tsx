import { Link } from "wouter";
import { motion } from "framer-motion";
import { WIRELESS_SERVICES } from "@/lib/constants";

export default function Services() {
  return (
    <div className="pt-16 flex flex-col w-full min-h-screen">
      {/* Home & Business Technology Services */}
      <section className="py-16 px-4 md:px-6 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-2xl md:text-3xl font-display font-bold text-white mb-2">
              Home & Business Technology Services
            </h1>
            <p className="text-white/50 text-sm md:text-base mb-8">
              Hands-on technology support for homes and small businesses across rural West Virginia.
            </p>

            <div className="bg-card border border-card-border rounded-xl p-6 max-w-2xl">
              <h3 className="font-mono text-blue-400 font-semibold text-base mb-3">
                What's Included
              </h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Computer troubleshooting, new computer setup, upgrades, remote support,
                technology consulting, process automation, and general technology support.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Wireless Networking Solutions */}
      <section className="py-16 px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-10"
          >
            <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-2">
              Wireless Networking Solutions
            </h2>
            <p className="text-white/50 text-sm md:text-base">
              Wi-Fi and network support for homes, businesses, and rural properties.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {WIRELESS_SERVICES.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.07 }}
                className="bg-card border border-card-border rounded-xl p-6 hover:border-blue-500/30 transition-colors"
                data-testid={`card-wireless-${service.id}`}
              >
                <h3 className="font-mono text-blue-400 font-semibold text-base mb-3 leading-snug">
                  {service.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 md:px-6 mt-auto">
        <div className="max-w-6xl mx-auto">
          <div className="bg-card border border-card-border rounded-2xl px-8 py-10 text-center">
            <h2 className="text-xl md:text-2xl font-display font-bold text-white mb-2">
              Need Help With Technology?
            </h2>
            <p className="text-white/50 text-sm mb-6">
              Submit a service request and LaneTech will reach out to discuss your issue.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <Link href="/contact">
                <button className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors text-sm" data-testid="button-services-cta">
                  Request Service
                </button>
              </Link>
              <Link href="/">
                <button className="px-6 py-3 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold rounded-lg transition-colors text-sm">
                  View Services
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
