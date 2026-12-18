import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { StripSection, SectionIntro, CtaBand, WhatsAppTrainingCard } from "@/components/AsiSection";
import Reveal from "@/components/Reveal";
import {
  Users,
  BookOpen,
  Network,
  Trophy,
  CheckCircle2,
  Heart,
  MessageCircle,
  Target,
  ArrowRight,
} from "lucide-react";

export default function Membership() {
  const benefits = [
    {
      icon: BookOpen,
      title: "Evangelism Training",
      description:
        "Structured training in evangelism methods and biblical principles",
    },
    {
      icon: Network,
      title: "Mentorship Programs",
      description: "Connect with experienced mentors and spiritual leaders",
    },
    {
      icon: Users,
      title: "Project Participation",
      description:
        "Participate in impactful evangelical projects and initiatives",
    },
    {
      icon: Trophy,
      title: "Leadership Development",
      description: "Develop leadership skills and take on ministry roles",
    },
    {
      icon: Heart,
      title: "Community Support",
      description: "Network with like-minded young professionals",
    },
    {
      icon: BookOpen,
      title: "Media & Resources",
      description: "Access exclusive evangelism materials and content",
    },
  ];

  const eligibility = [
    {
      title: "Active SDA Member in ASSA",
      description:
        "Our community members come from different SDA churches in ASSA Kigali District and outside the district.",
    },
    {
      title: "Commitment to the Mission",
      description:
        "Demonstrate commitment to achieving the goals of SYPE's purpose and mission of equipping professionals for evangelism.",
    },
    {
      title: "Invitation-Based Membership",
      description:
        "Any existing SYPE member can invite a committed person to join the ministry, bringing in partners who share our evangelistic vision.",
    },
  ];

  const steps = [
    {
      label: "Connect",
      description: "Reach out to an existing SYPE member or contact us directly",
    },
    {
      label: "Learn",
      description: "Learn more about our mission and commitment",
    },
    {
      label: "Join",
      description: "Complete membership registration and join our community",
    },
    {
      label: "Engage",
      description: "Participate in prayers, projects, and ministry activities",
    },
  ];

  return (
    <Layout>
      <PageHero
        title="Become a Member"
        description="Join a community of young professionals committed to spreading the Gospel through their talents and professions."
      />

      {/* Eligibility — ivory strip */}
      <StripSection id="eligibility" label="Eligibility" tone="ivory">
        <SectionIntro
          title="Membership Eligibility"
        />

        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {eligibility.map((item, i) => (
            <Reveal key={item.title} direction="up" delay={i * 0.08} className="h-full">
              <div className="asi-panel flex h-full flex-col p-6">
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <CheckCircle2 className="h-6 w-6" strokeWidth={1.7} />
                </span>
                <h3 className="font-ui text-lg font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </StripSection>

      {/* Benefits — mist gradient */}
      <StripSection id="benefits" label="Benefits" tone="mist">
        <SectionIntro
          title="Member Benefits"
          description="Membership opens the door to training, mentorship, and a community of believers using their professions for the Gospel."
        />

        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, idx) => {
            const IconComponent = benefit.icon;
            return (
              <Reveal key={idx} direction="up" delay={Math.min(idx, 5) * 0.06} className="h-full">
                <div className="asi-panel group flex h-full items-start gap-4 p-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-all duration-300 group-hover:rotate-[-8deg] group-hover:bg-accent group-hover:text-navy">
                    <IconComponent className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-ui text-[1.02rem] font-bold text-navy transition-colors group-hover:text-primary">
                      {benefit.title}
                    </h3>
                    <p className="mt-1 text-[0.88rem] leading-relaxed text-slate-600">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </StripSection>

      {/* Engagement — parchment strip with three distinct blocks */}
      <StripSection id="engagement" label="Community" tone="parchment">
        <SectionIntro title="Member Engagement" />

        <div className="mt-9 space-y-5">
          <Reveal direction="up">
            <div className="asi-panel flex flex-col gap-4 p-6 md:flex-row md:items-start md:p-8">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <MessageCircle className="h-6 w-6" strokeWidth={1.7} />
              </span>
              <div>
                <h3 className="asi-display text-xl text-navy">WhatsApp Community</h3>
                <p className="mt-2 max-w-3xl text-[0.95rem] leading-relaxed text-slate-600">
                  Our WhatsApp group is the hub of member communication and coordination, sharing
                  only approved evangelism materials to keep focused and avoid information overload.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal direction="up" delay={0.08}>
            <div className="relative overflow-hidden rounded-sm border-l-4 border-accent bg-white p-6 md:p-8">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent/20 text-navy">
                  <Heart className="h-6 w-6" strokeWidth={1.7} />
                </span>
                <div>
                  <h3 className="asi-display text-xl text-navy">Daily Prayer &amp; Devotion Program</h3>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-sm bg-[#f7f3ea] p-4">
                      <p className="font-ui text-[0.68rem] font-bold uppercase tracking-[0.18em] text-primary">
                        Time
                      </p>
                      <p className="mt-1 text-sm font-semibold text-navy">Every day, 6:00 AM – 7:00 AM</p>
                    </div>
                    <div className="rounded-sm bg-[#f7f3ea] p-4">
                      <p className="font-ui text-[0.68rem] font-bold uppercase tracking-[0.18em] text-primary">
                        Format
                      </p>
                      <p className="mt-1 text-sm font-semibold text-navy">
                        1 hour of &ldquo;Jesus Methods&rdquo; devotion
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-[0.95rem] leading-relaxed text-slate-600">
                    Members discuss insights from Ellen G. White&apos;s &ldquo;Evangelism
                    (Ivugabutumwa)&rdquo; and pray about requests together.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal direction="up" delay={0.16}>
            <div className="asi-panel flex flex-col gap-4 p-6 md:flex-row md:items-start md:p-8">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Target className="h-6 w-6" strokeWidth={1.7} />
              </span>
              <div>
                <h3 className="asi-display text-xl text-navy">Project Participation</h3>
                <p className="mt-2 max-w-3xl text-[0.95rem] leading-relaxed text-slate-600">
                  Members are invited to participate in various evangelical projects. Those
                  interested volunteer for projects that match their talents and professions,
                  creating a collaborative approach to ministry.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </StripSection>

      {/* How to Join — sage strip with numbered steps */}
      <StripSection id="how-to-join" label="How to Join" tone="sage">
        <SectionIntro title="How to Join" align="center" />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <Reveal key={step.label} direction="up" delay={i * 0.08} className="h-full">
              <div className="asi-panel relative flex h-full flex-col p-6">
                <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-navy font-ui text-base font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="font-ui text-lg font-bold text-navy">
                  {step.label}:
                </h3>
                <p className="mt-1.5 text-[0.9rem] leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </StripSection>

      {/* CTA */}
      <CtaBand
        title="Ready to Join SYPE?"
        description="Take the first step toward using your talents and profession for evangelism. Contact us to learn more about membership."
      >
        <Link to="/contact" className="asi-gold-btn">
          Get in Touch
          <ArrowRight className="h-4 w-4" />
        </Link>
      </CtaBand>

      {/* WhatsApp Training Group */}
      <StripSection label="Training" tone="white">
        <WhatsAppTrainingCard />
      </StripSection>
    </Layout>
  );
}
