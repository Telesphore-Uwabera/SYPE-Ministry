import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { StripSection, SectionIntro, CtaBand } from "@/components/AsiSection";
import Reveal from "@/components/Reveal";
import { ChevronDown, MessageCircle, ArrowRight } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { buildApiUrl } from "@/lib/apiConfig";

type ApiFAQ = {
  id: string;
  category: string;
  question: string;
  answer: string;
  order: number;
};

type FaqSection = {
  category: string;
  questions: { q: string; a: React.ReactNode }[];
};

const fallbackFaqs: FaqSection[] = [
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
              used for communication, coordination, and sharing approved evangelism
              materials.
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

export default function FAQs() {
  const [items, setItems] = useState<ApiFAQ[]>([]);
  const [loading, setLoading] = useState(true);
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  useEffect(() => {
    const fetchFaqs = async () => {
      try {
        const apiUrl = buildApiUrl("/api/faqs");
        const res = await fetch(apiUrl, { cache: "no-store" });
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const data = await res.json();
        setItems(Array.isArray(data) ? data : []);
      } catch (e) {
        console.error("Failed to fetch FAQs:", e);
        setItems([]);
      } finally {
        setLoading(false);
      }
    };
    fetchFaqs();
  }, []);

  const grouped = useMemo<FaqSection[]>(() => {
    const map = new Map<string, ApiFAQ[]>();
    for (const f of items) {
      const key = (f.category || "General").trim() || "General";
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(f);
    }
    return Array.from(map.entries())
      .map(([category, questions]) => ({
        category,
        questions: questions
          .slice()
          .sort((a, b) => (a.order ?? 0) - (b.order ?? 0) || a.question.localeCompare(b.question))
          .map((q) => ({ q: q.question, a: q.answer })),
      }))
      .sort((a, b) => a.category.localeCompare(b.category));
  }, [items]);

  const sections = grouped.length > 0 ? grouped : fallbackFaqs;

  return (
    <Layout>
      <div id="faqs" className="scroll-mt-20">
        <PageHero
          title="Frequently Asked Questions"
          description="Find answers to common questions about SYPE Ministry, membership, activities, and more."
        >
          <a
            href="https://chat.whatsapp.com/DIKintfrZjbARzYMQ1SQbN"
            target="_blank"
            rel="noopener noreferrer"
            className="asi-sage-btn"
          >
            <MessageCircle className="h-4 w-4" />
            Join the training WhatsApp group
          </a>
        </PageHero>

        <StripSection label="Answers" tone="ivory">
          <SectionIntro
            title="Common Questions"
          />

          <div className="mt-10 space-y-6">
            {loading ? (
              <div className="rounded-sm border border-dashed border-border bg-white/70 px-6 py-12 text-center text-sm text-slate-600">
                Loading FAQs...
              </div>
            ) : sections.length === 0 ? (
              <div className="rounded-sm border border-dashed border-border bg-white/70 px-6 py-12 text-center text-sm text-slate-600">
                No FAQs available yet.
              </div>
            ) : (
              sections.map((category, categoryIndex) => (
                <Reveal key={categoryIndex} direction="up" delay={Math.min(categoryIndex, 4) * 0.06}>
                  <div className="overflow-hidden rounded-sm border border-[#e7e0d4] bg-white">
                    <div className="flex items-center gap-3 border-b border-[#efe9dd] bg-[#fbfaf7] px-5 py-4 md:px-7">
                      <span className="h-5 w-1 shrink-0 rounded-full bg-accent" />
                      <h3 className="asi-display text-xl text-navy md:text-2xl">
                        {category.category}
                      </h3>
                    </div>
                    <div className="divide-y divide-[#efe9dd] px-5 md:px-7">
                      {category.questions.map((faq, faqIndex) => {
                        const faqKey = `${categoryIndex}-${faqIndex}`;
                        return (
                          <details
                            key={faqIndex}
                            className="group py-1"
                            open={openFaq === faqKey}
                          >
                            <summary
                              onClick={(e) => {
                                e.preventDefault();
                                setOpenFaq((current) => (current === faqKey ? null : faqKey));
                              }}
                              className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-ui text-[0.98rem] font-semibold text-navy transition-colors hover:text-primary [&::-webkit-details-marker]:hidden"
                            >
                              <span>{faq.q}</span>
                              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-transform duration-300 group-open:rotate-180">
                                <ChevronDown className="h-4 w-4" />
                              </span>
                            </summary>
                            <div className="pb-5 pr-8 text-[0.94rem] leading-relaxed text-slate-600">
                              {faq.a}
                            </div>
                          </details>
                        );
                      })}
                    </div>
                  </div>
                </Reveal>
              ))
            )}
          </div>
        </StripSection>

        {/* Still Have Questions */}
        <CtaBand
          title="Still Have Questions?"
          description={
            <>
              <span className="block">
                If you couldn&apos;t find the answer you&apos;re looking for, we&apos;re here to
                help! Contact us and we&apos;ll get back to you as soon as possible.
              </span>
              <span className="mt-4 block text-sm font-semibold text-white/90 md:text-base">
                Email: sypeministry@gmail.com
                <br />
                Phone: +250 780 430 990 / +250 785 073 847
                <br />
                Location: Kigali, Rwanda
              </span>
            </>
          }
        >
          <Link to="/contact" className="asi-gold-btn">
            Contact Us
            <ArrowRight className="h-4 w-4" />
          </Link>
        </CtaBand>
      </div>
    </Layout>
  );
}
