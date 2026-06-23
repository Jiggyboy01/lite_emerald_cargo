"use client";

import { useState } from "react";
import { Send, CheckCircle, AlertCircle } from "lucide-react";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;

    if (publicKey && serviceId && templateId) {
      try {
        const emailjs = await import("@emailjs/browser");
        await emailjs.default.send(
          serviceId,
          templateId,
          {
            from_name: form.name,
            from_email: form.email,
            from_phone: form.phone,
            message: form.message,
          },
          publicKey
        );
        setStatus("success");
        setForm({ name: "", email: "", phone: "", message: "" });
      } catch {
        setStatus("error");
        setErrorMsg("Failed to send. Please try again.");
      }
    } else {
      const subject = encodeURIComponent("Lite Emerald Cargo Inquiry");
      const body = encodeURIComponent(
        `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\nMessage:\n${form.message}`
      );
      window.location.href = `mailto:emeraldbizng@gmail.com?subject=${subject}&body=${body}`;
      setStatus("success");
      setForm({ name: "", email: "", phone: "", message: "" });
    }
  };

  return (
    <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <h2 className="text-center text-3xl font-bold text-emerald sm:text-4xl">
          Contact Us
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-gray-600">
          Get in touch for a personalized quote or any questions.
        </p>

        <form onSubmit={handleSubmit} className="mt-10 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm focus:border-emerald focus:outline-none focus:ring-2 focus:ring-emerald/30"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm focus:border-emerald focus:outline-none focus:ring-2 focus:ring-emerald/30"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Phone
            </label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm focus:border-emerald focus:outline-none focus:ring-2 focus:ring-emerald/30"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Message
            </label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              rows={4}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm focus:border-emerald focus:outline-none focus:ring-2 focus:ring-emerald/30"
            />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald px-6 py-3 font-semibold text-white transition-transform hover:bg-emerald-light disabled:opacity-60"
          >
            {status === "sending" ? (
              "Sending..."
            ) : (
              <>
                Send Message
                <Send size={18} />
              </>
            )}
          </button>

          {status === "success" && (
            <div className="flex items-center justify-center gap-2 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
              <CheckCircle size={18} />
              Message sent successfully!
            </div>
          )}

          {status === "error" && (
            <div className="flex items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              <AlertCircle size={18} />
              {errorMsg}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
