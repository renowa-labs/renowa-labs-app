import { Footer } from "@/components/site/Footer";
import { Container } from "@/components/ui/Container";
import { CONTACT_EMAIL } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Meridian Privacy Policy",
  description: "How Renowa Labs handles information when you use Meridian: Birth Time Explorer.",
  path: "/privacy/meridian",
});

const sections = [
  {
    heading: "Birth details and life events",
    body: "Meridian stores the names, birth details, life events, and saved charts you enter in an on-device library. Renowa Labs does not receive this library. You can remove a profile and its life events in Meridian, or delete the app to remove its local library. You choose where to send any chart cards or reports you export.",
  },
  {
    heading: "City search",
    body: "Meridian can search its built-in city catalog offline. When it looks for additional places online, it sends the city search text to Apple Maps using MapKit. Apple handles that search under its own privacy policy.",
  },
  {
    heading: "Lifetime purchases",
    body: "Apple processes payments for Meridian Lifetime. Meridian uses RevenueCat to confirm purchases, restore them, and check whether Lifetime access is active. RevenueCat receives purchase and entitlement information associated with an anonymous app identifier. Meridian does not send RevenueCat your birth details or life events, and Renowa Labs does not receive your payment card details.",
  },
  {
    heading: "Support and privacy requests",
    body: "If you contact Renowa Labs, we use the information you provide to respond to your request. You can ask about retention, request deletion of information you shared with us, or contact us with a privacy question using the email below.",
  },
];

export default function MeridianPrivacyPage() {
  return (
    <>
      <main className="page-shell">
        <Container className="max-w-3xl pb-20">
          <h1 className="mt-5 text-4xl font-semibold text-[color:var(--foreground)] sm:text-6xl">Meridian privacy policy</h1>
          <p className="mt-4 text-sm text-[color:var(--muted-foreground)]">Effective December 2, 2026</p>
          <div className="mt-10 grid gap-8 text-sm leading-7 text-[color:var(--muted-foreground)]">
            <p>This policy applies to Meridian: Birth Time Explorer, published by Renowa Labs.</p>
            {sections.map(({ heading, body }) => (
              <section key={heading}>
                <h2 className="text-xl font-semibold text-[color:var(--foreground)]">{heading}</h2>
                <p className="mt-3">{body}</p>
              </section>
            ))}
            <p>
              <a className="text-[color:var(--foreground)] underline underline-offset-4" href={'mailto:' + CONTACT_EMAIL}>
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
