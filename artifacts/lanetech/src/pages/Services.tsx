import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { SERVICES } from "@/lib/constants";
import * as Icons from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Services() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="pt-24 pb-16 flex flex-col w-full min-h-screen">
      {/* Page Header */}
      <section className="bg-slate-50 py-16 md:py-24 border-b">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-display font-extrabold text-foreground mb-6">
              Our <span className="text-primary">Services</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Comprehensive technology solutions tailored for the unique challenges of rural West Virginia. From homes and farms to local government and commercial operations.
            </p>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12"
          >
            {SERVICES.map((service) => {
              const Icon = Icons[service.icon as keyof typeof Icons] as React.ElementType;
              return (
                <motion.div 
                  key={service.id} 
                  variants={itemVariants}
                  className="bg-white rounded-3xl p-8 md:p-10 border shadow-sm hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-8">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-4">
                    {service.title}
                  </h2>
                  <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                    {service.content}
                  </p>
                  
                  <div className="flex items-center gap-4 pt-6 border-t">
                    <Link href={`/contact?service=${service.id}`}>
                      <Button className="rounded-full font-bold">
                        Request this Service
                      </Button>
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* CTA Bottom */}
      <section className="mt-auto py-20 bg-slate-900 text-center">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
            Don't see exactly what you need?
          </h2>
          <p className="text-slate-300 text-lg mb-10">
            We handle a wide variety of custom technology deployments. Give us a call or send a message to discuss your specific situation.
          </p>
          <Link href="/contact">
            <Button size="lg" className="rounded-full font-bold text-lg px-8 bg-accent hover:bg-accent/90 text-slate-900">
              Contact Us Today
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
