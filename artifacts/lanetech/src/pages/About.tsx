import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function About() {
  return (
    <div className="pt-24 flex flex-col w-full min-h-screen">
      {/* Header */}
      <section className="bg-primary py-20 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-extrabold text-white mb-6"
          >
            Our Story
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-primary-foreground/80 max-w-2xl mx-auto leading-relaxed"
          >
            Built in the mountains, for the mountains.
          </motion.p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="prose prose-lg md:prose-xl prose-slate max-w-none">
            <p className="lead font-medium text-2xl text-foreground mb-10">
              Lanetech was founded on a simple premise: rural communities deserve the same tier of technological infrastructure and support as big cities.
            </p>
            
            <h3 className="font-display font-bold text-3xl mt-12 mb-6">The Technology Gap</h3>
            <p>
              For years, we watched big telecom and out-of-state IT companies either ignore our region entirely or offer subpar, overpriced services. They didn't understand the geography, they didn't understand the people, and they certainly didn't show up when things broke.
            </p>
            <p>
              West Virginia is rugged. Our terrain makes infrastructure difficult. But that shouldn't mean our homes, farms, local governments, and small businesses are left behind in the digital age. 
            </p>

            <h3 className="font-display font-bold text-3xl mt-12 mb-6">Our Mission</h3>
            <p>
              We bridge the gap. By combining enterprise-grade technology expertise with Appalachian grit and work ethic, we deliver reliable solutions that actually work. 
            </p>
            <p>
              We believe in honest pricing, firm handshakes, and doing the job right the first time. We don't just sell equipment; we build lasting partnerships with the community. When a storm knocks out a vital connection on a farm or a local clinic's server goes down, we are the ones who answer the call.
            </p>

            <div className="bg-slate-50 border-l-4 border-accent p-8 my-12 rounded-r-2xl shadow-sm">
              <p className="text-xl font-medium italic m-0 text-slate-700">
                "We measure our success not just by the megabits we deliver, but by the businesses we help thrive and the communities we help connect."
              </p>
            </div>

            <h3 className="font-display font-bold text-3xl mt-12 mb-6">Who We Serve</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 list-none pl-0">
              <li className="flex items-center gap-3 bg-white p-4 rounded-xl border shadow-sm m-0">
                <div className="w-3 h-3 rounded-full bg-primary flex-shrink-0"></div>
                <span className="font-semibold">Local Small Businesses</span>
              </li>
              <li className="flex items-center gap-3 bg-white p-4 rounded-xl border shadow-sm m-0">
                <div className="w-3 h-3 rounded-full bg-primary flex-shrink-0"></div>
                <span className="font-semibold">Farms & Agriculture</span>
              </li>
              <li className="flex items-center gap-3 bg-white p-4 rounded-xl border shadow-sm m-0">
                <div className="w-3 h-3 rounded-full bg-primary flex-shrink-0"></div>
                <span className="font-semibold">County Governments</span>
              </li>
              <li className="flex items-center gap-3 bg-white p-4 rounded-xl border shadow-sm m-0">
                <div className="w-3 h-3 rounded-full bg-primary flex-shrink-0"></div>
                <span className="font-semibold">Residential Homes</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Bottom */}
      <section className="mt-auto py-20 bg-slate-100 text-center border-t">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
            Ready to work with a local partner?
          </h2>
          <Link href="/contact">
            <Button size="lg" className="rounded-full font-bold text-lg px-10 shadow-lg">
              Get in Touch
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
