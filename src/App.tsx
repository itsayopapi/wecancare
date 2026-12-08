import { useEffect, useState } from "react";
import { Home } from "./pages/Home";
import { Page } from "./pages/Page";
import { FAQs } from "./pages/FAQs";
import { EnquiryPage } from "./pages/EnquiryPage";
import { Logo } from "./components/Logo";
import { BackToTop } from "./components/BackToTop";
import { groups, slug, details } from "./data";

type IconName =
  | "arrow"
  | "chevron"
  | "heart"
  | "home"
  | "sun"
  | "moon"
  | "check"
  | "phone"
  | "plus"
  | "menu"
  | "close";

function NavIcon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  const paths: Record<IconName, string> = {
    arrow: "M4 12h16m-6-6 6 6-6 6",
    chevron: "m6 9 6 6 6-6",
    heart:
      "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z",
    home: "m3 10 9-7 9 7v11h-7v-7h-4v7H3Z",
    sun: "M12 3V1m0 22v-2M3 12H1m22 0h-2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z",
    moon: "M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z",
    check: "m5 12 4 4L19 6",
    phone: "M5 3h4l2 5-3 2a15 15 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A18 18 0 0 1 3 5a2 2 0 0 1 2-2Z",
    plus: "M12 5v14M5 12h14",
    menu: "M3 6h18M3 12h18M3 18h18",
    close: "m6 6 12 12M6 18 18 6",
  };
  return (
    <svg
      className={`${className} shrink-0`}
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}

const btn =
  "inline-flex min-h-12 items-center justify-center gap-5 rounded-full bg-[#274c3c] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#173728] focus-visible:ring-2 focus-visible:ring-[#b65b45] focus-visible:ring-offset-4";

