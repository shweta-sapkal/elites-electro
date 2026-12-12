import Seo from '../components/Seo'
import { PageHero } from '../components/ui'
import { CONTACT, SITE, asset } from '../config/site'
export default function Privacy() {
  return (
    <>
      <Seo title="Privacy Policy" path="/privacy-policy/" description="How Elites Electro Engineers Pvt. Ltd. handles information submitted through this website." />
      <PageHero eyebrow="Legal" title="Privacy policy." lead="How information submitted through this website is used." img={asset('/images/company/about-riser-pipes.webp')} opacity="opacity-60" />
      <section className="section theme-light">
        <div className="wrap max-w-3xl space-y-10 text-silver/80 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-warm [&_p]:mt-3 [&_p]:leading-relaxed [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
          <p className="text-xs text-fire">Draft for company review. This text is a general template and is not legal advice; the company should have it checked before publishing.</p>
          <div><h2>Who we are</h2><p>This website is operated by {SITE.name}, with offices in Pune and Sangli, Maharashtra. You can contact us at {CONTACT.primaryEmail}.</p></div>
          <div><h2>Information you send us</h2><p>When you use the enquiry form, you provide your name, company, email address, phone number, project details and message. We use this information only to respond to your enquiry and to discuss your project.</p></div>
          <div><h2>How the form is delivered</h2><p>Enquiries are delivered to the company by email through a third-party form service (Formspree). That service processes the submitted data on our behalf in order to deliver it. If you contact us by WhatsApp, phone or email, your message is handled by those services under their own terms.</p></div>
          <div><h2>Cookies and tracking</h2><p>This website does not set advertising cookies. If analytics or similar tools are added in future, this policy will be updated.</p></div>
          <div><h2>Maps</h2><p>The Contact page embeds Google Maps. Loading a map may share technical information, such as your IP address, with Google under Google’s own policies.</p></div>
          <div><h2>Your choices</h2><ul><li>You may ask us what information we hold from your enquiry.</li><li>You may ask us to correct or delete it.</li></ul><p>Write to {CONTACT.primaryEmail}.</p></div>
        </div>
      </section>
    </>
  )
}
