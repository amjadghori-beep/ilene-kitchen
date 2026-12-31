import TourForm from "./tour-form";
import Analytics from "./analytics";

const phone = "908-262-2040";
const tel = "tel:9082622040";
const maps = "https://www.google.com/maps/search/?api=1&query=6+Ilene+Ct+Unit+21+Bldg+9+Hillsborough+NJ+08844";
const photos = [
  { src: "oven-equipment", title: "Commercial ovens & equipment" },
  { src: "kettle-worktables", title: "Production equipment & worktables" },
  { src: "three-comp-sink", title: "Prep and washing stations" },
  { src: "fridge-freezer", title: "Refrigeration & freezer equipment" },
  { src: "front-room", title: "Pickup & break area" },
  { src: "outside-building", title: "Building access" },
];
const uses = [
  { title: "Food trucks & mobile vendors", text: "A commissary base for food prep, supplies and your mobile operation.", icon: "truck" },
  { title: "Caterers & personal chefs", text: "Prepare for events in a commercial workspace without a dedicated lease.", icon: "chef" },
  { title: "Bakers & dessert makers", text: "Access commercial equipment and worktables for your production.", icon: "bake" },
  { title: "Meal prep businesses", text: "Schedule repeat production sessions as your order volume grows.", icon: "meal" },
  { title: "Packaged food & beverage brands", text: "Produce and package specialty food and beverages in a shared facility.", icon: "package" },
  { title: "Food entrepreneurs", text: "Explore your first commercial workspace and get onboarding guidance.", icon: "start" },
];
const questions = [
  ["Do I need a long-term lease?", "No long-term lease is required. We offer membership and flexible monthly kitchen access. Discuss the schedule and rental terms that fit your business during your tour."],
  ["What is included in the monthly plan?", "$150 per month includes up to five hours of kitchen use. Additional hours are $30 per hour. The $300 annual membership and $200 security deposit are separate. Unused included hours do not roll over."],
  ["Can Ilene Kitchen serve as my food truck commissary?", "Yes, Ilene Kitchen serves mobile food businesses. Contact us to discuss commissary documentation, prep access, water and waste services, and the requirements for your operation."],
  ["Do I need township or health department approval?", "You are responsible for obtaining the required approvals for your food business. We provide onboarding guidance and can discuss the documents you may need before beginning operations."],
  ["Is storage available?", "Ask about cold, freezer or dry storage availability and any additional charges when you arrange your tour."],
  ["How do I schedule a tour?", "Fill out the tour request form or call us. We will contact you to agree on a time and discuss your needs."],
];

function Icon({ type }) {
  const paths = {
    truck: <><path d="M2 5h13v12H2zM15 9h4l3 4v4h-7"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="19" r="2"/></>,
    chef: <><path d="M7 14a5 5 0 0 1-2-9 5 5 0 0 1 8-1 5 5 0 0 1 6 8l-2 2v6H7zM7 16h10"/><path d="M10 8v5M14 8v5"/></>,
    bake: <><path d="M4 15c-2-4 2-10 8-10s10 6 8 10H4zM5 15l1 5h12l1-5M8 9l2 2M12 7l2 3M16 10l1 2"/></>,
    meal: <><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M13 5v14M3 12h10"/></>,
    package: <><path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10M7 5l10 4"/></>,
    start: <><path d="M4 20h16M6 16l4-4 4 2 5-7M15 7h4v4"/><path d="M6 19v1M10 16v4M14 18v2M18 13v7"/></>,
  };
  return <svg aria-hidden="true" className="use-icon" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{paths[type]}</svg>;
}

function TourLink({ children = "Request a Kitchen Tour", className = "button primary" }) {
  return <a href="#tour" className={className} data-track="tour_click">{children}</a>;
}
function PhoneLink({ children, className = "button secondary" }) {
  return <a href={tel} className={className} data-track="phone_click">{children || "Call " + phone}</a>;
}

