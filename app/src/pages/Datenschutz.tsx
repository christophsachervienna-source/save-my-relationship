import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const Datenschutz = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-primary py-8">
        <div className="container mx-auto px-6">
          <button
            onClick={() => navigate("/")}
            className="font-body text-primary-foreground/60 hover:text-primary-foreground text-sm mb-4 flex items-center gap-1 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
          <h1 className="font-display text-3xl text-primary-foreground">
            Privacy Policy
          </h1>
        </div>
      </div>

      <div className="container mx-auto px-6 py-16 max-w-2xl">
        <div className="prose prose-sm font-body text-muted-foreground space-y-6">
          <section>
            <h2 className="font-display text-xl text-foreground">
              1. Privacy at a Glance
            </h2>
            <p>
              The following information provides a simple overview of what
              happens to your personal data when you visit this website.
              Personal data is any data that can be used to personally
              identify you.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-foreground">
              2. Data Controller
            </h2>
            <p>
              Christoph Sacher
              <br />
              Carrer l'Esperanca, 32
              <br />
              07590 Cala Agulla, Illes Balears
              <br />
              Spain
              <br />
              Email: office@christophsacher.com
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-foreground">
              3. Data Collection on This Website
            </h2>

            <h3 className="font-display text-lg text-foreground mt-4">
              Relationship Assessment
            </h3>
            <p>
              When you complete the Relationship Assessment on this website,
              your answers are processed locally in your browser and a result
              is calculated. Your answers are not stored on a server. If you
              voluntarily provide your email address, it will be used together
              with your results to send you a summary via email. The email is
              sent through the service Resend (resend.com).
            </p>

            <h3 className="font-display text-lg text-foreground mt-4">
              Contact / Consultation Request
            </h3>
            <p>
              When you request a consultation through the booking form, your
              name, email address, optionally your phone number, and your
              preferred appointment time are forwarded to me. I use this data
              exclusively to contact you and schedule an appointment.
            </p>

            <h3 className="font-display text-lg text-foreground mt-4">
              Email Delivery
            </h3>
            <p>
              For sending emails, I use the service Resend (Resend, Inc.,
              USA). Resend processes your email address solely for the purpose
              of email delivery. For more information, please see the{" "}
              <a
                href="https://resend.com/legal/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                Resend Privacy Policy
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-foreground">
              4. Web Analytics (Vercel Analytics)
            </h2>
            <p>
              This website uses Vercel Analytics, an analytics service provided
              by Vercel Inc. (USA). Vercel Analytics collects anonymized
              performance data such as page load times and Web Vitals. No
              cookies are set and no personal data (e.g., IP addresses) is
              stored. The processing serves to improve website performance.
              Legal basis: Art.&nbsp;6(1)(f) GDPR (legitimate interest). For
              more information, please see the{" "}
              <a
                href="https://vercel.com/docs/analytics/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                Vercel Analytics Privacy Policy
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-foreground">
              5. Cookies
            </h2>
            <p>
              This website uses cookies and similar technologies. On your first
              visit, you will be asked for your consent via a cookie banner.
              You can change your settings at any time using the "Cookie
              Settings" link in the footer.
            </p>

            <h3 className="font-display text-lg text-foreground mt-4">
              Essential Cookies
            </h3>
            <p>
              These cookies are required for the website to function properly
              (e.g., storing your cookie preferences). They cannot be
              deactivated. Legal basis: Art.&nbsp;6(1)(b) GDPR.
            </p>

            <h3 className="font-display text-lg text-foreground mt-4">
              Marketing Cookies
            </h3>
            <p>
              Marketing cookies are set by Google Ads to measure the
              effectiveness of advertising campaigns and to show you relevant
              ads. These cookies are only set with your explicit consent.
              Legal basis: Art.&nbsp;6(1)(a) GDPR (consent).
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-foreground">
              6. Hosting
            </h2>
            <p>
              This website is hosted by Vercel Inc. (340 S Lemon Ave #4133,
              Walnut, CA 91789, USA). When accessing the website, Vercel may
              collect technical data such as your IP address, browser type, and
              the time of access. For more information, please see the{" "}
              <a
                href="https://vercel.com/legal/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                Vercel Privacy Policy
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-foreground">
              7. Your Rights
            </h2>
            <p>You have the right at any time to:</p>
            <ul className="list-disc list-inside space-y-1 mt-2">
              <li>Access information about your stored data</li>
              <li>Rectification of inaccurate data</li>
              <li>Erasure of your data</li>
              <li>Restriction of processing</li>
              <li>Data portability</li>
              <li>Object to processing</li>
            </ul>
            <p className="mt-2">
              Simply contact me via email to exercise these rights. You also
              have the right to lodge a complaint with a data protection
              supervisory authority.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-foreground">
              8. Google Ads & Conversion Tracking
            </h2>
            <p>
              This website uses Google Ads, a service provided by Google
              Ireland Limited (Gordon House, Barrow Street, Dublin 4, Ireland).
            </p>

            <h3 className="font-display text-lg text-foreground mt-4">
              Conversion Tracking
            </h3>
            <p>
              When you arrive at our website through a Google ad, Google Ads
              places a cookie on your device (conversion cookie). This cookie
              is used to measure the success of our advertising campaigns —
              for example, whether you completed the Relationship Assessment or
              requested a consultation. The collected data is anonymized by
              Google and provided to us only in aggregated form. We do not
              learn which specific users arrived via an ad.
            </p>
            <p>
              Conversion tracking is only activated if you have consented to
              the "Marketing" category via the cookie banner. Legal basis:
              Art.&nbsp;6(1)(a) GDPR (consent).
            </p>

            <h3 className="font-display text-lg text-foreground mt-4">
              Opt-out
            </h3>
            <p>
              You can withdraw your consent at any time using the "Cookie
              Settings" link in the footer. Additionally, you can disable
              personalized advertising in your{" "}
              <a
                href="https://adssettings.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                Google Ads Settings
              </a>{" "}
              . For more information, please see the{" "}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                Google Privacy Policy
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Datenschutz;
