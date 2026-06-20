import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="pt-16 flex flex-col w-full min-h-screen">
      <section className="py-16 px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-2xl md:text-3xl font-display font-bold text-white mb-1">
              About LaneTech
            </h1>
            <p className="text-white/50 text-sm md:text-base mb-10">
              Local expertise and honest service.
            </p>

            <div className="space-y-6 text-white/70 text-sm md:text-base leading-relaxed">
              <p>
                LaneTech was founded to bring professional technology services to the homes, small
                businesses, farms, campgrounds, and cabins of rural West Virginia.
              </p>

              <p>
                After earning a B.S. in Electronic Engineering, LaneTech's founder spent years
                working in both the commercial and defense sectors as an RF engineer and software
                developer. That experience included designing and optimizing cellular networks,
                troubleshooting complex communications systems, developing software applications,
                and working with wireless technologies at a large scale.
              </p>

              <p>
                Today, that same engineering mindset is applied to solving everyday technology
                challenges for local customers. Whether it's improving Wi-Fi coverage,
                troubleshooting network problems, connecting multiple buildings, setting up new
                equipment, or helping a small business with its technology needs, the goal is
                always the same: provide reliable solutions, honest recommendations, and quality
                service.
              </p>

              <p>
                At LaneTech, you're not calling a distant help desk or a large corporate IT
                company. You're working directly with a local technology professional who
                understands the unique challenges of rural West Virginia and takes pride in helping
                the community stay connected.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
