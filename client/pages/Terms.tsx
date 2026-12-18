import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { StripSection } from "@/components/AsiSection";
import Reveal from "@/components/Reveal";

export default function Terms() {
  const lastUpdated = "January 18, 2026";
  return (
    <Layout>
      <PageHero
        title="Terms and Conditions"
        description="Please read these terms carefully before using our website and services."
      >
        <span className="rounded-sm border border-white/20 bg-white/10 px-3 py-1.5 font-ui text-[0.75rem] font-semibold text-white/85">
          Last updated: {lastUpdated}
        </span>
      </PageHero>

      <StripSection label="Terms" tone="ivory">
        <div className="mx-auto max-w-4xl">
          <Reveal direction="up">
            <article className="overflow-hidden rounded-sm border border-[#e7e0d4] bg-white">
              <div className="border-b border-[#efe9dd] bg-[#fbfaf7] px-6 py-5 md:px-9">
                <h2 className="asi-display text-xl text-navy md:text-2xl">
                  1. Acceptance of Terms
                </h2>
              </div>
              <div className="asi-prose max-w-none px-6 py-6 md:px-9">
                <p>
                  By accessing and using the SYPE Ministry website, you accept and agree to be
                  bound by the terms and provision of this agreement. If you do not agree to
                  abide by the above, please do not use this service.
                </p>
              </div>
            </article>
          </Reveal>

          <div className="mt-5 space-y-5">
            {[
              {
                num: "02",
                title: "2. Use License",
                body: (
                  <>
                    <p>
                      Permission is granted to temporarily download one copy of the materials on
                      SYPE Ministry&apos;s website for personal, non-commercial transitory
                      viewing only. This is the grant of a license, not a transfer of title, and
                      under this license you may not:
                    </p>
                    <ul>
                      <li>Modify or copy the materials</li>
                      <li>
                        Use the materials for any commercial purpose or for any public display
                      </li>
                      <li>
                        Attempt to decompile or reverse engineer any software contained on the
                        website
                      </li>
                      <li>
                        Remove any copyright or other proprietary notations from the materials
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                num: "03",
                title: "3. Membership Terms",
                body: (
                  <>
                    <p>Membership in SYPE Ministry is subject to the following conditions:</p>
                    <ul>
                      <li>
                        Members must be active Seventh-day Adventist members from Adventist
                        Student Associations (ASSAs)
                      </li>
                      <li>
                        Members must demonstrate commitment to SYPE&apos;s mission and purpose
                      </li>
                      <li>Membership is invitation-based and subject to approval</li>
                      <li>
                        Members are expected to participate actively in ministry activities
                      </li>
                      <li>
                        SYPE Ministry reserves the right to revoke membership for violations of
                        these terms
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                num: "04",
                title: "4. Content and Intellectual Property",
                body: (
                  <>
                    <p>
                      All content on this website, including but not limited to text, graphics,
                      logos, images, audio clips, digital downloads, and software, is the
                      property of SYPE Ministry or its content suppliers and is protected by
                      international copyright laws.
                    </p>
                    <p>
                      You may not reproduce, distribute, modify, create derivative works of,
                      publicly display, publicly perform, republish, download, store, or
                      transmit any of the material on our website without prior written consent
                      from SYPE Ministry.
                    </p>
                  </>
                ),
              },
              {
                num: "05",
                title: "5. User Conduct",
                body: (
                  <>
                    <p>Users agree not to:</p>
                    <ul>
                      <li>
                        Use the website in any way that violates any applicable law or regulation
                      </li>
                      <li>
                        Transmit any material that is defamatory, offensive, or otherwise
                        objectionable
                      </li>
                      <li>
                        Interfere with or disrupt the website or servers connected to the website
                      </li>
                      <li>
                        Attempt to gain unauthorized access to any portion of the website
                      </li>
                      <li>
                        Use automated systems to access the website without permission
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                num: "06",
                title: "6. Donations and Contributions",
                body: (
                  <>
                    <p>
                      All donations and contributions to SYPE Ministry are voluntary and
                      non-refundable. Donations are used to support evangelism projects and
                      ministry activities as determined by the ministry leadership.
                    </p>
                    <p>
                      SYPE Ministry is committed to transparency and will use donated funds in
                      accordance with our stated mission and purpose.
                    </p>
                    <p>
                      When you submit a donation form on our website, we may send you a
                      confirmation email and (after verification) an official receipt.
                    </p>
                  </>
                ),
              },
              {
                num: "07",
                title: "7. Disclaimer",
                body: (
                  <p>
                    The materials on SYPE Ministry&apos;s website are provided on an &apos;as
                    is&apos; basis. SYPE Ministry makes no warranties, expressed or implied, and
                    hereby disclaims and negates all other warranties including, without
                    limitation, implied warranties or conditions of merchantability, fitness for
                    a particular purpose, or non-infringement of intellectual property or other
                    violation of rights.
                  </p>
                ),
              },
              {
                num: "08",
                title: "8. Limitations",
                body: (
                  <p>
                    In no event shall SYPE Ministry or its suppliers be liable for any damages
                    (including, without limitation, damages for loss of data or profit, or due
                    to business interruption) arising out of the use or inability to use the
                    materials on SYPE Ministry&apos;s website, even if SYPE Ministry or a SYPE
                    Ministry authorized representative has been notified orally or in writing of
                    the possibility of such damage.
                  </p>
                ),
              },
              {
                num: "09",
                title: "9. Revisions and Errata",
                body: (
                  <p>
                    The materials appearing on SYPE Ministry&apos;s website could include
                    technical, typographical, or photographic errors. SYPE Ministry does not
                    warrant that any of the materials on its website are accurate, complete, or
                    current. SYPE Ministry may make changes to the materials contained on its
                    website at any time without notice.
                  </p>
                ),
              },
              {
                num: "10",
                title: "10. Links to Third-Party Sites",
                body: (
                  <p>
                    SYPE Ministry has not reviewed all of the sites linked to our website and is
                    not responsible for the contents of any such linked site. The inclusion of
                    any link does not imply endorsement by SYPE Ministry of the site. Use of any
                    such linked website is at the user&apos;s own risk.
                  </p>
                ),
              },
              {
                num: "11",
                title: "11. Modifications to Terms",
                body: (
                  <p>
                    SYPE Ministry may revise these terms of service for its website at any time
                    without notice. By using this website you are agreeing to be bound by the
                    then current version of these terms of service.
                  </p>
                ),
              },
              {
                num: "12",
                title: "12. Governing Law",
                body: (
                  <p>
                    These terms and conditions are governed by and construed in accordance with
                    the laws of Rwanda and you irrevocably submit to the exclusive jurisdiction
                    of the courts in that location.
                  </p>
                ),
              },
            ].map((section, index) => (
              <Reveal key={section.title} direction="up" delay={Math.min(index, 5) * 0.04}>
                <article className="rounded-sm border border-[#e7e0d4] bg-white p-6 md:p-8">
                  <div className="mb-4 border-b border-[#efe9dd] pb-3">
                    <h2 className="asi-display text-xl text-navy md:text-2xl">
                      {section.title}
                    </h2>
                  </div>
                  <div className="asi-prose max-w-none">{section.body}</div>
                </article>
              </Reveal>
            ))}

            <Reveal direction="up" delay={0.1}>
              <article className="relative overflow-hidden rounded-sm bg-gradient-to-r from-[#172b45] via-[#2e4a67] to-[#405d82] p-6 text-white md:p-8">
                <div className="asi-dots pointer-events-none absolute inset-0 opacity-40" />
                <div className="relative">
                  <h2 className="asi-display mb-3 text-xl !text-white md:text-2xl">
                    13. Contact Information
                  </h2>
                  <p className="text-[0.95rem] leading-relaxed text-white/85">
                    If you have any questions about these Terms and Conditions, please contact
                    us at:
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
        </div>
      </StripSection>
    </Layout>
  );
}
