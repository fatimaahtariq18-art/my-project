"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success">("idle");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("success");
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-border bg-surface p-8 text-center">
        <p className="text-lg font-semibold">Thank you for reaching out!</p>
        <p className="mt-2 text-muted">
          We&apos;ll get back to you within 1–2 business days.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="name" className="mb-2 block text-sm font-medium">
          Name <span>*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="Enter Your Name"
          required
          className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
        />
      </div>
      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium">
          Email <span>*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
           placeholder="Enter Your Email"
          className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
        />
      </div>
      <div>
        <label htmlFor="number" className="mb-2 block text-sm font-medium">
          Phone Number <span>*</span>
        </label>
        <input
          id="number"
          name="number"
          type="tel"
          required placeholder="Enter Phone Number"
          className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
        />
      </div>
      <div>
        <label htmlFor="projectdetail" className="mb-2 block text-sm font-medium">
          Project Details <span className="text-red-500">*</span>
        </label>
        <textarea
          id="projectdetail"
          name="projectdetail"
          rows={5}
          required
          className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
        />
      </div>
      <div>
  <label className="mb-4 block text-sm font-medium">
    Services you're looking for <span>*</span>
  </label>

  <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
    {services.map((service) => (
      <label
        key={service}
        className="flex items-center gap-3 text-sm"
      >
        <input
          type="checkbox"
          name="services"
          value={service}
          className="h-4 w-4 rounded border-border text-accent focus:ring-accent"
        />
        <span>{service}</span>
      </label>
    ))}
  </div>
</div>
      <Button type="submit" size="lg" className="w-full sm:max-w-[30rem]" >
        Send Message
      </Button>
    </form>
  );
}
const services = [
  "Mobile Development",
  "Web Development",
  "Custom Softwares",
  "SEO & E-Commerce",
  "SaaS Development",
  "Others"
];