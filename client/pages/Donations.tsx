import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { StripSection, SectionIntro, CtaBand, WhatsAppTrainingCard } from "@/components/AsiSection";
import Reveal from "@/components/Reveal";
import {
  Heart,
  Globe,
  DollarSign,
  Target,
  Users,
  Zap,
  Mail,
  Phone,
  ArrowRight,
  Share2,
  Clapperboard,
  Layers,
} from "lucide-react";
import DonationForm from "@/components/DonationForm";

export default function Donations() {
  const [showForm, setShowForm] = useState(false);

  const donationOptions = [
    {
      title: "One-Time Donation",
      description: "Make a single gift to support immediate ministry needs",
      icon: DollarSign,
    },
    {
      title: "Monthly Support",
      description:
        "Become a sustaining partner with recurring monthly contributions",
      icon: Heart,
    },
    {
      title: "Project-Based Giving",
      description:
        "Support specific evangelical projects that align with your passion",
      icon: Target,
    },
  ];

  const impacts = [
    {
      amount: "1000 RWF",
      description: "Produces a quality poster for social media sharing",
      icon: Share2,
    },
    {
      amount: "5000 RWF",
      description:
        "Helps produce a short video for YouTube and Facebook distribution",
      icon: Clapperboard,
    },
    {
      amount: "20000 RWF",
      description:
        "Supports a complete evangelistic materials production cycle",
      icon: Layers,
    },
    {
      amount: "100000+ RWF",
      description:
        "Funds a major evangelical project reaching thousands with Gospel",
      icon: Globe,
    },
  ];

  const reasons = [
    {
      icon: Globe,
      title: "Reach More People",
      description: "Produce quality content for digital and traditional platforms",
    },
    {
      icon: Zap,
      title: "Sustain Operations",
      description: "Fund ongoing administrative and project coordination costs",
    },
    {
      icon: Users,
      title: "Equip Members",
      description: "Support training programs and member development initiatives",
    },
    {
      icon: Heart,
      title: "Expand Impact",
      description: "Scale up projects to reach communities beyond Kigali",
    },
  ];

  return (
    <Layout>
      <PageHero
        title="Support the Mission"
        description="Your financial partnership enables SYPE Ministry to produce impactful evangelical content and reach thousands with the Gospel."
      />

      {/* Why Give — white strip, split layout */}
      <StripSection id="why-give" label="Why Give" tone="white">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionIntro
              title="Why Give?"
              description="Evangelism requires resources. Every documentary, poster, video, and article produced by SYPE Ministry represents an investment in spreading the Gospel. Your contribution directly enables us to:"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {reasons.map((reason, i) => {
              const Icon = reason.icon;
              return (
                <Reveal key={reason.title} direction="up" delay={i * 0.07} className="h-full">
                  <div className="asi-panel group flex h-full items-start gap-4 p-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-all duration-300 group-hover:bg-accent group-hover:text-navy">
                      <Icon className="h-5 w-5" strokeWidth={1.7} />
                    </span>
                    <div>
                      <h3 className="font-ui text-base font-bold text-navy">{reason.title}</h3>
                      <p className="mt-1 text-[0.88rem] leading-relaxed text-slate-600">
                        {reason.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </StripSection>

      {/* Ways to Give — ivory strip */}
      <StripSection id="ways-to-give" label="Ways to Give" tone="ivory">
        <SectionIntro
          title="Ways to Give"
          align="center"
        />

        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-3">
          {donationOptions.map((option, idx) => {
            const IconComponent = option.icon;
            return (
              <Reveal key={idx} direction="up" delay={idx * 0.08} className="h-full">
                <div className="asi-panel flex h-full flex-col items-start p-6 md:p-7">
                  <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <IconComponent className="h-6 w-6" strokeWidth={1.7} />
                  </span>
                  <h3 className="asi-display text-xl text-navy">{option.title}</h3>
                  <p className="mt-2 text-[0.92rem] leading-relaxed text-slate-600">
                    {option.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </StripSection>

      {/* Your Impact — mist strip with stat-style amount cards */}
      <StripSection id="your-impact" label="Your Impact" tone="mist">
        <SectionIntro
          title="Your Impact"
          align="center"
        />

        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-5 md:grid-cols-2">
          {impacts.map((impact, idx) => {
            const IconComponent = impact.icon;
            return (
              <Reveal key={idx} direction="up" delay={idx * 0.07} className="h-full">
                <div className="asi-panel flex h-full items-start gap-4 p-6">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent/20 text-navy">
                    <IconComponent className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <div>
                    <p className="asi-display text-[1.7rem] leading-none text-primary md:text-[2rem]">
                      {impact.amount}
                    </p>
                    <p className="mt-2 text-[0.92rem] leading-relaxed text-slate-600">
                      {impact.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </StripSection>

      {/* Growth / Testimony — parchment strip */}
      <StripSection id="growth" label="Growth" tone="parchment">
        <Reveal direction="up">
          <div className="relative overflow-hidden rounded-sm border-l-4 border-accent bg-white p-7 md:p-10">
            <blockquote>
              <p className="asi-display text-xl leading-relaxed text-navy md:text-2xl">
                &ldquo;Though we never imagined managing large-scale projects, today we handle
                initiatives worth over 200,000 RWF—and we are preparing for projects worth
                millions.&rdquo;
              </p>
              <footer className="mt-4 font-ui text-sm font-semibold text-primary">
                — Elder Ndacyayishima Justin, President
              </footer>
            </blockquote>
            <p className="mt-6 max-w-3xl text-[0.98rem] leading-relaxed text-slate-600">
              This remarkable growth is made possible by faithful partners who believe in SYPE&apos;s
              mission. As we prepare for larger projects and expanded reach, your support becomes
              even more crucial in helping us achieve our vision of equipping young professionals
              for sustainable, organized, and innovative evangelism.
            </p>
          </div>
        </Reveal>
      </StripSection>

      {/* CTA / donation form */}
      <CtaBand
        id="donate"
        title="Be a Partner in Evangelism"
        description="Your financial contribution is a partnership in spreading the Gospel and preparing people for Christ's soon return."
      >
        {!showForm ? (
          <>
            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="asi-gold-btn"
            >
              Make a Donation
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link to="/contact" className="asi-outline-btn">
              Contact for Details
            </Link>
          </>
        ) : (
          <div className="w-full max-w-2xl text-left">
            <DonationForm onSuccess={() => setShowForm(false)} />
            <div className="mt-4 text-center">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="asi-outline-btn"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </CtaBand>

      {/* Contact Info */}
      <StripSection id="questions" label="Questions" tone="white">
        <SectionIntro
          title="Questions About Giving?"
          description="Contact SYPE Ministry for more information about how you can support our evangelical initiatives"
          align="center"
        />
        <Reveal direction="up" delay={0.1}>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a href="mailto:sypeministry@gmail.com" className="asi-gold-btn">
              <Mail className="h-4 w-4" />
              Email Us
            </a>
            <a href="tel:+250780430990" className="asi-outline-light-btn">
              <Phone className="h-4 w-4" />
              Call Us
            </a>
          </div>
        </Reveal>
      </StripSection>

      {/* WhatsApp Training Group */}
      <StripSection label="Training" tone="ivory">
        <WhatsAppTrainingCard />
      </StripSection>
    </Layout>
  );
}