export default function Page() {
  const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || "";
  const analyticsId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "";
  const jsonLd = {
    "@context": "https://schema.org", "@type": "LocalBusiness",
    name: "Ilene Kitchen", url: "https://www.ilenekitchen.com/",
    telephone: "+1-908-262-2040",
    description: "Shared commercial kitchen rental and food truck commissary in Hillsborough, New Jersey.",
    image: "https://www.ilenekitchen.com/images/kettle-worktables.webp",
    address: { "@type": "PostalAddress", streetAddress: "6 Ilene Ct, Building 9, Unit 21", addressLocality: "Hillsborough", addressRegion: "NJ", postalCode: "08844", addressCountry: "US" },
    areaServed: ["Hillsborough", "Somerset County", "Central New Jersey"],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Analytics measurementId={analyticsId} />
      <a href="#main-content" className="skip-link">Skip to content</a>
      <header className="site-header">
        <div className="container header-inner">
          <a className="wordmark" href="/" aria-label="Ilene Kitchen home">ILENE <span>KITCHEN</span></a>
          <nav className="main-nav" aria-label="Main navigation">
            <a href="#kitchen">Facility</a><a href="#commissary">Commissary</a><a href="#pricing">Pricing</a><a href="#location">Location</a>
          </nav>
          <TourLink className="button primary header-cta">Request a Tour</TourLink>
        </div>
      </header>
      <main id="main-content">
        <section className="hero container">
          <div className="hero-copy">
            <p className="eyebrow">Hillsborough, New Jersey</p>
            <h1>Commercial Kitchen & <span>Food Truck Commissary</span> for Rent</h1>
            <p className="hero-lede">Your production space in Central New Jersey. Fully equipped for food trucks, caterers, bakers, meal prep and growing food businesses.</p>
            <div className="hero-actions"><TourLink /><PhoneLink /></div>
            <p className="hero-note">Visit the kitchen, explore the equipment and discuss your business needs.</p>
            <div className="hero-metrics">
              <div><strong>$150<span>/mo</span></strong><small>5 hours included</small></div>
              <div><strong>$30<span>/hr</span></strong><small>Additional kitchen time</small></div>
              <div><strong>Flexible</strong><small>No long-term lease</small></div>
            </div>
            <p className="hero-note">Annual membership and security deposit are separate.</p>
          </div>
          <figure className="hero-photo">
            <img src="/images/kettle-worktables.webp" alt="Actual Ilene Kitchen interior with stainless steel worktables and commercial equipment" width="1600" height="1200" fetchPriority="high" />
            <figcaption>Inside Ilene Kitchen · Hillsborough, NJ</figcaption>
          </figure>
        </section>

        <section id="uses" className="section section-muted">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">A shared commercial kitchen</p>
              <h2>Space for your next stage of growth.</h2>
              <p>Find a flexible production environment for your business, without the cost of building your own kitchen.</p>
            </div>
            <div className="use-grid">{uses.map(use => <article className="use-card" key={use.title}><Icon type={use.icon}/><h3>{use.title}</h3><p>{use.text}</p></article>)}</div>
          </div>
        </section>

        <section className="section" id="commissary">
          <div className="container split">
            <figure className="feature-photo">
              <img src="/images/outside-building.webp" alt="Ilene Kitchen facility building entrance and exterior access" width="1600" height="1200" loading="lazy" />
            </figure>
            <div>
              <p className="eyebrow">Food truck commissary</p>
              <h2>A home base for your mobile food business.</h2>
              <p className="section-text">Use Ilene Kitchen as a dedicated commissary resource for your food truck or mobile vendor. We can discuss your specific operation and onboarding needs.</p>
              <ul className="check-list">
                <li>Commissary and licensing documentation support</li>
                <li>Commercial kitchen access by reservation</li>
                <li>Discuss potable water, wastewater and waste disposal services</li>
                <li>Ask about refrigerated, freezer and dry storage</li>
              </ul>
              <TourLink>Request a Commissary Tour</TourLink>
            </div>
          </div>
        </section>

        <section id="kitchen" className="section section-muted">
          <div className="container">
            <div className="section-heading row-heading">
              <div><p className="eyebrow">Actual facility photographs</p><h2>See inside the kitchen.</h2><p>Explore the equipment, workstations and access areas in person during your tour. The facility offers 240V and 110V power.</p></div>
              <TourLink className="button secondary">See It in Person</TourLink>
            </div>
            <div className="photo-grid">{photos.map(photo => <figure className="gallery-photo" key={photo.src}><img src={"/images/" + photo.src + ".webp"} alt={photo.title + " at Ilene Kitchen"} width="1600" height="1200" loading="lazy" /><figcaption>{photo.title}</figcaption></figure>)}</div>
          </div>
        </section>

        <section id="pricing" className="section">
          <div className="container">
            <div className="section-heading"><p className="eyebrow">Transparent rental pricing</p><h2>Start with a flexible monthly plan.</h2><p>Simple pricing for occasional use and regular production. We can discuss additional requirements during your tour.</p></div>
            <div className="price-grid">
              <article className="price-card"><h3>Annual membership</h3><p className="price">$300<span>/year</span></p><p>Required annual kitchen membership.</p></article>
              <article className="price-card featured"><h3>Monthly kitchen rental</h3><p className="price">$150<span>/month</span></p><ul><li>Five hours included per month</li><li>Additional hours at $30/hour</li><li>Unused hours do not roll over</li></ul><TourLink className="button primary">Discuss This Plan</TourLink></article>
              <article className="price-card"><h3>Security deposit</h3><p className="price">$200</p><p>Separate security deposit for kitchen use.</p><p>Ask about storage, regular production or commissary requirements.</p></article>
            </div>
            <p className="price-note">Membership, monthly rental, and security deposit are separate charges. Additional services and storage are subject to availability and applicable terms.</p>
          </div>
        </section>

        <section className="section section-muted">
          <div className="container">
            <div className="section-heading"><p className="eyebrow">Getting started</p><h2>From your first tour to production.</h2></div>
            <div className="steps">
              <article><span>01</span><h3>Visit</h3><p>Tour the facility and discuss your product, equipment and schedule.</p></article>
              <article><span>02</span><h3>Join</h3><p>Complete membership, submit required documents and obtain applicable approvals.</p></article>
              <article><span>03</span><h3>Reserve & produce</h3><p>Reserve kitchen time that fits your business and start operating once requirements are met.</p></article>
            </div>
          </div>
        </section>

        <section id="tour" className="section tour-section">
          <div className="container tour-layout">
            <div className="tour-intro">
              <p className="eyebrow">Your next step</p>
              <h2>Request a kitchen tour.</h2>
              <p>Tell us a little about your business. We will reach out to arrange a visit, answer your questions and discuss the best rental options.</p>
              <div className="tour-contact"><span>Prefer to speak directly?</span><PhoneLink className="text-link">{phone}</PhoneLink></div>
              <p className="location-note">6 Ilene Ct, Building 9, Unit 21<br/>Hillsborough, NJ 08844</p>
            </div>
            <div className="form-card"><TourForm endpoint={endpoint} /></div>
          </div>
        </section>

        <section className="section section-muted" id="faq">
          <div className="container faq-layout">
            <div><p className="eyebrow">Common questions</p><h2>What to know before you visit.</h2><p className="section-text">Have another question? Give us a call.</p><PhoneLink /></div>
            <div className="faq-list">{questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
          </div>
        </section>

        <section className="section" id="location">
          <div className="container location-layout">
            <div><p className="eyebrow">Visit us</p><h2>Located in the heart of Central New Jersey.</h2><address>6 Ilene Ct, Building 9, Unit 21<br/>Hillsborough, NJ 08844</address><div className="hero-actions"><a href={maps} className="button secondary" target="_blank" rel="noreferrer" data-track="directions_click">Get Directions</a><TourLink /></div></div>
            <figure className="location-photo"><img src="/images/outside-building.webp" alt="Exterior of the Ilene Kitchen building in Hillsborough" width="1600" height="1200" loading="lazy" /></figure>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <div><a className="wordmark" href="/">ILENE <span>KITCHEN</span></a><p>Commercial kitchen & commissary · Hillsborough, NJ</p></div>
          <div><PhoneLink className="text-link">{phone}</PhoneLink><p>Tour visits by arrangement.</p></div>
        </div>
      </footer>
      <div className="mobile-actions"><TourLink>Request a Tour</TourLink><PhoneLink>Call Us</PhoneLink></div>
    </>
  );
}
