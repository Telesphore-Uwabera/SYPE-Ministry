import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { StripSection } from "@/components/AsiSection";
import Reveal from "@/components/Reveal";
import { resetCookieConsent } from "@/components/CookieConsent";
import { RotateCcw } from "lucide-react";

export default function Cookies() {
  const lastUpdated = "January 18, 2026";

  const sections = [
    {
      num: "1",
      title: "1. What Are Cookies?",
      body: (
        <>
          <p>
            Cookies are small text files that are placed on your computer or mobile device when
            you visit a website. They are widely used to make websites work more efficiently and
            provide information to website owners.
          </p>
          <p>
            Cookies allow a website to recognize your device and store some information about
            your preferences or past actions.
          </p>
        </>
      ),
    },
    {
      num: "2",
      title: "2. How We Use Cookies",
      body: (
        <>
          <p>SYPE Ministry uses cookies for the following purposes:</p>
          <ul>
            <li>
              <strong>Essential Cookies:</strong> Required for the website to function properly
            </li>
            <li>
              <strong>Analytics Cookies:</strong> Help us understand how visitors interact with
              our website
            </li>
            <li>
              <strong>Preference Cookies:</strong> Remember your settings and preferences
            </li>
            <li>
              <strong>Functional Cookies:</strong> Enable enhanced functionality and
              personalization
            </li>
          </ul>
        </>
      ),
    },
    {
      num: "3",
      title: "3. Types of Cookies We Use",
      body: (
        <>
          <div className="space-y-4">
            <div>
              <p className="font-semibold">Session Cookies</p>
              <p>
                These are temporary cookies that are deleted when you close your browser. They
                help maintain your session while navigating our website.
              </p>
            </div>
            <div>
              <p className="font-semibold">Persistent Cookies</p>
              <p>
                These cookies remain on your device for a set period or until you delete them.
                They help us remember your preferences and improve your experience on future
                visits.
              </p>
            </div>
            <div>
              <p className="font-semibold">Third-Party Cookies</p>
              <p>
                Some cookies are placed by third-party services that appear on our pages, such as
                YouTube embeds or analytics services. We do not control these cookies.
              </p>
            </div>
          </div>
        </>
      ),
    },
    {
      num: "4",
      title: "4. Specific Cookies We Use",
      body: (
        <div className="space-y-4">
          <div>
            <p className="font-semibold">Website Functionality</p>
            <p>
              We use cookies to ensure our website functions correctly and to remember your
              preferences, such as language settings.
            </p>
          </div>
          <div>
            <p className="font-semibold">Analytics</p>
            <p>
              We may use analytics cookies to understand how visitors use our website, which
              pages are most popular, and how users navigate through our site. This helps us
              improve our website&apos;s performance and user experience.
            </p>
          </div>
          <div>
            <p className="font-semibold">Social Media</p>
            <p>
              If you interact with social media features on our website (such as YouTube embeds),
              these services may set their own cookies. We do not control these cookies.
            </p>
          </div>
        </div>
      ),
    },
    {
      num: "5",
      title: "5. Managing Cookies",
      body: (
        <>
          <p>
            You have the right to accept or reject cookies. Most web browsers automatically
            accept cookies, but you can usually modify your browser settings to decline cookies
            if you prefer.
          </p>
          <p className="font-semibold">How to manage cookies in different browsers:</p>
          <ul>
            <li>
              <strong>Chrome:</strong> Settings → Privacy and security → Cookies and other site
              data
            </li>
            <li>
              <strong>Firefox:</strong> Options → Privacy &amp; Security → Cookies and Site Data
            </li>
            <li>
              <strong>Safari:</strong> Preferences → Privacy → Cookies and website data
            </li>
            <li>
              <strong>Edge:</strong> Settings → Cookies and site permissions → Cookies and site
              data
            </li>
          </ul>
          <p>
            Please note that disabling cookies may affect the functionality of our website and
            your user experience.
          </p>
        </>
      ),
    },
    {
      num: "6",
      title: "6. Third-Party Cookies",
      body: (
        <>
          <p>
            Some content on our website is provided by third parties, such as YouTube videos.
            These third parties may set their own cookies when you interact with their content.
            We do not control these cookies, and we recommend reviewing the privacy policies of
            these third-party services.
          </p>
          <p>Third-party services we may use include:</p>
          <ul>
            <li>YouTube (for video content)</li>
            <li>Analytics services (to understand website usage)</li>
          </ul>
        </>
      ),
    },
    {
      num: "7",
      title: "7. Cookie Consent",
      body: (
        <p>
          We display a cookie consent banner to help you understand and control non-essential
          cookies/technologies. You can accept or reject non-essential cookies at any time using
          the banner (or by resetting your preference above).
        </p>
      ),
    },
    {
      num: "8",
      title: "8. Updates to This Policy",
      body: (
        <p>
          We may update this Cookies Policy from time to time to reflect changes in our
          practices or for other operational, legal, or regulatory reasons. We will notify you
          of any material changes by posting the updated policy on this page.
        </p>
      ),
    },
  ];

  return (
    <Layout>
      <PageHero
        title="Cookies Policy"
        description="Learn about how we use cookies and similar technologies on our website."
      >
        <span className="rounded-sm border border-white/20 bg-white/10 px-3 py-1.5 font-ui text-[0.75rem] font-semibold text-white/85">
          Last updated: {lastUpdated}
        </span>
      </PageHero>

      <StripSection label="Cookies" tone="mist">
        <div className="mx-auto max-w-4xl space-y-5">
          <Reveal direction="up">
            <article className="relative overflow-hidden rounded-sm bg-gradient-to-r from-[#2e4a67] to-[#405d82] p-6 text-white md:p-8">
              <div className="asi-dots pointer-events-none absolute inset-0 opacity-35" />
              <div className="relative flex flex-col items-start gap-5 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="asi-display text-xl !text-white md:text-2xl">
                    Cookie Preferences
                  </h2>
                  <p className="mt-2 max-w-2xl text-[0.93rem] leading-relaxed text-white/85">
                    You can reset your cookie preference at any time. After resetting, the cookie
                    banner will appear again on your next visit.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    resetCookieConsent();
                    window.location.reload();
                  }}
                  className="asi-gold-btn shrink-0 whitespace-nowrap !py-2.5 !text-[0.72rem]"
                >
                  <RotateCcw className="h-4 w-4" />
                  Reset cookie preference
                </button>
              </div>
            </article>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-2">
            {sections.map((section, index) => (
              <Reveal
                key={section.num}
                direction="up"
                delay={Math.min(index, 5) * 0.05}
                className="h-full"
              >
                <article className="asi-panel flex h-full flex-col p-6">
                  <h2 className="asi-display mb-3 text-lg text-navy md:text-xl">
                    {section.title}
                  </h2>
                  <div className="asi-prose max-w-none text-[0.94rem]">{section.body}</div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal direction="up" delay={0.1}>
            <article className="relative overflow-hidden rounded-sm bg-[#172b45] p-6 text-white md:p-8">
              <div className="asi-dots pointer-events-none absolute inset-0 opacity-40" />
              <div className="relative">
                <h2 className="asi-display mb-3 text-xl !text-white md:text-2xl">
                  9. Contact Us
                </h2>
                <p className="text-[0.95rem] leading-relaxed text-white/85">
                  If you have any questions about our use of cookies, please contact us:
                </p>
                <p className="mt-4 font-ui text-[0.92rem] font-semibold leading-relaxed text-white">
                  Email: sypeministry@gmail.com
                  <br />
                  Phone: +250 780 430 990 / +250 785 073 847
                  <br />
                  Location: Kigali, Rwanda
                </p>
                <Link
                  to="/contact"
                  className="asi-outline-btn mt-6 !py-2.5 !text-[0.72rem]"
                >
                  Contact Us
                </Link>
              </div>
            </article>
          </Reveal>
        </div>
      </StripSection>
    </Layout>
  );
}
