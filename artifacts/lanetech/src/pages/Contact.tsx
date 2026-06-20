import { motion } from "framer-motion";
import { useState } from "react";
import emailjs from "@emailjs/browser";

const EMAILJS_SERVICE_ID = "service_ng78fuj";
const EMAILJS_TEMPLATE_ID = "template_58s60iq";
const EMAILJS_PUBLIC_KEY = "vQ487ua68jK1CDuQF";

export default function Contact() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    serviceNeeded: "",
    details: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setSending(true);
    setSendError("");

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: `${form.firstName} ${form.lastName}`,
          from_email: form.email,
          phone: form.phone,
          service_needed: form.serviceNeeded,
          message: form.details || "No additional details provided.",
        },
        EMAILJS_PUBLIC_KEY
      );
      setSubmitted(true);
    } catch {
      setSendError("Something went wrong sending your request. Please try again or call us directly.");
    } finally {
      setSending(false);
    }
  };

  const handleReset = () => {
    setForm({ firstName: "", lastName: "", email: "", phone: "", serviceNeeded: "", details: "" });
    setErrors({});
    setSendError("");
    setSubmitted(false);
  };

  const inputClass = (name: string) =>
    `w-full px-4 py-3 text-sm bg-[hsl(228,42%,9%)] border rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 transition-colors ${
      errors[name]
        ? "border-red-500/70 focus:ring-red-500/30"
        : "border-white/10 focus:ring-white/10"
    }`;

  return (
    <div className="pt-16 flex flex-col w-full min-h-screen">
      <section className="py-16 px-4 md:px-6">
        <div className="max-w-xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-2xl md:text-3xl font-display font-bold text-white mb-1">
              Request Service
            </h1>
            <p className="text-white/50 text-sm mb-8">
              Fill out the form below and LaneTech will reach out to discuss your needs.
            </p>

            {submitted ? (
              <div className="bg-card border border-white/10 rounded-xl p-10 text-center">
                <div className="font-semibold text-lg mb-2" style={{ color: "#4169e1" }}>
                  Request Submitted!
                </div>
                <p className="text-white/50 text-sm mb-6">
                  We'll be in touch shortly to discuss your technology needs.
                </p>
                <button
                  onClick={handleReset}
                  className="text-sm hover:underline"
                  style={{ color: "#4169e1" }}
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-card border border-white/10 rounded-xl p-8 space-y-5"
                data-testid="form-contact"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-white/60 mb-2">
                      First Name
                    </label>
                    <input
                      className={inputClass("firstName")}
                      value={form.firstName}
                      onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                      data-testid="input-first-name"
                    />
                    {errors.firstName && (
                      <p className="text-red-400 text-xs mt-1">{errors.firstName}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-white/60 mb-2">
                      Last Name
                    </label>
                    <input
                      className={inputClass("lastName")}
                      value={form.lastName}
                      onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                      data-testid="input-last-name"
                    />
                    {errors.lastName && (
                      <p className="text-red-400 text-xs mt-1">{errors.lastName}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-white/60 mb-2">Email</label>
                  <input
                    type="email"
                    className={inputClass("email")}
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    data-testid="input-email"
                  />
                  {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-xs font-medium text-white/60 mb-2">Phone</label>
                  <input
                    type="tel"
                    className={inputClass("phone")}
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    data-testid="input-phone"
                  />
                  {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label className="block text-xs font-medium text-white/60 mb-2">
                    Service Needed
                  </label>
                  <input
                    className={inputClass("serviceNeeded")}
                    placeholder="e.g. Home Wi-Fi, Business networking, Computer repair..."
                    value={form.serviceNeeded}
                    onChange={(e) => setForm({ ...form, serviceNeeded: e.target.value })}
                    data-testid="input-service-needed"
                  />
                  {errors.serviceNeeded && (
                    <p className="text-red-400 text-xs mt-1">{errors.serviceNeeded}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-white/60 mb-2">
                    Tell us more details
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 text-sm bg-[hsl(228,42%,9%)] border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-white/10 transition-colors resize-none"
                    value={form.details}
                    onChange={(e) => setForm({ ...form, details: e.target.value })}
                    data-testid="textarea-details"
                  />
                </div>

                {sendError && (
                  <p className="text-red-400 text-sm">{sendError}</p>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="w-full px-6 py-3 text-white font-semibold rounded-lg transition-colors text-sm disabled:opacity-60"
                  style={{ backgroundColor: "#4169e1" }}
                  onMouseEnter={(e) => !sending && (e.currentTarget.style.backgroundColor = "#3358d4")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#4169e1")}
                  data-testid="button-submit"
                >
                  {sending ? "Sending..." : "Request Service"}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