export default function App() {
  const [page, setPage] = useState(() =>
    ["blogs", "job-vacancies"].includes(window.location.hash.slice(2))
      ? ""
      : window.location.hash.slice(2) || "",
  );
  const [open, setOpen] = useState("");
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const navigate = () => {
      const next = window.location.hash.slice(2);
      if (["blogs", "job-vacancies"].includes(next)) {
        window.location.replace("#/");
        return;
      }
      setPage(next || "");
      setOpen("");
      setMobile(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);

  useEffect(() => {
    const title = page ? (details[page]?.[0] || page.replace(/-/g, " ")) + " | " : "";
    document.title = `${title}wecancareltd — Care that feels like home`;

    const descriptions: Record<string, string> = {
      "": "Professional home care services across the UK. Personalised care for the elderly, dementia support, live-in care, domiciliary care and more. Based in Crawley, West Sussex.",
      "our-services":
        "Explore our range of home care services including domiciliary care, live-in care, dementia support, and personal care across the UK.",
      conditions:
        "Specialist care for dementia, Alzheimer's, mental health, cancer, injury recovery and spinal conditions. Compassionate UK home care.",
      locations:
        "Home care services in London, Finchley and across West Sussex. Find local care near you with wecancareltd.",
      "about-us":
        "About wecancareltd — compassionate home care provider based in Crawley, West Sussex. Our story, values and approach to care.",
      "care-guide":
        "A comprehensive care guide to help you navigate home care options, funding, and choosing the right support for your loved one.",
      costs:
        "Understand home care costs in the UK. Get a personalised quote for domiciliary care, live-in care and support services.",
      faqs: "Frequently asked questions about home care, costs, dementia support and arranging care with wecancareltd.",
      "contact-us":
        "Get in touch with wecancareltd. Call +44 7931 843352 or +44 7466 968955, or email wecancareltd@email.com.",
      "request-a-brochure":
        "Request your free care guide brochure from wecancareltd. Learn about our home care services and support options.",
    };

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", descriptions[page] || descriptions[""]);
    }
  }, [page]);

  const home = !page;
  const isEnquiry = ["contact-us", "request-a-brochure"].includes(page);

  let currentPageContent;
  if (home) {
    currentPageContent = <Home />;
  } else if (page === "faqs") {
    currentPageContent = <FAQs />;
  } else if (isEnquiry) {
    currentPageContent = <EnquiryPage brochure={page === "request-a-brochure"} />;
  } else {
    const title = details[page]?.[0] || page.replace(/-/g, " ");
    currentPageContent = <Page page={page} title={title} isEnquiry={isEnquiry} />;
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f9f8f2] font-sans text-[#293e32] selection:bg-[#efc6b7]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "wecancareltd",
            alternateName: "wecancareltd",
            legalName: "wecancareltd",
            description:
              "Professional home care services across the UK. Personalised care for the elderly, dementia support, live-in care, domiciliary care and more. Based in Crawley, West Sussex.",
            url: "https://www.wecancareltd.com",
            telephone: "+447931843352",
            additionalTelephone: "+447466968955",
            email: "wecancareltd@email.com",
            image: "/favicon.svg",
            logo: "/favicon.svg",
            priceRange: "££",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Suite 3.1, Stanley House",
              addressLocality: "Crawley",
              addressRegion: "West Sussex",
              postalCode: "RH10 9SE",
              addressCountry: "GB",
            },
            geo: {
              "@type": "GeoCoordinates",
              latitude: 51.1078,
              longitude: -0.1873,
            },
            openingHoursSpecification: {
              "@type": "OpeningHoursSpecification",
              opens: "09:00",
              closes: "17:00",
              dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            },
            areaServed: {
              "@type": "Country",
              name: "United Kingdom",
            },
            serviceType: [
              "Home care",
              "Domiciliary care",
              "Live-in care",
              "Elderly care",
              "Dementia care",
              "Personal care",
              "Companion care",
            ],
            sameAs: ["https://www.wecancareltd.com"],
          }),
        }}
      />
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:p-4"
      >
        Skip to content
      </a>
      <div className="bg-[#e9eddf] px-5 py-2.5 text-center text-xs tracking-wide">
        A little support. More independence.{" "}
        <span className="hidden sm:inline">A life that’s still yours.</span>
        <span className="mx-3 text-[#6e7868]">|</span>Compassionate care, close to home{" "}
        <span className="ml-1">↗</span>
      </div>
      <header className="fixed top-0 left-0 right-0 z-30 border-b border-[#dfe2d6] bg-white">
        <div className="mx-auto flex max-w-[1536px] flex-wrap items-center justify-between gap-x-5 gap-y-3 px-5 py-5 lg:px-10 lg:pb-0 xl:px-16">
          <Logo />
          <nav
            aria-label="Main navigation"
            className="order-last hidden min-w-0 basis-full items-center justify-between gap-4 whitespace-nowrap border-t border-[#dfe2d6] py-2 lg:flex"
          >
            <a
              href="#/"
              aria-current={home ? "page" : undefined}
              className="flex min-h-11 items-center text-sm"
            >
              Home
            </a>
            {groups.slice(0, 2).map((g) => (
              <div key={g.title} className="relative">
                <button
                  aria-expanded={open === g.title}
                  onClick={() => setOpen(open === g.title ? "" : g.title)}
                  onKeyDown={(e) => e.key === "Escape" && setOpen("")}
                  className="flex min-h-11 items-center gap-2 rounded-lg text-sm focus-visible:ring-2"
                >
                  {g.title}
                  <NavIcon
                    name="chevron"
                    className={`h-4 w-4 transition-transform duration-200 motion-reduce:transition-none ${open === g.title ? "rotate-180" : ""}`}
                  />
                </button>
                {open === g.title && (
                  <div className="absolute left-0 top-full w-72 rounded-2xl border border-[#dce1d5] bg-[#fffef8] p-3 shadow-xl">
                    <a
                      className="block rounded-lg px-3 py-3 text-sm font-semibold hover:bg-[#e9eddf]"
                      href={`#/${g.path}`}
                    >
                      Explore all {g.title.toLowerCase()} →
                    </a>
                    {g.items.map((s) => (
                      <a
                        key={s}
                        href={`#/${slug(s)}`}
                        className="block rounded-lg px-3 py-3 text-sm hover:bg-[#e9eddf]"
                      >
                        {s}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <a className="flex min-h-11 items-center text-sm" href="#/domiciliary-care">
              Domiciliary care
            </a>
            <a className="flex min-h-11 items-center text-sm" href="#/live-in-care">
              Live-in care
            </a>
            {groups.slice(2).map((g) => (
              <div key={g.title} className="relative">
                <button
                  onClick={() => setOpen(open === g.title ? "" : g.title)}
                  onKeyDown={(e) => e.key === "Escape" && setOpen("")}
                  aria-expanded={open === g.title}
                  className="flex min-h-11 items-center gap-2 rounded-lg text-sm focus-visible:ring-2"
                >
                  {g.title}
                  <NavIcon
                    name="chevron"
                    className={`h-4 w-4 transition-transform duration-200 motion-reduce:transition-none ${open === g.title ? "rotate-180" : ""}`}
                  />
                </button>
                {open === g.title && (
                  <div className="absolute right-0 top-full w-64 rounded-2xl border border-[#dce1d5] bg-[#fffef8] p-3 shadow-xl">
                    <a
                      className="block px-3 py-3 text-sm font-semibold hover:bg-[#e9eddf]"
                      href={`#/${g.path}`}
                    >
                      Explore {g.title.toLowerCase()} →
                    </a>
                    {g.items.map((s) => (
                      <a
                        href={`#/${slug(s)}`}
                        key={s}
                        className="block rounded-lg px-3 py-3 text-sm hover:bg-[#e9eddf]"
                      >
                        {s}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <div className="ml-auto hidden items-center gap-8 md:flex">
            <a
              href="#/care-guide"
              className="hidden min-h-11 items-center gap-3 text-sm text-[#52614f] lg:inline-flex"
            >
              <NavIcon name="heart" className="h-4 w-4" /> Not sure where to start? Read our care
              guide
            </a>
            <a
              href="#/contact-us"
              className="inline-flex min-h-11 items-center gap-3 rounded-full bg-[#e9aa94] px-5 text-sm font-semibold"
            >
              Let’s talk care
              <NavIcon name="arrow" className="h-4 w-4" />
            </a>
          </div>
          <button
            aria-label={mobile ? "Close navigation" : "Open navigation"}
            aria-expanded={mobile}
            onClick={() => setMobile(!mobile)}
            className="flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[#bac4b6] lg:hidden"
          >
            <NavIcon name={mobile ? "close" : "menu"} />
          </button>
        </div>
        {mobile && (
          <nav
            aria-label="Mobile navigation"
            className="max-h-[75vh] overflow-y-auto border-t border-[#dce1d5] bg-[#f9f8f2] px-6 pb-6 lg:hidden"
          >
            <a href="#/" className="block py-4">
              Home
            </a>
            {groups.map((g) => (
              <div key={g.title} className="border-t border-[#dce1d5]">
                <button
                  className="flex min-h-14 w-full items-center justify-between text-left"
                  aria-expanded={open === g.title}
                  onClick={() => setOpen(open === g.title ? "" : g.title)}
                >
                  {g.title}
                  <NavIcon name={open === g.title ? "close" : "plus"} className="h-4 w-4" />
                </button>
                {open === g.title && (
                  <div className="pb-3 pl-4">
                    <a href={`#/${g.path}`} className="block py-3 text-sm font-semibold">
                      View all →
                    </a>
                    {g.items.map((s) => (
                      <a key={s} className="block py-3 text-sm" href={`#/${slug(s)}`}>
                        {s}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {["Domiciliary care", "Live-in care", "Contact us"].map((s) => (
              <a className="block border-t border-[#dce1d5] py-4" key={s} href={`#/${slug(s)}`}>
                {s}
              </a>
            ))}
          </nav>
        )}
      </header>
      <main id="content">
        <div key={page || "home"} className="page-wrap">
          {currentPageContent}
        </div>
        <BackToTop />
      </main>
      <section className="bg-[#294b3b] px-6 py-14 text-[#fffdf4]">
        <div className="mx-auto flex max-w-[1312px] flex-col items-start justify-between gap-7 md:flex-row md:items-center">
          <div>
            <p className="mb-3 text-xs tracking-[2px] text-[#e0e8d8]">
              LET’S TAKE THE FIRST STEP, TOGETHER.
            </p>
            <h2 className="font-serif text-4xl md:text-5xl">
              A little conversation.
              <br />
              <span className="italic text-[#edc1a6]">A lot of reassurance.</span>
            </h2>
          </div>
          <a href="#/contact-us" className={`${btn} !bg-[#efb299] !text-[#293e32]`}>
            Let’s talk care
            <svg
              className="h-4 w-4"
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 12h16m-6-6 6 6-6 6" />
            </svg>
          </a>
        </div>
      </section>
      <footer className="px-6 pb-6 pt-14">
        <div className="mx-auto max-w-[1312px]">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div>
              <Logo />
              <p className="mt-5 max-w-xs text-sm leading-7 text-[#59665b]">
                Care that sees the person.
                <br />
                Support that feels like home.
                <br />
                United Kingdom.
              </p>
              <p className="mt-4 flex items-center gap-2 text-sm leading-7 text-[#59665b]">
                <span className="text-[#a7564b]">✉</span>
                <a
                  href="mailto:wecancareltd@email.com"
                  className="underline underline-offset-4 hover:text-[#a7564b]"
                >
                  wecancareltd@email.com
                </a>
              </p>
              <p className="mt-4 flex items-center gap-2 text-sm leading-7 text-[#59665b]">
                <span className="text-[#a7564b]">📍</span>Suite 3.1, Stanley House, Kelvin Way,
                Crawley RH10 9SE
              </p>
              <p className="mt-1 flex items-center gap-2 text-sm leading-7 text-[#59665b]">
                <span className="text-[#a7564b]">📞</span>
                <a
                  href="tel:+447931843352"
                  className="underline underline-offset-4 hover:text-[#a7564b]"
                >
                  +44 7931 843352
                </a>
              </p>
              <p className="mt-1 flex items-center gap-2 text-sm leading-7 text-[#59665b]">
                <span className="text-[#a7564b]">📞</span>
                <a
                  href="tel:+447466968955"
                  className="underline underline-offset-4 hover:text-[#a7564b]"
                >
                  +44 7466 968955
                </a>
              </p>
            </div>
            {[
              {
                title: "Our care",
                items: [
                  "Our services",
                  "Domiciliary care",
                  "Live-in care",
                  "Conditions we care for",
                ],
                paths: ["our-services", "domiciliary-care", "live-in-care", "conditions"],
              },
              {
                title: "Here to help",
                items: ["Care guide", "Costs", "FAQs", "Request a brochure"],
                paths: ["care-guide", "costs", "faqs", "request-a-brochure"],
              },
              {
                title: "Get to know us",
                items: ["About us", "Locations", "Contact us"],
                paths: ["about-us", "locations", "contact-us"],
              },
            ].map((g) => (
              <div key={g.title}>
                <h3 className="mb-3 text-sm font-semibold">{g.title}</h3>
                {g.items.map((s, i) => (
                  <a
                    key={s}
                    href={`#/${g.paths[i]}`}
                    className="flex min-h-11 items-center text-sm text-[#59665b] hover:underline"
                  >
                    {s}
                  </a>
                ))}
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 border-t border-[#d8dece] pt-6 text-xs text-[#59665b]">
            <p>© {new Date().getFullYear()} wecancareltd. Made with care.</p>
            <p className="mt-0 ml-4">
              Designed by{" "}
              <a
                href="https://www.ayocreativedesigns.com"
                className="underline underline-offset-4 hover:text-[#a7564b]"
                target="_blank"
                rel="noopener noreferrer"
              >
                ayocreativedesigns
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
