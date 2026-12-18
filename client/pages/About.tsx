import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import {
  StripSection,
  SectionIntro,
  CtaBand,
  WhatsAppTrainingCard,
} from "@/components/AsiSection";
import Reveal from "@/components/Reveal";
import {
  History,
  Users,
  Zap,
  MessageCircle,
  Phone,
  MapPin,
  UserCircle,
  ChevronDown,
  BookOpen,
  Target,
  Compass,
  Quote,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { useState, useEffect } from "react";
import { CommitteeMember } from "@/types/admin";
import { buildApiUrl } from "@/lib/apiConfig";
import { LoadingState } from "@/components/ui/LoadingState";

function MemberCard({ member }: { member: CommitteeMember }) {
  const digits = member.phone.startsWith("0") ? member.phone.substring(1) : member.phone;
  return (
    <article className="asi-panel group flex h-full flex-col overflow-hidden p-5">
      {member.image ? (
        <div className="mb-4 aspect-[3/4] w-full overflow-hidden rounded-sm bg-muted">
          <img
            src={member.image}
            alt={member.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
        </div>
      ) : (
        <div className="mb-4 flex aspect-[3/4] w-full items-center justify-center rounded-sm bg-gradient-to-br from-[#e9f0f5] to-[#f7f3ea]">
          <UserCircle className="h-20 w-20 text-primary/45" strokeWidth={1.2} />
        </div>
      )}
      <h4 className="asi-display text-lg leading-snug text-navy transition-colors group-hover:text-primary">
        {member.position}
      </h4>
      <p className="mt-1 font-ui text-[0.95rem] font-semibold text-navy/90">{member.name}</p>
      <div className="mt-3 space-y-1.5 border-t border-[#efe9dd] pt-3 text-[0.82rem] text-slate-600">
        <div className="flex items-start gap-2">
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" strokeWidth={1.8} />
          <span>
            {member.church.replace(
              /ASSA UR (NYARUGENGE|GIKONDO)/gi,
              (match, p1) => `ASA UR ${p1}`
            )}
          </span>
        </div>
        <div className="flex items-start gap-2">
          <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" strokeWidth={1.8} />
          <a
            href={`tel:+250${digits}`}
            className="transition-colors hover:text-primary"
          >
            +250{digits}
          </a>
        </div>
      </div>
    </article>
  );
}

export default function About() {
  const [committeeMembers, setCommitteeMembers] = useState<CommitteeMember[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCommitteeMembers();
  }, []);

  const loadCommitteeMembers = async () => {
    try {
      const apiUrl = buildApiUrl("/api/committee?active=true");
      const response = await fetch(apiUrl);

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`HTTP error! status: ${response.status}`, errorText);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (Array.isArray(data)) {
        setCommitteeMembers(data);
      } else {
        setCommitteeMembers([]);
      }
    } catch (error) {
      console.error("Error loading committee members:", error);
      setCommitteeMembers([]);
    } finally {
      setLoading(false);
    }
  };

  const leadershipTeam = committeeMembers.filter((m) => m.category === "leadership");
  const teamHeads = committeeMembers.filter((m) => m.category === "team");
  const auditorsTeam = committeeMembers.filter((m) => m.category === "auditor");
  const asaRepresentatives = committeeMembers.filter((m) => m.category === "asa_representatives");
  const boardCounsellors = committeeMembers.filter((m) => m.category === "board_counsellors");

  const memberGroups = [
    { title: "Leadership Team", members: leadershipTeam },
    { title: "Team & Department Heads", members: teamHeads },
    { title: "Auditors Team", members: auditorsTeam },
    { title: "ASA Representatives", members: asaRepresentatives },
    { title: "Board of Counsellors", members: boardCounsellors },
  ].filter((group) => group.members.length > 0);

  const aboutFaqs = [
    {
      category: "General Information",
      questions: [
        {
          q: "What is SYPE Ministry?",
          a: "SYPE is a ministry that encompasses alumni and students who are part of Seventh-day Adventists' Associations that operate in public Universities in Kigali, grouped in the evangelical district of ASSA Kigali, and welcomes partnership with others who want to participate in evangelism.",
        },
        {
          q: "When was SYPE Ministry established?",
          a: "SYPE Ministry was officially established on September 14, 2019, with official activities launching in April 2020.",
        },
        {
          q: "What is the mission of SYPE Ministry?",
          a: "To enable young professionals in the church to engage in missionary work through evangelical projects that involve their professions and talents.",
        },
        {
          q: "Where is SYPE Ministry located?",
          a: "SYPE Ministry is based in Kigali, Rwanda, and serves young professionals from Adventist Student Associations in public universities in Kigali and beyond.",
        },
      ],
    },
    {
      category: "Membership",
      questions: [
        {
          q: "Who can become a member of SYPE Ministry?",
          a: "Seventh-day Adventist member from Adventist Student and Alumni Associations (ASSA Kigali) Plus any other location.",
        },
        {
          q: "How do I join SYPE Ministry?",
          a: "Membership is invitation-based. You can be invited by an existing SYPE member, or you can contact us directly through our contact page to express your interest in joining.",
        },
        {
          q: "What are the benefits of membership?",
          a: "Members receive evangelism training, mentorship opportunities, project participation, leadership development, community support, and access to exclusive evangelism materials and resources.",
        },
        {
          q: "Is there a membership fee?",
          a: "SYPE Ministry does not charge membership fees. However, members are encouraged to support evangelism projects through voluntary contributions and donations.",
        },
      ],
    },
    {
      category: "Activities & Programs",
      questions: [
        {
          q: "What activities does SYPE Ministry organize?",
          a: "SYPE organizes various activities including daily prayer and devotion programs, evangelism projects, mission camps, media content creation (videos, posters, written content), and digital outreach initiatives.",
        },
        {
          q: "When are the daily devotion programs?",
          a: "Our daily prayer and devotion program takes place every day from 6:00 AM to 7:00 AM via WhatsApp. The program focuses on Jesus' methods and Ellen G. White's teachings on evangelism.",
        },
        {
          q: "How can I participate in evangelism projects?",
          a: "Members are invited to participate in various evangelical projects. Those interested can volunteer for projects that match their talents and professions. Contact us or check with project coordinators for current opportunities.",
        },
      ],
    },
    {
      category: "Contact & Communication",
      questions: [
        {
          q: "How can I contact SYPE Ministry?",
          a: "You can contact us via email at sypeministry@gmail.com, phone at +250 780 430 990 or +250 785 073 847, or through our contact page on the website.",
        },
        {
          q: "Do you have a WhatsApp group?",
          a: (
            <div>
              <p>
                Yes, SYPE has a WhatsApp community group for members. The group is
                used for communication, coordination, and sharing approved
                evangelism materials.
              </p>
              <div className="mt-3">
                <a
                  href="https://chat.whatsapp.com/DIKintfrZjbARzYMQ1SQbN"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="asi-sage-btn !py-2.5 !text-[0.72rem]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Click here to join training WhatsApp group
                </a>
              </div>
            </div>
          ),
        },
      ],
    },
  ];

  const principles = [
    {
      icon: BookOpen,
      label: "What is it?",
      text: "SYPE is a ministry that encompasses alumni and students who are part of Seventh-day Adventists' Associations that operate in public Universities in Kigali, grouped in the evangelical district of ASSA Kigali, and welcomes partnership with others who want to participate in evangelism.",
    },
    {
      icon: Target,
      label: "PURPOSE",
      text: "To connect and equip young SDA professionals to regularly and actively have part in Evangelism, through their different professions and talents supporting the SDA Church's mission of sharing the Three Angels' Messages of God's love and grace to the world in preparation for His soon return.",
    },
    {
      icon: Compass,
      label: "MISSION",
      text: "To enable young professionals in the church to engage in missionary work through evangelical projects that involve their professions and talents.",
    },
  ];

  const timeline = [
    {
      title: "The Beginning: 2019",
      accent: "border-accent",
      dot: "bg-accent",
      text: "SYPE Ministry emerged from evangelistic efforts within ASA UR Nyarugenge (formerly ASA KIST/KHI), where house-to-house evangelism and mission camps were regularly conducted. The ministry began with dedicated members sharing the Gospel systematically and organically through their professional talents.",
    },
    {
      title: "The Catalyst: August 2019",
      accent: "border-secondary",
      dot: "bg-secondary",
      text: "During a mission camp held in Nyacyonga in August 2019, led by Mugisha Faustin (ASI Ministry member), young men and women raised important concerns about the lack of continuity and structure in evangelism efforts. This discussion sparked the vision for a more organized, sustainable approach to ministry.",
    },
    {
      title: "Official Establishment: September 14, 2019",
      accent: "border-primary",
      dot: "bg-primary",
      text: "The first official SYPE Ministry meeting was held on September 14, 2019, bringing together committed young professionals to establish structured, consistent, and impactful evangelism. This marked the formal founding of SYPE as an organized ministry dedicated to mobilizing young SDA professionals.",
    },
    {
      title: "Official Activities Launch: April 2020",
      accent: "border-accent",
      dot: "bg-accent",
      text: "Official activities were launched in April 2020, shortly after COVID-19 arrived in Rwanda. Despite these challenging circumstances, SYPE adapted and began producing innovative evangelism content and materials to reach people through digital channels.",
    },
    {
      title: "Growth & Innovation",
      accent: "border-sage",
      dot: "bg-sage",
      text: "From small beginnings, SYPE has grown into a dynamic ministry producing posters, videos, written content, evangelistic missions, prayer programs, and digital outreach. The ministry remains open to innovative methods of evangelism, always seeking to reach more people with the Gospel message through various media platforms and outreach initiatives.",
    },
  ];

  const coreValues = [
    {
      icon: History,
      title: "Structured Organization",
      text: "Everything done according to well-matured plans and systems, trusting God with our sacred work.",
      tile: "bg-primary/10 text-primary",
    },
    {
      icon: Users,
      title: "Youth Empowerment",
      text: "Recognizing young professionals as the potential of the church, equipping them for active ministry.",
      tile: "bg-sage/15 text-sage",
    },
    {
      icon: Zap,
      title: "Innovation & Excellence",
      text: "Using God-given talents and professions creatively to spread the Gospel through various media and methods.",
      tile: "bg-accent/20 text-[#8a6d24]",
    },
  ];

  const departments = [
    {
      title: "Communication Department",
      text: "Responsible for public relations, member recruitment, formal announcements, and external communication.",
    },
    {
      title: "Public Evangelism Department",
      text: "Focused on organizing and conducting evangelistic activities, outreach programs, and mission camps.",
    },
    {
      title: "Fellowship Department",
      text: "Responsible for fostering spiritual growth, building relationships, and creating a supportive community among members.",
    },
    {
      title: "Prayers Department",
      text: "In charge of prayer ministry, intercessory prayer, and spiritual support for members and ministry activities.",
    },
    {
      title: "Video Preparation",
      text: "Responsible for creating, editing, and producing video content for ministry use, including sermons, teachings, and promotional materials.",
    },
    {
      title: "Poster Preparation",
      text: "In charge of designing and creating visual materials including posters, graphics, flyers, and promotional content.",
    },
    {
      title: "Publishing Preparation",
      text: "Responsible for preparing, editing, and publishing written content including articles, newsletters, and documentation.",
    },
    {
      title: "Health Department",
      text: "Focused on promoting health and wellness through education, health programs, and lifestyle counseling based on Adventist health principles.",
    },
  ];

  return (
    <Layout>
      <div id="about-hero">
        <PageHero
          title="Our Journey"
          description="The history and growth of SYPE Ministry—from humble beginnings to impactful evangelism."
        />
      </div>

      {/* About SYPE — white editorial strip */}
      <StripSection id="about-overview" label="About SYPE" tone="white">
        <SectionIntro title="What is it?" />

        <div className="mt-9 space-y-5">
          {principles.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.label} direction="up" delay={i * 0.08}>
                <article className="asi-panel group flex flex-col gap-5 p-6 md:flex-row md:items-start md:p-8">
                  <div className="flex shrink-0 items-center gap-4 md:w-44 md:flex-col md:items-start md:gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary transition-all duration-300 group-hover:bg-accent group-hover:text-navy">
                      <Icon className="h-5 w-5" strokeWidth={1.7} />
                    </span>
                    <h3 className="asi-display text-xl uppercase tracking-wide text-navy md:text-[1.35rem]">
                      {item.label}
                    </h3>
                  </div>
                  <div className="min-w-0 flex-1 border-t border-[#efe9dd] pt-4 md:border-l md:border-t-0 md:pl-7 md:pt-0">
                    <p className="text-[0.98rem] leading-relaxed text-slate-600">{item.text}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-12">
          <WhatsAppTrainingCard />
        </div>
      </StripSection>

      {/* History — ivory timeline strip */}
      <StripSection id="about-story" label="Our Story" tone="ivory">
        <SectionIntro
          title="Our Story"
          description="A journey of faith, structure, and innovation—from the first mission camps to a dynamic media-driven ministry."
        />

        <div className="relative mt-10 max-w-3xl">
          <div className="absolute bottom-0 left-[7px] top-0 w-[2px] bg-gradient-to-b from-accent via-secondary to-primary md:left-[9px]" />
          <div className="space-y-6">
            {timeline.map((item, i) => (
              <Reveal key={item.title} direction="right" delay={Math.min(i, 4) * 0.06}>
                <div className="relative pl-9 md:pl-12">
                  <span
                    className={`absolute left-0 top-5 flex h-4 w-4 items-center justify-center rounded-full border-[3px] border-[#f5f3ee] ${item.dot} md:h-5 md:w-5`}
                  />
                  <div
                    className={`rounded-sm border-l-4 bg-white p-5 shadow-[0_12px_30px_-24px_rgba(23,43,69,0.4)] transition-transform duration-300 hover:translate-x-1.5 md:p-6 ${item.accent}`}
                  >
                    <h3 className="asi-display text-lg text-navy md:text-xl">{item.title}</h3>
                    <p className="mt-2 text-[0.93rem] leading-relaxed text-slate-600">{item.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </StripSection>

      {/* Leadership Message — navy quote band */}
      <section
        id="about-leadership-message"
        className="relative scroll-mt-20 overflow-hidden bg-[#172b45] py-16 md:py-20"
      >
        <div className="asi-dots pointer-events-none absolute inset-0 opacity-50" />
        <div className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-accent/15 blur-3xl" />
        <div className="asi-shell relative">
          <div className="mx-auto max-w-3xl">
            <Reveal direction="up">
              <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-accent">
                <Quote className="h-7 w-7" />
              </span>
              <blockquote>
                <p className="asi-display text-2xl leading-snug !text-white md:text-[2rem]">
                  &ldquo;Though we never imagined managing large-scale projects, today we handle
                  initiatives worth over 200,000 RWF—and we are preparing for projects worth
                  millions.&rdquo;
                </p>
                <footer className="mt-6 border-t border-white/15 pt-4 font-ui text-sm font-bold uppercase tracking-[0.14em] text-accent">
                  — Elder Ndacyayishima Justin, President (Alumni Coordination)
                </footer>
              </blockquote>
            </Reveal>
            <Reveal direction="up" delay={0.12}>
              <p className="mt-7 text-[0.98rem] leading-relaxed text-white/85">
                This testament reflects the remarkable growth and vision of SYPE Ministry. What
                began as a desire to bring structure to evangelism has blossomed into a
                significant ministry producing and managing substantial evangelical projects
                that impact communities across Kigali and beyond.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values — parchment strip */}
      <StripSection id="about-values" label="Core Values" tone="parchment">
        <SectionIntro title="Our Core Values" align="center" />

        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
          {coreValues.map((value, i) => {
            const Icon = value.icon;
            return (
              <Reveal key={value.title} direction="up" delay={i * 0.08} className="h-full">
                <div className="asi-panel flex h-full flex-col items-center p-7 text-center">
                  <span
                    className={`mb-5 flex h-16 w-16 items-center justify-center rounded-full transition-transform duration-500 hover:rotate-[-8deg] ${value.tile}`}
                  >
                    <Icon className="h-8 w-8" strokeWidth={1.6} />
                  </span>
                  <h3 className="asi-display text-xl text-navy">{value.title}</h3>
                  <p className="mt-2.5 text-[0.92rem] leading-relaxed text-slate-600">{value.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </StripSection>

      {/* Committee Structure / Departments — mist strip */}
      <StripSection id="about-committee" label="Leadership & Departments" tone="mist">
        <SectionIntro
          title="Leadership & Departments"
          description="SYPE is led by a dedicated transitional committee with clear roles and responsibilities. Each department works together to fulfill our mission of equipping young professionals for effective evangelism."
        />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {departments.map((dept, i) => (
            <Reveal key={dept.title} direction="up" delay={Math.min(i, 5) * 0.05} className="h-full">
              <article className="asi-panel group flex h-full flex-col p-5">
                <h3 className="font-ui text-[0.98rem] font-bold leading-snug text-navy transition-colors group-hover:text-primary">
                  {dept.title}
                </h3>
                <p className="mt-2 text-[0.86rem] leading-relaxed text-slate-600">{dept.text}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal direction="up" delay={0.1}>
          <div className="mt-8 flex flex-col items-start gap-4 rounded-sm border border-[#dde5e0] bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sage" strokeWidth={1.8} />
              <p className="text-[0.93rem] leading-relaxed text-slate-600">
                Explore each department in detail and see how our teams serve together.
              </p>
            </div>
            <Link
              to="/departments"
              className="asi-outline-light-btn shrink-0 !py-2.5 !text-[0.72rem]"
            >
              Our Departments
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </StripSection>

      {/* Committee Members — white strip */}
      <StripSection label="Committee" tone="white">
        <SectionIntro
          title="Committee Members"
          description="Meet our dedicated leadership team serving SYPE Ministry"
        />

        {loading ? (
          <div className="mt-10">
            <LoadingState message="Loading committee members..." icon={Users} />
          </div>
        ) : committeeMembers.length === 0 ? (
          <p className="mt-10 rounded-sm border border-dashed border-border bg-[#fbfaf8] px-6 py-12 text-center text-sm text-slate-600">
            No committee members found.
          </p>
        ) : (
          <div className="mt-10 space-y-12">
            {memberGroups.map((group) => (
              <div key={group.title}>
                <Reveal direction="up">
                  <div className="mb-6 flex items-center gap-3">
                    <span className="h-5 w-1 rounded-full bg-accent" />
                    <h3 className="asi-display text-xl text-navy md:text-2xl">{group.title}</h3>
                  </div>
                </Reveal>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {group.members.map((member, i) => (
                    <Reveal
                      key={member.id}
                      direction="up"
                      delay={Math.min(i, 5) * 0.05}
                      className="h-full"
                    >
                      <MemberCard member={member} />
                    </Reveal>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </StripSection>

      {/* FAQs — ivory strip */}
      <StripSection id="about-faqs" label="FAQs" tone="ivory" className="scroll-mt-20">
        <SectionIntro
          title="Frequently Asked Questions"
          description="Find answers to common questions about SYPE Ministry, membership, activities, and more."
        />

        <div className="mt-10 max-w-4xl space-y-5">
          {aboutFaqs.map((category, categoryIndex) => (
            <Reveal key={categoryIndex} direction="up" delay={Math.min(categoryIndex, 4) * 0.05}>
              <div className="overflow-hidden rounded-sm border border-[#e7e0d4] bg-white">
                <div className="flex items-center gap-3 border-b border-[#efe9dd] bg-[#fbfaf7] px-5 py-4 md:px-7">
                  <span className="h-5 w-1 shrink-0 rounded-full bg-accent" />
                  <h3 className="asi-display text-xl text-navy md:text-2xl">
                    {category.category}
                  </h3>
                </div>
                <div className="divide-y divide-[#efe9dd] px-5 md:px-7">
                  {category.questions.map((faq, faqIndex) => (
                    <details key={faqIndex} className="group py-1">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-ui text-[0.96rem] font-semibold text-navy transition-colors hover:text-primary [&::-webkit-details-marker]:hidden">
                        <span>{faq.q}</span>
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-transform duration-300 group-open:rotate-180">
                          <ChevronDown className="h-4 w-4" />
                        </span>
                      </summary>
                      <div className="pb-5 pr-8 text-[0.93rem] leading-relaxed text-slate-600">
                        {faq.a}
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}

          <Reveal direction="up" delay={0.1}>
            <div className="flex flex-col items-center gap-4 pt-4 text-center">
              <p className="text-sm text-slate-600">
                Still have questions? We&apos;re here to help!
              </p>
              <Link
                to="/faqs"
                className="asi-outline-light-btn !py-2.5 !text-[0.72rem]"
              >
                View All FAQs
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </StripSection>

      {/* CTA */}
      <CtaBand
        title="Be Part of Our Story"
        description="Join SYPE Ministry and contribute your talents and profession to spreading the Gospel effectively across communities."
      >
        <Link to="/membership" className="asi-gold-btn">
          Join SYPE Today
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link to="/contact" className="asi-outline-btn">
          Contact Us
        </Link>
      </CtaBand>
    </Layout>
  );
}
