import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { StripSection } from "@/components/AsiSection";
import Reveal from "@/components/Reveal";

export default function Privacy() {
  const lastUpdated = "January 18, 2026";
  return (
    <Layout>
      <PageHero
        title="Privacy Policy"
        description="Your privacy is important to us. This policy explains how we collect, use, and protect your information."
      >
        <span className="rounded-sm border border-white/20 bg-white/10 px-3 py-1.5 font-ui text-[0.75rem] font-semibold text-white/85">
          Last updated: {lastUpdated}
        </span>
      </PageHero>

      <StripSection label="Privacy" tone="white">
        <div className="max-w-4xl space-y-5">
          <Reveal direction="up">
            <article className="asi-panel border-l-4 !border-l-primary p-6 md:p-8">
              <h2 className="asi-display mb-3 text-xl text-navy md:text-2xl">
                1. Introduction
              </h2>
              <div className="asi-prose max-w-none">
                <p>
                  SYPE Ministry (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) is
                  committed to protecting your privacy. This Privacy Policy explains how we
                  collect, use, disclose, and safeguard your information when you visit our
                  website and use our services.
                </p>
              </div>
            </article>
          </Reveal>

          <Reveal direction="up" delay={0.04}>
            <article className="asi-panel p-6 md:p-8">
              <h2 className="asi-display mb-3 text-xl text-navy md:text-2xl">
                2. Information We Collect
              </h2>
              <div className="asi-prose max-w-none">
                <p className="font-semibold">Personal Information:</p>
                <ul>
                  <li>Name and contact information (email, phone number)</li>
                  <li>Membership information and registration details</li>
                  <li>Donation and contribution records</li>
                  <li>Communication preferences</li>
                </ul>
                <p className="font-semibold">Automatically Collected Information:</p>
                <ul>
                  <li>Browser type and version</li>
                  <li>IP address and location data</li>
                  <li>Pages visited and time spent on our website</li>
                  <li>Referring website addresses</li>
                </ul>
              </div>
            </article>
          </Reveal>

          <Reveal direction="up" delay={0.06}>
            <article className="asi-panel p-6 md:p-8">
              <h2 className="asi-display mb-3 text-xl text-navy md:text-2xl">
                3. How We Use Your Information
              </h2>
              <div className="asi-prose max-w-none">
                <p>We use the information we collect to:</p>
                <ul>
                  <li>Process and manage your membership</li>
                  <li>Communicate with you about ministry activities and events</li>
                  <li>Send you newsletters and updates (with your consent)</li>
                  <li>Process donations and contributions</li>
                  <li>Improve our website and services</li>
                  <li>Respond to your inquiries and requests</li>
                  <li>Comply with legal obligations</li>
                </ul>
              </div>
            </article>
          </Reveal>

          <Reveal direction="up" delay={0.08}>
            <article className="asi-panel p-6 md:p-8">
              <h2 className="asi-display mb-3 text-xl text-navy md:text-2xl">
                4. Information Sharing and Disclosure
              </h2>
              <div className="asi-prose max-w-none">
                <p>
                  We do not sell, trade, or rent your personal information to third parties. We
                  may share your information only in the following circumstances:
                </p>
                <ul>
                  <li>With your explicit consent</li>
                  <li>To comply with legal obligations or court orders</li>
                  <li>To protect our rights, property, or safety</li>
                  <li>
                    With service providers who assist us in operating our website (under strict
                    confidentiality agreements)
                  </li>
                </ul>
                <p>
                  Examples of service providers may include email delivery services used to send
                  confirmations, newsletters, and donation receipts.
                </p>
              </div>
            </article>
          </Reveal>

          <Reveal direction="up" delay={0.1}>
            <article className="asi-panel p-6 md:p-8">
              <h2 className="asi-display mb-3 text-xl text-navy md:text-2xl">
                5. Data Security
              </h2>
              <div className="asi-prose max-w-none">
                <p>
                  We implement appropriate technical and organizational security measures to
                  protect your personal information against unauthorized access, alteration,
                  disclosure, or destruction. However, no method of transmission over the internet
                  or electronic storage is 100% secure, and we cannot guarantee absolute security.
                </p>
              </div>
            </article>
          </Reveal>

          <Reveal direction="up" delay={0.12}>
            <article className="asi-panel p-6 md:p-8">
              <h2 className="asi-display mb-3 text-xl text-navy md:text-2xl">
                6. Cookies and Tracking Technologies
              </h2>
              <div className="asi-prose max-w-none">
                <p>
                  Our website may use cookies and similar tracking technologies to enhance your
                  experience. For detailed information about our use of cookies, please refer to
                  our{" "}
                  <Link to="/cookies" className="text-primary underline underline-offset-4">
                    Cookies Policy
                  </Link>
                  .
                </p>
              </div>
            </article>
          </Reveal>

          <Reveal direction="up" delay={0.14}>
            <article className="asi-panel p-6 md:p-8">
              <h2 className="asi-display mb-3 text-xl text-navy md:text-2xl">
                7. Your Rights
              </h2>
              <div className="asi-prose max-w-none">
                <p>You have the right to:</p>
                <ul>
                  <li>Access and receive a copy of your personal information</li>
                  <li>Request correction of inaccurate or incomplete information</li>
                  <li>Request deletion of your personal information</li>
                  <li>Object to or restrict processing of your information</li>
                  <li>Withdraw consent at any time (where applicable)</li>
                  <li>Opt-out of marketing communications</li>
                </ul>
                <p>
                  To exercise these rights, please contact us using the information provided at
                  the end of this policy.
                </p>
              </div>
            </article>
          </Reveal>

          <Reveal direction="up" delay={0.16}>
            <article className="asi-panel p-6 md:p-8">
              <h2 className="asi-display mb-3 text-xl text-navy md:text-2xl">
                8. Data Retention
              </h2>
              <div className="asi-prose max-w-none">
                <p>
                  We retain your personal information only for as long as necessary to fulfill the
                  purposes outlined in this Privacy Policy, unless a longer retention period is
                  required or permitted by law. When we no longer need your information, we will
                  securely delete or anonymize it.
                </p>
              </div>
            </article>
          </Reveal>

          <Reveal direction="up" delay={0.18}>
            <article className="asi-panel p-6 md:p-8">
              <h2 className="asi-display mb-3 text-xl text-navy md:text-2xl">
                9. Children&apos;s Privacy
              </h2>
              <div className="asi-prose max-w-none">
                <p>
                  Our website is not intended for children under the age of 18. We do not
                  knowingly collect personal information from children. If you believe we have
                  inadvertently collected information from a child, please contact us immediately.
                </p>
              </div>
            </article>
          </Reveal>

          <Reveal direction="up" delay={0.2}>
            <article className="asi-panel p-6 md:p-8">
              <h2 className="asi-display mb-3 text-xl text-navy md:text-2xl">
                10. Third-Party Links
              </h2>
              <div className="asi-prose max-w-none">
                <p>
                  Our website may contain links to third-party websites. We are not responsible
                  for the privacy practices or content of these external sites. We encourage you
                  to review the privacy policies of any third-party sites you visit.
                </p>
              </div>
            </article>
          </Reveal>

          <Reveal direction="up" delay={0.22}>
            <article className="asi-panel p-6 md:p-8">
              <h2 className="asi-display mb-3 text-xl text-navy md:text-2xl">
                11. Changes to This Privacy Policy
              </h2>
              <div className="asi-prose max-w-none">
                <p>
                  We may update this Privacy Policy from time to time. We will notify you of any
                  changes by posting the new Privacy Policy on this page and updating the
                  &ldquo;Last updated&rdquo; date. You are advised to review this Privacy Policy
                  periodically for any changes.
                </p>
              </div>
            </article>
          </Reveal>

          <Reveal direction="up" delay={0.24}>
            <article className="relative overflow-hidden rounded-sm bg-[#172b45] p-6 text-white md:p-8">
              <div className="asi-dots pointer-events-none absolute inset-0 opacity-40" />
              <div className="relative">
                <h2 className="asi-display mb-3 text-xl !text-white md:text-2xl">
                  12. Contact Us
                </h2>
                <p className="text-[0.95rem] leading-relaxed text-white/85">
                  If you have any questions or concerns about this Privacy Policy or our data
                  practices, please contact us:
                </p>
                <p className="mt-4 font-ui text-[0.92rem] font-semibold leading-relaxed text-white">
                  Email: sypeministry@gmail.com
                  <br />
                  Phone: +250 780 430 990 / +250 785 073 847
                  <br />
                  Location: Kigali, Rwanda
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </StripSection>
    </Layout>
  );
}
