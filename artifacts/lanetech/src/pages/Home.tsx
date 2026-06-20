import { Link } from "wouter";
import { motion } from "framer-motion";
import { useState } from "react";
import { MAIN_SERVICES } from "@/lib/constants";

function HeroForm() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    serviceNeeded: "",
    details: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.firstName.trim()) e.firstName = "Required";
    if (!form.lastName.trim()) e.lastName = "Required";
    if (!form.email.trim()) e.email = "Required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Invalid email";
    if (!form.phone.trim()) e.phone = "Required";
    if (!form.serviceNeeded.trim()) e.serviceNeeded = "Required";
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({ firstName: "", lastName: "", email: "", phone: "", serviceNeeded: "", details: "" });
    setErrors({});
    setSubmitted(false);
  };

  const fieldClass = (name: string) =>
    `w-full px-3 py-2 text-sm text-gray-800 bg-white border rounded focus:outline-none focus:ring-1 focus:ring-blue-400 ${
      errors[name] ? "border-red-400" : "border-gray-300"
    }`;

  return (
    <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-sm">
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Web Form</p>
      {submitted ? (
        <div className="py-6 text-center">
          <div className="text-green-600 font-semibold text-lg mb-2">Request Submitted!</div>
          <p className="text-gray-500 text-sm mb-4">
            We'll reach out to discuss your needs shortly.
          </p>
          <button
            onClick={handleReset}
            className="text-sm text-blue-500 hover:underline"
          >
            Submit another request
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3" data-testid="form-hero">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">First Name</label>
            <input
              className={fieldClass("firstName")}
              value={form.firstName}
              onChange={(e) => setForm({ ...form, firstName: e.target.value })}
              data-testid="input-first-name"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Last Name</label>
            <input
              className={fieldClass("lastName")}
              value={form.lastName}
              onChange={(e) => setForm({ ...form, lastName: e.target.value })}
              data-testid="input-last-name"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Email</label>
            <input
              type="email"
              className={fieldClass("email")}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              data-testid="input-email"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Phone</label>
            <input
              type="tel"
              className={fieldClass("phone")}
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              data-testid="input-phone"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Service needed</label>
            <input
              className={fieldClass("serviceNeeded")}
              value={form.serviceNeeded}
              onChange={(e) => setForm({ ...form, serviceNeeded: e.target.value })}
              data-testid="input-service-needed"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Tell us more details</label>
            <textarea
              rows={3}
              className="w-full px-3 py-2 text-sm text-gray-800 bg-white border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-400 resize-none"
              value={form.details}
              onChange={(e) => setForm({ ...form, details: e.target.value })}
              data-testid="textarea-details"
            />
          </div>
          <div className="flex justify-end gap-4 pt-1">
            <button
              type="submit"
              className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
              data-testid="button-submit"
            >
              Submit
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors"
              data-testid="button-reset"
            >
              Reset
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 80% 50% at 50% -20%, hsl(222,60%,18%) 0%, hsl(228,45%,7%) 70%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-6 py-20 w-full">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="flex-1 text-left"
            >
              <div className="inline-flex items-center px-4 py-2 rounded-full border border-white/20 bg-white/5 text-white/80 text-sm mb-8">
                Local technology help for rural West Virginia
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-[3.25rem] font-display font-bold text-white leading-tight mb-6">
                Technology Solutions Built for Rural West Virginia
              </h1>

              <p className="text-white/60 text-base md:text-lg leading-relaxed mb-10 max-w-lg">
                Home technology services, business technology services, and wireless networking solutions for homes, small businesses, farms, campgrounds, and cabins.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/contact" data-testid="button-hero-request">
                  <button className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors text-sm">
                    Request Service
                  </button>
                </Link>
                <Link href="/services" data-testid="button-hero-services">
                  <button className="px-6 py-3 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold rounded-lg transition-colors text-sm">
                    View Services
                  </button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="flex-shrink-0 w-full lg:w-auto"
            >
              <HeroForm />
            </motion.div>
          </div>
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
                className="bg-card border border-card-border rounded-xl p-6 hover:border-blue-500/30 transition-colors"
                data-testid={`card-service-${service.id}`}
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

      {/* NEED HELP CTA */}
      <section className="py-16 px-4 md:px-6">
        <div className="max-w-2xl mx-auto bg-card border border-card-border rounded-2xl px-8 py-12 text-center">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-3">
            Need Help With Technology?
          </h2>
          <p className="text-white/50 text-sm mb-8">
            Submit a service request and LaneTech will reach out to discuss your issue.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link href="/contact">
              <button className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors text-sm" data-testid="button-cta-request">
                Request Service
              </button>
            </Link>
            <Link href="/services">
              <button className="px-6 py-3 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold rounded-lg transition-colors text-sm" data-testid="button-cta-services">
                View Services
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
