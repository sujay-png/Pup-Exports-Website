"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronRight, Mail, Phone, CheckCircle2 } from "lucide-react";
import { bespokeContentData } from "@/data/request-a-bespoke";

const inputClassName =
  "w-full rounded-md border border-[#CCB499]/80 bg-[#FAF6F1]/40 px-3.5 py-2.5 text-xs sm:text-sm text-[#4A413C] placeholder:text-[#4A413C]/45 focus:border-[#191e38] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#191e38]/10 transition-all";

const labelClassName =
  "block text-xs font-semibold text-[#4A413C] mb-1.5";

export function BespokeEnquirySection() {
  const {
    breadcrumbs,
    eyebrow,
    title,
    intro,
    email,
    phone,
    image,
    imageAlt,
    materialOptions,
    brandingOptions,
    quantityOptions,
  } = bespokeContentData;

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    companyName: "",
    emailId: "",
    contactNumber: "",
    requiredProduct: "",
    dimensions: "",
    colour: "",
    materialType: materialOptions[0],
    branding: brandingOptions[0],
    quantity: quantityOptions[0],
    additionalBranding: "",
    requiredDate: "",
    pincode: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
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
          form_type: "bespoke",
          name: formData.name,
          company: formData.companyName,
          email: formData.emailId,
          phone: formData.contactNumber,
          required_product: formData.requiredProduct,
          dimensions: formData.dimensions,
          colour: formData.colour,
          material_type: formData.materialType,
          branding: formData.branding,
          quantity: formData.quantity,
          additional_branding: formData.additionalBranding,
          required_date: formData.requiredDate,
          pincode: formData.pincode,
          source_url: window.location.href,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.success) {
        throw new Error(data?.message || "Failed to submit enquiry.");
      }
      setSubmitted(true);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Failed to submit enquiry."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="w-full bg-[#FAF6F1]">
      {/* Top Centered Breadcrumb Bar */}
      <div className="w-full bg-white border-b border-[#CCB499]/50 py-3 px-4">
        <nav
          aria-label="Breadcrumb"
          className="max-w-7xl mx-auto flex items-center justify-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-[#4A413C]/70"
        >
          {breadcrumbs.map((crumb, idx) => {
            const isLast = idx === breadcrumbs.length - 1;
            return (
              <React.Fragment key={crumb.label}>
                {idx > 0 && (
                  <ChevronRight className="w-3 h-3 text-[#CCB499] shrink-0" />
                )}
                {crumb.href && !isLast ? (
                  <Link
                    href={crumb.href}
                    className="hover:text-[#714236] transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#4A413C] font-bold">{crumb.label}</span>
                )}
              </React.Fragment>
            );
          })}
        </nav>
      </div>

      {/* Main Minimalist Split Layout: Left Editorial Image & Contact + Right Clean Form */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div className="space-y-3">
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#714236]">
                {eyebrow}
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-navy-900 leading-[1.12]">
                {title}
              </h1>
              <p className="text-xs sm:text-sm text-[#4A413C]/85 leading-relaxed">
                {intro}
              </p>
            </div>

            {/* Clean Framed Craftsmanship Image */}
            <div className="overflow-hidden rounded-xl border border-[#CCB499] bg-white shadow-xs">
              <img
                src={image}
                alt={imageAlt}
                className="w-full h-60 sm:h-72 object-cover"
              />
            </div>

            {/* Minimal Direct Contact Card */}
            <div className="rounded-lg border border-[#CCB499]/80 bg-white p-5 space-y-2.5 shadow-xs">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#714236]">
                Direct Enquiry Desk
              </p>
              <div className="space-y-2 text-xs sm:text-sm text-[#4A413C]">
                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-2.5 hover:text-[#714236] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#714236] shrink-0" />
                  <span>{email}</span>
                </a>
                <a
                  href="tel:+917410010007"
                  className="flex items-center gap-2.5 hover:text-[#714236] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#714236] shrink-0" />
                  <span className="font-semibold">{phone}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Minimalist Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#CCB499] bg-white p-6 sm:p-8 lg:p-10 shadow-xs">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h2 className="text-xl sm:text-2xl font-bold text-[#4A413C]">
                    Thank you, {formData.name || "there"}!
                  </h2>
                  <p className="text-xs sm:text-sm text-[#4A413C]/80 max-w-md mx-auto leading-relaxed">
                    Your bespoke enquiry for{" "}
                    <span className="font-semibold text-[#4A413C]">
                      {formData.requiredProduct || "custom products"}
                    </span>{" "}
                    has been received. Our team will reach out to{" "}
                    <span className="font-semibold text-[#4A413C]">
                      {formData.emailId}
                    </span>{" "}
                    shortly.
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="rounded-md bg-[#191e38] px-6 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#111528] transition-colors cursor-pointer"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    {/* Name */}
                    <div>
                      <label htmlFor="name" className={labelClassName}>
                        Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        placeholder="Name"
                        value={formData.name}
                        onChange={handleChange}
                        className={inputClassName}
                      />
                    </div>

                    {/* Company Name */}
                    <div>
                      <label htmlFor="companyName" className={labelClassName}>
                        Company Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="companyName"
                        name="companyName"
                        type="text"
                        required
                        placeholder="Brand"
                        value={formData.companyName}
                        onChange={handleChange}
                        className={inputClassName}
                      />
                    </div>

                    {/* Email Id */}
                    <div>
                      <label htmlFor="emailId" className={labelClassName}>
                        Email Id <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="emailId"
                        name="emailId"
                        type="email"
                        required
                        placeholder="Email"
                        value={formData.emailId}
                        onChange={handleChange}
                        className={inputClassName}
                      />
                    </div>

                    {/* Contact Number */}
                    <div>
                      <label htmlFor="contactNumber" className={labelClassName}>
                        Contact Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="contactNumber"
                        name="contactNumber"
                        type="tel"
                        required
                        placeholder="+91"
                        value={formData.contactNumber}
                        onChange={handleChange}
                        className={inputClassName}
                      />
                    </div>

                    {/* Required Product */}
                    <div>
                      <label
                        htmlFor="requiredProduct"
                        className={labelClassName}
                      >
                        Required Product <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="requiredProduct"
                        name="requiredProduct"
                        type="text"
                        required
                        placeholder="Diaries, Notebooks, Gifts...."
                        value={formData.requiredProduct}
                        onChange={handleChange}
                        className={inputClassName}
                      />
                    </div>

                    {/* Dimensions */}
                    <div>
                      <label htmlFor="dimensions" className={labelClassName}>
                        Dimensions
                      </label>
                      <input
                        id="dimensions"
                        name="dimensions"
                        type="text"
                        placeholder="e.g. A5, A4, Pocket"
                        value={formData.dimensions}
                        onChange={handleChange}
                        className={inputClassName}
                      />
                    </div>

                    {/* Colour */}
                    <div>
                      <label htmlFor="colour" className={labelClassName}>
                        Colour
                      </label>
                      <input
                        id="colour"
                        name="colour"
                        type="text"
                        placeholder="Colour"
                        value={formData.colour}
                        onChange={handleChange}
                        className={inputClassName}
                      />
                    </div>

                    {/* Material Type */}
                    <div>
                      <label htmlFor="materialType" className={labelClassName}>
                        Material Type <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="materialType"
                        name="materialType"
                        required
                        value={formData.materialType}
                        onChange={handleChange}
                        className={inputClassName}
                      >
                        {materialOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Branding */}
                    <div>
                      <label htmlFor="branding" className={labelClassName}>
                        Branding <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="branding"
                        name="branding"
                        required
                        value={formData.branding}
                        onChange={handleChange}
                        className={inputClassName}
                      >
                        {brandingOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Quantity */}
                    <div>
                      <label htmlFor="quantity" className={labelClassName}>
                        Quantity <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="quantity"
                        name="quantity"
                        required
                        value={formData.quantity}
                        onChange={handleChange}
                        className={inputClassName}
                      >
                        {quantityOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Additional Branding Required */}
                  <div>
                    <label
                      htmlFor="additionalBranding"
                      className={labelClassName}
                    >
                      Additional Branding Required{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="additionalBranding"
                      name="additionalBranding"
                      rows={4}
                      required
                      placeholder="Message"
                      value={formData.additionalBranding}
                      onChange={handleChange}
                      className={inputClassName}
                    />
                  </div>

                  {/* Required Date & Delivery Address Pincode */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label htmlFor="requiredDate" className={labelClassName}>
                        Required Date <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="requiredDate"
                        name="requiredDate"
                        type="date"
                        required
                        value={formData.requiredDate}
                        onChange={handleChange}
                        className={inputClassName}
                      />
                    </div>

                    <div>
                      <label htmlFor="pincode" className={labelClassName}>
                        Delivery Address Pincode{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="pincode"
                        name="pincode"
                        type="text"
                        required
                        placeholder="e.g. 422010"
                        value={formData.pincode}
                        onChange={handleChange}
                        className={inputClassName}
                      />
                    </div>
                  </div>

                  {errorMsg && (
                    <p className="rounded-md border border-red-200 bg-red-50 px-3.5 py-2 text-xs text-red-700">
                      {errorMsg}
                    </p>
                  )}

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full rounded-md bg-[#191e38] py-3 text-xs sm:text-sm font-semibold uppercase tracking-widest text-white hover:bg-[#111528] disabled:opacity-60 transition-colors shadow-xs cursor-pointer"
                    >
                      {isSubmitting ? "Submitting..." : "Submit"}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BespokeEnquirySection;
