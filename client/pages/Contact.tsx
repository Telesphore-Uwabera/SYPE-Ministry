import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { StripSection, SectionIntro } from "@/components/AsiSection";
import Reveal from "@/components/Reveal";
import { Mail, Phone, Youtube, MapPin, Send, MessageCircle, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { buildApiUrl } from "@/lib/apiConfig";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const response = await fetch(buildApiUrl("/api/contact"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to send message");
      }

      setSubmitStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });

      // Reset success message after 5 seconds
      setTimeout(() => setSubmitStatus("idle"), 5000);
    } catch (error: any) {
      console.error("Error submitting contact form:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      content: "sypeministry@gmail.com",
      link: "mailto:sypeministry@gmail.com",
      description: "Send us an email anytime",
    },
    {
      icon: Phone,
      title: "Phone",
      content: "+250 780430990/785073847",
      link: "tel:+250780430990",
      description: "Call or WhatsApp us",
    },
    {
      icon: Youtube,
      title: "YouTube",
      content: "@sypeministry5276",
      link: "https://www.youtube.com/@sypeministry5276",
      description: "Subscribe to our channel",
    },
    {
      icon: MapPin,
      title: "Location",
      content: "Kigali, Rwanda",
      link: null,
      description: "Based in Rwanda",
    },
    {
      icon: MessageCircle,
      title: "WhatsApp Training",
      content: "Join our training group",
      link: "https://chat.whatsapp.com/DIKintfrZjbARzYMQ1SQbN",
      description: "Connect with members on WhatsApp",
    },
  ];

  const inputClass =
    "mt-1.5 h-11 w-full rounded-sm border border-[#ddd8cf] bg-[#fbfaf8] px-3.5 text-sm text-navy outline-none transition-colors placeholder:text-slate-500 focus:border-primary focus:ring-2 focus:ring-primary/15";

  return (
    <Layout>
      <div id="contact" className="scroll-mt-20">
        <PageHero
          title="Get In Touch"
          description="Have questions or want to connect with SYPE Ministry? Reach out to us via email, phone, or through our social media channels."
        />

        {/* Contact channels — parchment strip */}
        <StripSection label="Reach Us" tone="ivory">
          <SectionIntro
            title="Ways to Reach Us"
          />

          <div className="mt-9 grid auto-rows-fr grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-5">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              const inner = (
                <div className="asi-panel flex h-full flex-col p-4 sm:p-5">
                  <div className="mb-3 flex flex-col items-start gap-2 sm:mb-4 sm:flex-row sm:items-center sm:gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-accent group-hover:text-navy sm:h-11 sm:w-11">
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.7} />
                    </span>
                    <h3 className="font-ui text-[0.82rem] font-bold leading-tight text-navy sm:text-base">
                      {info.title}
                    </h3>
                  </div>
                  <p className="hidden text-xs leading-relaxed text-slate-600 sm:block">
                    {info.description}
                  </p>
                  <p className="mt-auto break-words pt-1 font-ui text-[0.76rem] font-semibold leading-snug text-primary sm:pt-2 sm:text-sm">
                    {info.content}
                  </p>
                </div>
              );

              return (
                <Reveal
                  key={info.title}
                  direction="up"
                  delay={Math.min(index, 4) * 0.07}
                  className={`h-full ${index === 4 ? "col-span-2 sm:col-span-1" : ""}`}
                >
                  {info.link ? (
                    <a
                      href={info.link}
                      target={info.link.startsWith("http") ? "_blank" : undefined}
                      rel={info.link.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="group block h-full"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="group block h-full">{inner}</div>
                  )}
                </Reveal>
              );
            })}
          </div>
        </StripSection>

        {/* Form + info — white, two-column with navy side panel */}
        <StripSection label="Write to Us" tone="white">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Contact Form */}
            <Reveal direction="right" className="lg:col-span-7">
              <div className="rounded-sm border border-[#e7e0d4] bg-white p-6 md:p-8">
                <div className="mb-6 flex items-start gap-3">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Send className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <div>
                    <h2 className="asi-display text-2xl">Send Us a Message</h2>
                    <p className="mt-1 text-sm text-slate-600">
                      Fill out the form below and we&apos;ll get back to you as soon as possible.
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="font-ui text-[0.78rem] font-semibold text-navy">
                        Name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="font-ui text-[0.78rem] font-semibold text-navy">
                        Email *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your.email@example.com"
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="subject" className="font-ui text-[0.78rem] font-semibold text-navy">
                      Subject *
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="What is this regarding?"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="font-ui text-[0.78rem] font-semibold text-navy">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us how we can help you..."
                      rows={6}
                      className="mt-1.5 w-full rounded-sm border border-[#ddd8cf] bg-[#fbfaf8] px-3.5 py-3 text-sm text-navy outline-none transition-colors placeholder:text-slate-500 focus:border-primary focus:ring-2 focus:ring-primary/15"
                    />
                  </div>
                  {submitStatus === "success" && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-sm border border-sage/40 bg-sage/10 p-3 text-sm text-[#1f4d3d]"
                    >
                      Thank you! Your message has been sent. We&apos;ll get back to you soon.
                    </motion.div>
                  )}
                  {submitStatus === "error" && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-sm border border-red-300 bg-red-50 p-3 text-sm text-red-800"
                    >
                      Something went wrong. Please try again or contact us directly.
                    </motion.div>
                  )}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="asi-gold-btn w-full disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="h-4 w-4 rounded-full border-2 border-navy border-t-transparent"
                        />
                        Sending...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="h-4 w-4" />
                        Send Message
                      </span>
                    )}
                  </button>
                </form>
              </div>
            </Reveal>

            {/* Additional Info — navy side panel */}
            <Reveal direction="left" delay={0.1} className="lg:col-span-5">
              <div className="relative flex h-full flex-col overflow-hidden rounded-sm bg-[#172b45] p-6 text-white md:p-8">
                <div className="asi-dots pointer-events-none absolute inset-0 opacity-40" />
                <div className="relative">
                  <h2 className="asi-display whitespace-nowrap text-[clamp(0.95rem,4.6vw,1.5rem)] leading-tight !text-white">
                    We&apos;d Love to Hear From You
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-white/85">
                    Whether you&apos;re interested in joining the ministry, have questions about our
                    programs, or want to support our evangelism efforts, we&apos;re here to help.
                  </p>

                  <div className="mt-7 space-y-5">
                    <div className="flex gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-accent">
                        <Mail className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-ui text-sm font-bold text-white">Response Time</h3>
                        <p className="mt-1 text-sm leading-relaxed text-white/80">
                          We typically respond to emails and messages within 24-48 hours. For urgent
                          matters, please call us directly.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-accent">
                        <Phone className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-ui text-sm font-bold text-white">Office Hours</h3>
                        <p className="mt-1 text-sm leading-relaxed text-white/80">
                          Our team is available Monday through Friday, 9:00 AM - 5:00 PM (Rwanda
                          Time). You can also reach us through WhatsApp at any time.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-7 border-t border-white/15 pt-6">
                    <h3 className="mb-3 font-ui text-[0.7rem] font-bold uppercase tracking-[0.22em] text-white/75">
                      Quick Actions
                    </h3>
                    <div className="grid grid-cols-3 gap-2">
                      <Link
                        to="/membership"
                        className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded border border-white/25 px-2 py-2 text-[0.68rem] font-semibold text-white transition-colors hover:border-accent hover:bg-accent hover:text-navy sm:px-3 sm:text-xs"
                      >
                        Join Ministry
                        <ArrowRight size={13} className="hidden shrink-0 sm:block" />
                      </Link>
                      <Link
                        to="/donations"
                        className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded border border-white/25 px-2 py-2 text-[0.68rem] font-semibold text-white transition-colors hover:border-accent hover:bg-accent hover:text-navy sm:px-3 sm:text-xs"
                      >
                        Support Us
                        <ArrowRight size={13} className="hidden shrink-0 sm:block" />
                      </Link>
                      <Link
                        to="/faqs"
                        className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded border border-white/25 px-2 py-2 text-[0.68rem] font-semibold text-white transition-colors hover:border-accent hover:bg-accent hover:text-navy sm:px-3 sm:text-xs"
                      >
                        View FAQs
                        <ArrowRight size={13} className="hidden shrink-0 sm:block" />
                      </Link>
                    </div>
                    <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                      <a href="mailto:sypeministry@gmail.com" className="asi-gold-btn !py-2.5 !text-[0.72rem]">
                        <Mail className="h-4 w-4" />
                        Email Us
                      </a>
                      <a href="tel:+250780430990" className="asi-outline-btn !py-2.5 !text-[0.72rem]">
                        <Phone className="h-4 w-4" />
                        Call Us
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </StripSection>
      </div>
    </Layout>
  );
}
