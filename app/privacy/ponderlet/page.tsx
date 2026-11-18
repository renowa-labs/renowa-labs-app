import Link from "next/link";
import { Footer } from "@/components/site/Footer";
import { Container } from "@/components/ui/Container";
import { CONTACT_EMAIL } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Ponderlet Privacy Policy",
  description: "How Ponderlet handles local saves, optional feedback and usage sharing, advertisements, purchases, and privacy requests.",
  path: "/privacy/ponderlet",
});

const linkClass = "text-[color:var(--foreground)] underline underline-offset-4";
const headingClass = "text-xl font-semibold text-[color:var(--foreground)]";

export default function PonderletPrivacyPage() {
  return (
    <>
      <main className="page-shell">
        <Container className="max-w-3xl pb-20">
          <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[color:var(--muted-foreground)]">Ponderlet</p>
          <h1 className="mt-5 text-4xl font-semibold text-[color:var(--foreground)] sm:text-6xl">Privacy Policy</h1>
          <p className="mt-5 text-sm text-[color:var(--muted-foreground)]">Effective 18 November 2026</p>
          <div className="mt-10 grid gap-8 text-sm leading-7 text-[color:var(--muted-foreground)]">
            <section className="grid gap-3">
              <h2 className={headingClass}>About this policy</h2>
              <p>Renowa Labs provides Ponderlet. This policy explains how information is handled when you play Ponderlet or contact us about it. For privacy questions, contact <a className={linkClass} href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
              <p>This policy covers the Ponderlet mobile app and support for it. Visits to the Renowa Labs website are covered by the separate <Link className={linkClass} href="/privacy">website privacy notice</Link>, including website analytics.</p>
            </section>
            <section className="grid gap-3">
              <h2 className={headingClass}>Playing Ponderlet</h2>
              <p>Ponderlet works without an account. Puzzle progress, saved boards, moves, notes, hints, scores, Daily results, preferences, and lesson progress are stored locally on your device. Ponderlet does not send saved boards or your full gameplay history to Renowa Labs during normal play.</p>
              <p>Available features depend on your app version and whether advertising, purchases, or optional usage sharing are enabled in that build. The app does not request access to your location services, contacts, camera, photo library, or microphone. The advertising and purchase services described below are separate from our optional usage-sharing switch.</p>
            </section>
            <section className="grid gap-3">
              <h2 className={headingClass}>Advertisements and optional rewards</h2>
              <p>In the ad-supported version, Google AdMob provides a small advertisement below the game area and optional rewarded advertisements. Collection games, Daily challenges, and tutorials remain free. Each puzzle includes three free individual hints; a rewarded advertisement can add three more for that puzzle. Optional advertisements can also unlock a bonus mosaic or walkthrough. Rewards are granted after the provider confirms they were earned. Local allowances do not reset when restarting a puzzle.</p>
              <p>Before requesting advertisements, the app uses Google&apos;s User Messaging Platform to gather applicable privacy choices. Requests are configured for non-personalized advertisements and a general-audience content rating. Non-personalized advertisements still process data. Google may process IP-derived coarse location, device or app identifiers, advertisement views and interactions, other product interactions, crash information, and performance diagnostics for advertising, analytics, fraud prevention, and service operation. We do not send boards, answers, move sequences, or support-message text to the advertising service.</p>
              <p>The app does not request Apple&apos;s advertising tracking authorization or supply IDFA itself. It is not configured for personalized advertising or cross-company tracking. Where available, review or change advertising privacy choices in Settings. Declining optional usage sharing does not control the separate processing necessary for advertisements. Read <a className={linkClass} href="https://policies.google.com/privacy">Google&apos;s privacy policy</a> for the provider&apos;s practices.</p>
            </section>
            <section className="grid gap-3">
              <h2 className={headingClass}>One-time purchases</h2>
              <p>Where available, Ponderlet Plus is a one-time purchase that removes gameplay advertisements and includes unlimited individual hints, the bonus Mosaic Collection, and walkthroughs. Payments are handled by Apple or Google. RevenueCat validates purchase access, supports restoration, and handles entitlement updates. It processes a randomly generated app user identifier, purchase and transaction history, product details, and app or device context needed for those functions and its purchase analytics.</p>
              <p>We do not create an app account or send RevenueCat your name, email address, puzzle board, or support message. The purchase identifier can link transactions even though no name or email is supplied. Purchases may be restored using the same eligible store account. Refunds can remove Plus access while keeping local puzzle progress. Advertisement-earned unlocks are saved on the device and are not promised to transfer after reinstalling or to another device. Read <a className={linkClass} href="https://www.revenuecat.com/privacy">RevenueCat&apos;s privacy policy</a> for its practices.</p>
            </section>
            <section className="grid gap-3">
              <h2 className={headingClass}>Optional usage sharing</h2>
              <p>This feature is available only in builds connected to our usage service and is off by default. If you enable Share basic usage in Settings, the app sends basic events to our first-party service: tutorial starts and outcomes, the first unaided success in each game after opting in, puzzle starts and observed exits, and one visit per local day. These counts help us understand learning and return visits; they are not cross-device people counts.</p>
              <p>An event includes a random submission identifier to prevent retry duplicates, an event name, local event date, the date sharing was enabled, app version, and relevant game, broad play mode, or outcome. It does not include puzzle identifiers, boards, answers, move sequences, feedback text, names, email addresses, advertisement identifiers, or a persistent device or user identifier. We do not use these events for advertising or tracking across other companies&apos; apps or websites.</p>
              <p>Heroku hosting and MongoDB Atlas storage process these events. Network infrastructure necessarily processes the connection IP address. The application does not store an IP address or its hash inside usage events. Separate keyed network abuse counters expire after two hours; providers may retain connection information in their own operational and security logs.</p>
              <p>The app queues at most 100 unsent events and drops queued events older than seven days. Turning sharing off stops new collection, cancels active requests, and deletes the local queue and cohort. Previously accepted server events have a 30-day expiry index; database deletion runs asynchronously. Because events have no account or persistent device identity, we cannot reliably identify every historical event belonging to one person.</p>
            </section>
            <section className="grid gap-3">
              <h2 className={headingClass}>Optional feedback</h2>
              <p>If you choose Send feedback or Report a problem and press Send, we receive your message, a randomly generated submission identifier, the app version, and the operating-system name and version. A problem report also includes the game name and its public puzzle identifier, such as the puzzle number, Daily date, or Block seed. The report does not attach your board, answers, photos, or full play history.</p>
              <p>The feedback service receives the IP address used to connect to it. Our application server converts that address into a keyed hash and stores the hash with the report and its receipt time. We use it to limit abusive submissions. A hash is a pseudonymous network identifier. Our hosting providers may also process connection information in their operational and security logs.</p>
              <p>Feedback is optional. Please include only information needed to explain your question or problem and avoid unnecessary personal or sensitive information. If you include personal information in the message, we receive that information with the message.</p>
              <p>Unsent feedback drafts are saved locally so you can return to them. After a successful send, the app clears the corresponding draft. Closing the composer before sending keeps the draft on your device.</p>
              <p>If you contact us by email, we receive the message and sender information supplied by your email service, which may include your name and email address.</p>
            </section>
            <section className="grid gap-3">
              <h2 className={headingClass}>How we use information</h2>
              <p>We use support information to investigate feedback, fix reported problems, respond when contact details are available, and protect the feedback service from abuse. We do not sell support information, use it for targeted advertising, or share it with data brokers.</p>
            </section>
            <section className="grid gap-3">
              <h2 className={headingClass}>Service providers and disclosure</h2>
              <p>The feedback API runs on Heroku, a Salesforce service. Feedback submissions are stored using MongoDB Atlas. Our email service handles messages sent to our support address. We use these services for hosting, storage, security, support, and optional first-party measurement where enabled. Google AdMob and RevenueCat separately process information for advertisements and purchases as described above. Their privacy and processing terms also apply to their services. We require service providers handling information on our behalf to provide at least the same protection described in this policy and required by applicable data-protection requirements.</p>
              <p>Service providers may process information in countries other than your own. We may disclose information where required by applicable law or where necessary to protect the service, its users, or legal rights.</p>
            </section>
            <section className="grid gap-3">
              <h2 className={headingClass}>Retention and deletion</h2>
              <p>Local progress and preferences remain until the app&apos;s data is removed. Your operating system may include app data in a device backup according to your device and backup settings. Deleting the app may leave a previously created backup.</p>
              <p>Submitted feedback is retained until it is manually deleted. The feedback service currently has no automatic deletion period. To request deletion or ask about information we hold, email <a className={linkClass} href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Include the approximate date and enough of the message to help us locate it. Please avoid sending additional sensitive information.</p>
              <p>Removing the app does not remove feedback or usage events already sent to us, store transaction records, or records retained by advertising and purchase providers. Purchase and advertising records follow the applicable provider and store retention policies and legal obligations. We may retain information where required for legal obligations or to handle an unresolved security or support matter.</p>
              <p>Depending on your location, you may have rights to request access, correction, restriction, or objection to processing of personal information. Contact us to exercise applicable rights. You may also have the right to raise a concern with your local data-protection authority.</p>
            </section>
            <section className="grid gap-3">
              <h2 className={headingClass}>Children</h2>
              <p>Ponderlet&apos;s puzzles can be played without providing personal information. A parent or guardian can contact us if a child has submitted personal information through feedback and ask for its deletion.</p>
            </section>
            <section className="grid gap-3">
              <h2 className={headingClass}>Security</h2>
              <p>The app sends feedback and optional usage events through HTTPS. Access to feedback storage is restricted to operating and supporting the service. Transmission and storage carry security risks despite these measures.</p>
            </section>
            <section className="grid gap-3">
              <h2 className={headingClass}>Changes and contact</h2>
              <p>We may update this policy when the app or our practices change. The effective date above identifies the latest version. For privacy questions and requests, contact <a className={linkClass} href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
              <p>For help with the app, visit <Link className={linkClass} href="/support/ponderlet">Ponderlet Support</Link>.</p>
            </section>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
