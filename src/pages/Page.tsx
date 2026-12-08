import { LinkButton } from "../components/LinkButton";
import { CareImage } from "../components/CareImage";
import { Eyebrow } from "../components/Eyebrow";
import { details, pagePhotos, slug, groups } from "../data";

interface PageProps {
  page: string;
  title: string;
  isEnquiry: boolean;
}

export function Page({ page, title, isEnquiry }: PageProps) {
  const isDirectory = [
    "our-services",
    "conditions",
    "locations",
    "london-home-care-locations",
  ].includes(page);
  const directory =
    page === "our-services"
      ? groups[0].items
      : page === "conditions"
        ? groups[1].items
        : ["London home care locations", "Home care in Finchley"];
  return (
    <>
      <section className="mx-auto max-w-[1312px] px-6 pb-12 pt-10 md:pt-14">
        <div className="mb-10 flex flex-wrap items-center gap-3 text-sm text-[#5a6659]">
          <a href="#/" className="underline underline-offset-4">
            Home
          </a>
          <span>/</span>
          <span>{title}</span>
        </div>
        <div className="grid items-center gap-10 md:grid-cols-[1.15fr_1fr]">
          <div className="min-w-0">
            <Eyebrow>Care, with you at its heart</Eyebrow>
            <h1 className="font-serif text-5xl leading-[1.1] tracking-tight md:text-6xl">
              {details[page]?.[1] || title}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#5a6659]">
              {details[page]?.[2] ||
                "Thoughtful guidance and compassionate support, helping you make confident choices for yourself and the people you love."}
            </p>
            {!isEnquiry && (
              <div className="mt-7">
                <LinkButton to="contact-us">Let’s talk about your needs</LinkButton>
              </div>
            )}
          </div>
          <div className="h-[300px] overflow-hidden rounded-t-[140px] rounded-b-3xl md:h-[390px]">
            <CareImage key={page} photo={pagePhotos[page] || "woodland"} />
          </div>
        </div>
      </section>
      {isDirectory ? (
        <section className="mx-auto max-w-[1160px] px-6 pb-20 pt-6">
          <h2 className="mb-7 font-serif text-4xl">Find the support that feels right</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {directory.map((s, i) => (
              <a
                key={s}
                href={`#/${slug(s)}`}
                className="overflow-hidden rounded-2xl border border-[#d8dfd0] bg-[#eef1e7] transition hover:bg-[#e3e9d8]"
              >
                <div className="h-52">
                  <CareImage photo={pagePhotos[slug(s)] || "garden"} />
                </div>
                <div className="flex items-center justify-between gap-5 p-7">
                  <span>
                    <span className="text-xs text-[#70614e]">0{i + 1}</span>
                    <h3 className="mt-2 font-serif text-2xl">{s}</h3>
                  </span>
                  <svg
                    className="h-5 w-5"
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
                </div>
              </a>
            ))}
          </div>
          <p className="mt-6 text-sm leading-6 text-[#5a6659]">
            Service availability and care arrangements need to be confirmed individually. Location
            pages are illustrative and do not confirm operational coverage.
          </p>
        </section>
      ) : (
        <section className="mx-auto max-w-[1160px] px-6 pb-20 pt-6">
          <div className="grid gap-12 md:grid-cols-[1.5fr_1fr]">
            <div>
              <h2 className="mb-5 font-serif text-4xl">
                {page === "costs"
                  ? "Clear costs. No guesswork."
                  : page === "get-matt-on-radio"
                    ? "Conversations that matter"
                    : "The little things make a big difference."}
              </h2>
              <p className="text-base leading-8 text-[#5a6659]">
                {page === "costs"
                  ? "Every person’s needs are different, so care should be quoted individually. The type of support, length and frequency of visits, overnight arrangements and location all affect the cost. No prices are published in this preview: request a written breakdown of charges, cancellation terms and any additional fees before making a decision."
                  : page === "get-matt-on-radio"
                    ? "This page preserves the radio feature in the reference site’s navigation. No affiliation with the reference company or its spokesperson is claimed. A future wecancareltd spokesperson could use this space to discuss care, independence and life at home. No broadcasts are currently available."
                    : page === "care-guide"
                      ? "Start by talking about the daily moments that feel difficult and the routines you want to keep. Write down your preferences, consider whether visiting or live-in care may suit you, and involve the person receiving care in every decision. Ask providers about staff training, continuity, safeguarding, assessments and clear pricing."
                      : page === "about-us" || page === "our-story"
                        ? "wecancareltd is built around a simple idea: care should feel personal. Our proposed approach puts listening before planning and people before processes. This website introduces a vision for compassionate UK home care; registration, team credentials and operating locations must be verified before services are advertised as available."
                        : page.includes("finchley")
                          ? "Exploring home care in Finchley starts with understanding your routine, support needs and preferred visit times. This location page is illustrative. Please confirm postcode coverage, team availability and the provider’s registration before making arrangements."
                          : "Care works best when it fits naturally into your life. Start with a conversation about your routines, preferences and the support that would make a difference. A personalised assessment helps identify the right level of assistance, with clear arrangements agreed before care begins."}
              </p>
              <div className="my-8 grid grid-cols-2 gap-4">
                <div className="h-44 overflow-hidden rounded-2xl md:h-56">
                  <CareImage photo={pagePhotos[page] === "kitchen" ? "garden" : "kitchen"} />
                </div>
                <div className="h-44 overflow-hidden rounded-2xl md:h-56">
                  <CareImage photo={pagePhotos[page] === "memories" ? "woodland" : "memories"} />
                </div>
              </div>
              <h3 className="mb-4 mt-9 font-serif text-2xl">What to consider</h3>
              <ul className="space-y-4">
                {[
                  "Your routines, preferences and what independence means to you",
                  "The level of support and specialist experience you need",
                  "A clear, personalised plan with regular opportunities to review",
                ].map((s) => (
                  <li key={s} className="flex gap-3 text-base leading-7">
                    <svg
                      className="mt-1 h-5 w-5"
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m5 12 4 4L19 6" />
                    </svg>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <aside className="h-fit rounded-3xl bg-[#e9eddf] p-8">
              <svg
                className="h-8 w-8"
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
              </svg>
              <h2 className="mb-4 mt-5 font-serif text-3xl">
                You don’t have to figure it out alone.
              </h2>
              <p className="mb-6 text-sm leading-7 text-[#52614f]">
                Explore your options at your own pace. Our care guide is a good place to start.
              </p>
              <LinkButton to={page === "care-guide" ? "contact-us" : "care-guide"}>
                {page === "care-guide" ? "Start a conversation" : "Read the care guide"}
              </LinkButton>
              <a
                href="#/faqs"
                className="mt-5 block min-h-11 py-3 text-sm underline underline-offset-4"
              >
                Your questions, answered
              </a>
            </aside>
          </div>
        </section>
      )}
    </>
  );
}
