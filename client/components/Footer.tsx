import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Youtube,
} from "lucide-react";
import MTNPayment from "./MTNPayment";
import { useToast } from "@/hooks/use-toast";
import { buildApiUrl } from "@/lib/apiConfig";

const socials = [
  { label: "Facebook", href: "https://www.facebook.com/sypesda", icon: Facebook },
  { label: "YouTube", href: "https://www.youtube.com/@sypeministry5276", icon: Youtube },
  { label: "Instagram", href: "https://www.instagram.com/sype_ministry/", icon: Instagram },
];

const exploreLinks = [
  { label: "About Us", href: "/about" },
  { label: "Membership", href: "/membership" },
  { label: "Departments", href: "/departments" },
  { label: "Projects", href: "/projects" },
  { label: "News", href: "/news" },
  { label: "Devotions", href: "/devotions" },
  { label: "Library", href: "/library" },
  { label: "Videos", href: "/videos" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const { toast } = useToast();

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !email.includes("@")) {
      toast({
        title: "Invalid email",
        description: "Please enter a valid email address",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(buildApiUrl("/api/subscribe"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name: name || undefined, source: "footer" }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Failed to subscribe");

      setIsSubscribed(true);
      setEmail("");
      setName("");
      toast({
        title: "Subscribed successfully!",
        description: "Thank you for subscribing to our newsletter.",
      });
      window.setTimeout(() => setIsSubscribed(false), 5000);
    } catch (error: any) {
      toast({
        title: "Subscription failed",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="relative overflow-hidden bg-[#172b45] text-white">
      <div className="asi-dots pointer-events-none absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-sky/20 blur-3xl" />

      <div className="asi-shell relative py-14 md:py-16">
        {/* Heading + social */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="asi-display text-2xl text-white md:text-[2rem]">
              Equipping Young Professionals for Evangelism
            </h2>
            <p className="asi-body mt-4 max-w-xl text-[0.98rem] text-white/80">
              Seventh-day Adventist Young Professionals united to spread the Gospel
              through talents, professions, and service.
            </p>
          </div>

          <div className="shrink-0">
            <h4 className="mb-3 font-ui text-[0.68rem] font-bold uppercase tracking-[0.24em] text-white/75">
              Find Us At
            </h4>
            <div className="flex items-center gap-2.5">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href === "https://www.linkedin.com/" ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/85 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:bg-accent hover:text-navy"
                  >
                    <Icon size={17} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="my-10 h-px w-full bg-white/15" />

        {/* Columns */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-3">
            <img
              src="/Images/sype-logo.webp"
              alt="SYPE Ministry Logo"
              className="mb-5 h-16 w-auto object-contain md:h-20"
            />
            <p className="max-w-sm text-sm leading-relaxed text-white/80">
              SYPE (Seventh-day Adventist Young Professionals in Evangelism) unites
              alumni and students from Adventist Associations in public universities
              in Kigali and beyond for structured, consistent, impactful evangelism.
            </p>
          </div>

          {/* Explore */}
          <div className="lg:col-span-3">
            <h4 className="mb-4 font-ui text-[0.68rem] font-bold uppercase tracking-[0.24em] text-white/75">
              Explore
            </h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-white/85 transition-colors hover:text-accent"
                  >
                    <ArrowRight
                      size={12}
                      className="text-accent/80 transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-[0.72rem] text-white/65">
              <Link to="/privacy" className="transition-colors hover:text-accent">
                Privacy Policy
              </Link>
              <Link to="/terms" className="transition-colors hover:text-accent">
                Terms &amp; Conditions
              </Link>
              <Link to="/cookies" className="transition-colors hover:text-accent">
                Cookies
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="mb-4 font-ui text-[0.68rem] font-bold uppercase tracking-[0.24em] text-white/75">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-white/85">
              <li>
                <a href="mailto:sypeministry@gmail.com" className="flex items-start gap-2 transition-colors hover:text-accent">
                  <Mail size={15} className="mt-0.5 shrink-0 text-accent" />
                  <span className="whitespace-nowrap">sypeministry@gmail.com</span>
                </a>
              </li>
              <li>
                <a href="tel:+250780430990" className="flex items-center gap-2 transition-colors hover:text-accent">
                  <Phone size={15} className="shrink-0 text-accent" />
                  <span className="whitespace-nowrap">+250 780 430 990</span>
                </a>
              </li>
              <li>
                <a href="tel:+250785073847" className="flex items-center gap-2 transition-colors hover:text-accent">
                  <Phone size={15} className="shrink-0 text-accent" />
                  <span className="whitespace-nowrap">+250 785 073 847</span>
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={15} className="mt-0.5 shrink-0 text-accent" />
                <span>Kigali, Rwanda</span>
              </li>
            </ul>

            <Link
              to="/contact"
              className="mt-4 inline-flex items-center gap-2 rounded border border-white/25 px-3 py-1.5 text-xs font-semibold text-white transition-all duration-300 hover:border-accent hover:bg-accent hover:text-navy"
            >
              Ask SYPE
              <ArrowRight size={13} />
            </Link>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3">
            <h4 className="mb-4 font-ui text-[0.68rem] font-bold uppercase tracking-[0.24em] text-white/75">
              Stay Connected
            </h4>
            <p className="mb-3 text-sm text-white/80">
              Subscribe for updates, news, and spiritual resources.
            </p>

            {isSubscribed ? (
              <div className="rounded border border-accent/50 bg-accent/10 p-4 text-center">
                <div className="flex items-center justify-center gap-2 text-accent">
                  <Check className="h-5 w-5" />
                  <p className="font-ui text-sm font-semibold">Thank you for subscribing!</p>
                </div>
                <p className="mt-1 text-xs text-white/70">
                  You&apos;ll receive our latest updates and resources.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2.5">
                <input
                  type="text"
                  placeholder="Your name (optional)"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded border border-white/25 bg-white/5 px-3.5 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-white/55 focus:border-accent"
                />
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="min-w-0 flex-1 rounded border border-white/25 bg-white/5 px-3.5 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-white/55 focus:border-accent"
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex shrink-0 items-center justify-center gap-1.5 rounded bg-accent px-4 py-2.5 font-ui text-xs font-bold uppercase tracking-wider text-navy transition-colors hover:bg-[#d1b36b] disabled:opacity-60"
                  >
                    <Send className="h-3.5 w-3.5" />
                    {isSubmitting ? "..." : "Join"}
                  </button>
                </div>
              </form>
            )}

            {/* WhatsApp */}
            <a
              href="https://chat.whatsapp.com/DIKintfrZjbARzYMQ1SQbN"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center gap-3 rounded border border-sage/35 bg-sage/15 p-3 transition-all duration-300 hover:border-sage/60 hover:bg-sage/20"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sage text-white">
                <MessageCircle size={17} />
              </span>
              <span>
                <span className="block font-ui text-sm font-semibold text-white">
                  Join Our Training Program
                </span>
                <span className="block text-xs text-white/60">
                  Connect on WhatsApp for training &amp; discussion
                </span>
              </span>
            </a>
          </div>
        </div>

        {/* MTN payment */}
        <div className="mt-10">
          <MTNPayment variant="footer" className="!border-accent/30 !bg-white/5" />
        </div>

        <div className="mt-10 border-t border-white/15 pt-8 text-center">
          <p className="asi-display text-base italic text-white/85 md:text-lg">
            &ldquo;And this gospel shall be preached in all the world...&rdquo;
          </p>
          <p className="mt-2 font-ui text-[0.7rem] font-bold uppercase tracking-[0.24em] text-accent">
            Matthew 24:14
          </p>
        </div>

        <div className="mt-8 border-t border-white/15 pt-6 text-center text-xs text-white/65">
          <span className="font-semibold text-white/85">© 2026 SYPE Ministry.</span> All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
