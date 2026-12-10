"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Mail, Phone, MapPin, Clock, CheckCircle2 } from "lucide-react";
import { contactContentData } from "@/data/contact";

const inputClassName =
  "w-full rounded-md border border-[#CCB499]/80 bg-[#FAF6F1]/40 px-3.5 py-2.5 text-xs sm:text-sm text-[#4A413C] placeholder:text-[#4A413C]/45 focus:border-[#191e38] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#191e38]/10 transition-all";

const labelClassName = "block text-xs font-semibold text-[#4A413C] mb-1.5";

export function ContactSection() {
  const { directDetails } = contactContentData;
  const searchParams = useSearchParams();
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  useEffect(() => {
    const product = searchParams.get("product");
    const qty = searchParams.get("qty");
    const rate = searchParams.get("rate");
    if (!product) return;

    const details = [
      `Product: ${product}`,
      qty ? `Quantity: ${qty}` : "",
      rate ? `Quoted Unit Rate: ${rate}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    setFormData((prev) => ({
      ...prev,
      subject: prev.subject || `Trade Quote: ${product}`,
      message: prev.message || details,
    }));
  }, [searchParams]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          form_type: "contact",
          ...formData,
          source_url: window.location.href,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.success) {
        throw new Error(data?.message || "Failed to send message.");
      }
      setSubmitted(true);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Failed to send message."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="w-full bg-white py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Direct Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-[#CCB499] bg-[#FAF6F1] p-6 sm:p-8 space-y-5 shadow-xs">
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#4A413C]">
                {directDetails.heading}
              </h2>

              <div className="space-y-3 text-xs sm:text-sm text-[#4A413C]">
                <a
                  href={`tel:${directDetails.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-3 hover:text-[#714236] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#714236] shrink-0" />
                  <span className="font-semibold">{directDetails.phone}</span>
                </a>

                <a
                  href={`mailto:${directDetails.email}`}
                  className="flex items-center gap-3 hover:text-[#714236] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#714236] shrink-0" />
                  <span>{directDetails.email}</span>
                </a>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#714236] shrink-0 mt-0.5" />
                  <span>{directDetails.hours}</span>
                </div>
              </div>

              <div className="border-t border-[#CCB499]/60 pt-5 space-y-4 text-xs sm:text-sm text-[#4A413C]/85 leading-relaxed">
                {directDetails.locations.map((loc) => (
                  <div key={loc.label} className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#714236] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-[#4A413C]">{loc.label}</p>
                      <p className="text-xs leading-relaxed">{loc.address}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Minimalist Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#CCB499] bg-white p-6 sm:p-8 lg:p-10 shadow-xs">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h3 className="text-xl font-bold text-[#4A413C]">
                    Message Sent!
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4A413C]/80 max-w-md mx-auto leading-relaxed">
                    Thank you,{" "}
                    <span className="font-semibold text-[#4A413C]">
                      {formData.name || "there"}
                    </span>
                    . We have received your message and will reply to{" "}
                    <span className="font-semibold text-[#4A413C]">
                      {formData.email}
                    </span>{" "}
                    as soon as possible.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="rounded-md bg-[#191e38] px-6 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#111528] transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label htmlFor="contact-name" className={labelClassName}>
                        Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        placeholder="Your name"
                        value={formData.name}
                        onChange={handleChange}
                        className={inputClassName}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-company"
                        className={labelClassName}
                      >
                        Company Name
                      </label>
                      <input
                        id="contact-company"
                        name="company"
                        type="text"
                        placeholder="Company or brand"
                        value={formData.company}
                        onChange={handleChange}
                        className={inputClassName}
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className={labelClassName}>
                        Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={handleChange}
                        className={inputClassName}
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className={labelClassName}>
                        Contact Number
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        placeholder="+91"
                        value={formData.phone}
                        onChange={handleChange}
                        className={inputClassName}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className={labelClassName}>
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      placeholder="Diaries, Notebooks, Gifts or General Enquiry"
                      value={formData.subject}
                      onChange={handleChange}
                      className={inputClassName}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className={labelClassName}>
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      placeholder="How can we help you?"
                      value={formData.message}
                      onChange={handleChange}
                      className={inputClassName}
                    />
                  </div>

                  {errorMsg && (
                    <p className="rounded-md border border-red-200 bg-red-50 px-3.5 py-2 text-xs text-red-700">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-md bg-[#191e38] py-3 text-xs sm:text-sm font-semibold uppercase tracking-widest text-white hover:bg-[#111528] disabled:opacity-60 transition-colors shadow-xs cursor-pointer"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
