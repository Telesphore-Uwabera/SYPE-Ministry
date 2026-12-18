import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { StripSection, SectionIntro, WhatsAppTrainingCard } from "@/components/AsiSection";
import Reveal from "@/components/Reveal";
import {
  Megaphone,
  Zap,
  CheckCircle2,
  Users,
  Heart,
  Video,
  Image as ImageIcon,
  FileText,
  Handshake,
  BarChart3,
  Sparkles,
  ArrowRight,
} from "lucide-react";

export default function Departments() {
  const departments = [
    {
      icon: Megaphone,
      title: "Communication Department",
      subtitle: "External & Internal Relations",
      description:
        "Responsible for public relations, member recruitment, formal announcements, and external communication.",
      responsibilities: [
        "Manage public relations and media outreach",
        "Recruit new members and communicate benefits",
        "Make official ministry announcements",
        "Represent SYPE to external organizations",
      ],
    },
    {
      icon: Zap,
      title: "Public Evangelism Department",
      subtitle: "Spreading the Gospel",
      description:
        "Focused on organizing and conducting evangelistic activities, outreach programs, and mission camps.",
      responsibilities: [
        "Organize evangelistic events and campaigns",
        "Coordinate house-to-house evangelism",
        "Plan and execute mission camps",
        "Train members in evangelistic methods",
      ],
    },
    {
      icon: Users,
      title: "Fellowship Department",
      subtitle: "Building Community",
      description:
        "Responsible for fostering spiritual growth, building relationships, and creating a supportive community among members.",
      responsibilities: [
        "Organize fellowship meetings and activities",
        "Facilitate spiritual growth programs",
        "Build community among members",
        "Coordinate prayer and worship sessions",
      ],
    },
    {
      icon: Heart,
      title: "Prayers Department",
      subtitle: "Spiritual Foundation",
      description:
        "In charge of prayer ministry, intercessory prayer, and spiritual support for members and ministry activities.",
      responsibilities: [
        "Organize prayer meetings and sessions",
        "Coordinate intercessory prayers",
        "Provide spiritual support for members",
        "Lead daily devotion programs",
      ],
    },
    {
      icon: Video,
      title: "Video Preparation",
      subtitle: "Multimedia Content Creation",
      description:
        "Responsible for creating, editing, and producing video content for ministry use, including sermons, teachings, and promotional materials.",
      responsibilities: [
        "Record and edit video content",
        "Produce sermons and teaching videos",
        "Create promotional and documentary videos",
        "Manage video distribution and publishing",
      ],
    },
    {
      icon: ImageIcon,
      title: "Poster Preparation",
      subtitle: "Visual Communication",
      description:
        "In charge of designing and creating visual materials including posters, graphics, flyers, and promotional content.",
      responsibilities: [
        "Design posters and promotional materials",
        "Create graphics for events and campaigns",
        "Develop visual branding materials",
        "Manage visual content library",
      ],
    },
    {
      icon: FileText,
      title: "Publishing Preparation",
      subtitle: "Content Publishing",
      description:
        "Responsible for preparing, editing, and publishing written content including articles, newsletters, and documentation.",
      responsibilities: [
        "Edit and prepare written content for publication",
        "Manage publishing schedules",
        "Coordinate with writers and contributors",
        "Ensure content quality and consistency",
      ],
    },
    {
      icon: Heart,
      title: "Health Department",
      subtitle: "Health & Wellness Ministry",
      description:
        "Focused on promoting health and wellness through education, health programs, and lifestyle counseling based on Adventist health principles.",
      responsibilities: [
        "Organize health education programs",
        "Promote healthy lifestyle principles",
        "Provide health counseling and support",
        "Coordinate health-related activities and campaigns",
      ],
    },
  ];

  const collaboration = [
    {
      icon: Handshake,
      title: "Cross-Departmental Collaboration",
      description:
        "Our departments don't work in isolation. They collaborate closely to ensure projects succeed, communication is clear, and members are engaged and supported.",
      tone: "bg-white border border-[#e7e0d4]",
    },
    {
      icon: BarChart3,
      title: "Unified Vision",
      description:
        "Every department contributes to our shared mission: equipping young SDA professionals to spread the Gospel through their talents and professions.",
      tone: "bg-[#eef2ef] border border-[#dde5e0]",
    },
    {
      icon: Sparkles,
      title: "Specialized Excellence",
      description:
        "Each department brings specialized expertise, ensuring our work maintains the highest standards and reaches the widest audience.",
      tone: "bg-[#f7f3ea] border border-[#e7dfd0]",
    },
  ];

  return (
    <Layout>
      <PageHero
        title="Our Departments"
        description="Organized structure with specialized departments working together to advance our evangelical mission."
      />

      {/* Overview — white strip, quote on the right */}
      <StripSection id="organization" label="Organization" tone="white">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionIntro title="Our Organization" />
            <Reveal direction="up" delay={0.08}>
              <p className="mt-5 text-[1.02rem] leading-relaxed text-slate-600">
                SYPE Ministry operates through a dedicated committee structure with eight
                specialized departments. Each department has clear roles and responsibilities to
                ensure our ministry runs efficiently and effectively.
              </p>
            </Reveal>
          </div>

          <Reveal direction="up" delay={0.14} className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-sm border-l-4 border-accent bg-[#f7f3ea] p-7 md:p-9">
              <Sparkles className="mb-4 h-7 w-7 text-accent" strokeWidth={1.5} />
              <p className="asi-display text-lg leading-relaxed text-navy md:text-xl">
                Our organizational approach follows Ellen G. White&apos;s principle: &ldquo;Everything
                must be done according to a well-matured plan, and with system. God has entrusted
                His sacred work to men, and He asks that they shall do it carefully.&rdquo;
              </p>
            </div>
          </Reveal>
        </div>
      </StripSection>

      {/* Departments Grid — ivory strip */}
      <StripSection id="departments" label="Departments" tone="ivory">
        <SectionIntro
          title="Ministry Departments"
        />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {departments.map((dept, idx) => {
            const IconComponent = dept.icon;
            return (
              <Reveal key={dept.title} direction="up" delay={Math.min(idx, 5) * 0.05} className="h-full">
                <article className="asi-panel group relative flex h-full flex-col overflow-hidden p-6 md:p-7">
                  <div className="relative flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-all duration-300 group-hover:rotate-[-8deg] group-hover:bg-accent group-hover:text-navy">
                      <IconComponent className="h-6 w-6" strokeWidth={1.7} />
                    </span>
                    <div className="min-w-0 pr-8">
                      <h3 className="font-ui text-lg font-bold leading-snug text-navy transition-colors group-hover:text-primary">
                        {dept.title}
                      </h3>
                      <p className="mt-0.5 font-ui text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-primary/80">
                        {dept.subtitle}
                      </p>
                    </div>
                  </div>

                  <p className="relative mt-4 text-[0.92rem] leading-relaxed text-slate-600">
                    {dept.description}
                  </p>

                  <div className="relative mt-5 border-t border-[#efe9dd] pt-4">
                    <p className="mb-2.5 font-ui text-[0.7rem] font-bold uppercase tracking-[0.18em] text-navy">
                      Key Responsibilities:
                    </p>
                    <ul className="space-y-2">
                      {dept.responsibilities.map((resp, respIdx) => (
                        <li key={respIdx} className="flex gap-2 text-[0.86rem] leading-relaxed text-slate-600">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage" strokeWidth={1.8} />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </StripSection>

      {/* Collaboration — mist strip */}
      <StripSection id="collaboration" label="Collaboration" tone="mist">
        <SectionIntro title="Working Together" />

        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {collaboration.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} direction="up" delay={i * 0.08} className="h-full">
                <div className={`flex h-full flex-col rounded-sm p-6 ${item.tone}`}>
                  <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-primary shadow-sm">
                    <Icon className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <h3 className="font-ui text-[1.02rem] font-bold text-navy">{item.title}</h3>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal direction="up" delay={0.1}>
          <div className="relative mt-8 overflow-hidden rounded-sm bg-gradient-to-r from-[#172b45] via-[#2e4a67] to-[#405d82] p-7 text-white md:p-10">
            <div className="asi-dots pointer-events-none absolute inset-0 opacity-40" />
            <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <h3 className="asi-display text-2xl !text-white md:text-[1.9rem]">
                  Support Our Departments
                </h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-white/85">
                  If you&apos;re interested in serving in any of these departments or have skills
                  that could benefit SYPE Ministry, we&apos;d love to hear from you. Join our
                  ministry and contribute your talents to spreading the Gospel.
                </p>
              </div>
              <Link to="/contact" className="asi-gold-btn shrink-0">
                Get Involved
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </StripSection>

      {/* WhatsApp Training Group */}
      <StripSection label="Training" tone="white">
        <WhatsAppTrainingCard />
      </StripSection>
    </Layout>
  );
}
