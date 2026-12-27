import { LinkButton } from "../components/LinkButton";
import { CareImage } from "../components/CareImage";
import { Eyebrow } from "../components/Eyebrow";
import { services } from "../data";

export function Home() {
  return (
    <>
      <section className="relative mx-auto grid max-w-[1536px] items-center gap-10 px-6 my-20 pb-12 pt-12 md:grid-cols-2 md:gap-8 md:pb-16 md:pt-16 lg:min-h-[660px] lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:px-10 lg:py-16 xl:gap-20 xl:px-16 xl:py-20">
        <div className="relative z-10 min-w-0 pb-2">
          <Eyebrow>Good care. Great connections.</Eyebrow>
          <h1 className="max-w-2xl font-serif text-[56px] leading-[1.04] tracking-[-1px] sm:tracking-[-2px] md:text-[64px] lg:text-[76px] xl:text-[88px] 2xl:text-[96px]">
            There’s no
            <br />
            place like{" "}
            <span className="relative inline-block italic text-[#a75642]">
              home.
              <svg
                className="absolute -bottom-3 left-0 w-full"
                height="13"
                viewBox="0 0 230 13"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 9C55 1 165 0 227 6"
                  stroke="#d7a48b"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>
          <p className="mt-8 max-w-[420px] text-base leading-[1.8] text-[#59665b]">
            And there’s no one quite like you. Personalised care that puts your life, your
            independence and your happiness first. Right where you belong.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <LinkButton to="contact-us">Find care for a loved one</LinkButton>
            <a
              href="#/our-services"
              className="flex min-h-12 items-center gap-2 text-sm font-medium underline decoration-[#9daa96] underline-offset-4"
            >
              Explore our care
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
          <div className="mt-9 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#ccd5c4]">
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
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
              </svg>
            </span>
            <p className="text-xs leading-5 text-[#59665b]">
              Here for the little things.
              <br />
              <span className="font-semibold text-[#304a39]">
                And the things that mean everything.
              </span>
            </p>
          </div>
        </div>
        <div className="relative mx-auto w-full min-w-0 max-w-[660px] pb-8 pl-3 md:pb-5">
          <div className="absolute -right-7 top-5 h-[90%] w-[95%] rounded-t-[48%] rounded-b-[25px] border border-[#c4cdb9]" />
          <div className="relative aspect-[1.02] overflow-hidden rounded-t-[47%] rounded-b-[24px] bg-[#dce4d5]">
            <CareImage className="object-[53%_center]" />
          </div>
          <div className="absolute -left-1 bottom-0 flex max-w-[270px] items-center gap-3 rounded-2xl border border-[#e5e4d7] bg-[#fffdf7] px-5 py-4 shadow-[0_10px_40px_#283b2310] md:-left-7 lg:bottom-0">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#e9eddf] text-[#3b5a40]">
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
                <path d="m3 10 9-7 9 7v11h-7v-7h-4v7H3Z" />
              </svg>
            </span>
            <div>
              <p className="font-serif text-xl">Familiar faces.</p>
              <p className="mt-1 text-xs text-[#5c685d]">Genuine care. Every single day.</p>
            </div>
          </div>
          <div className="absolute -right-2 top-4 flex h-[100px] w-[100px] rotate-12 flex-col items-center justify-center rounded-full bg-[#efd1b8] text-center text-xs font-medium leading-5 lg:-right-5">
            <svg
              className="mb-1 h-5 w-5"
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
            People first.
            <br />
            Always.
          </div>
        </div>
      </section>
      <section aria-label="Our approach" className="border-y border-[#dce1d2] bg-[#eff1e7]">
        <div className="mx-auto grid max-w-[1312px] grid-cols-2 gap-x-4 gap-y-6 px-6 py-6 lg:grid-cols-4">
          {[
            "Care built around you",
            "Independence, encouraged",
            "Compassion in every visit",
            "Reassurance for your family",
          ].map((s) => (
            <div className="flex items-center gap-3 text-sm" key={s}>
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#8d9f83]">
                <svg
                  className="h-3.5 w-3.5"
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
              </span>
              {s}
            </div>
          ))}
        </div>
      </section>
      <section className="mx-4 my-16 grid items-center gap-10 rounded-[28px] bg-[#e9eddf] p-10 md:mx-8 md:grid-cols-2 md:p-20 lg:mx-10 xl:mx-auto xl:max-w-[1312px] xl:p-24">
        <div className="relative h-[300px] overflow-hidden rounded-[150px_150px_20px_20px] md:h-[430px]">
          <CareImage photo="garden" />
        </div>
        <div className="max-w-lg">
          <Eyebrow>Not just care. A connection.</Eyebrow>
          <h2 className="font-serif text-4xl leading-tight md:text-5xl">
            To us, you’re a person.
            <br />
            <span className="italic text-[#a75642]">Never a checklist.</span>
          </h2>
          <p className="my-6 text-base leading-7 text-[#53614f]">
            The way you like your tea. The stories you love to tell. The routine that makes your day
            feel right. We believe great care begins with getting to know the real you.
          </p>
          <p className="mb-7 text-base leading-7 text-[#53614f]">
            Our approach is simple: listen closely, care wholeheartedly, and make room for the
            moments that matter.
          </p>
          <LinkButton to="about-us" outline>
            Get to know wecancareltd
          </LinkButton>
        </div>
      </section>
      <section className="mx-auto max-w-[1440px] px-6 py-16 lg:px-10 xl:px-16">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>A little help. A world of difference.</Eyebrow>
            <h2 className="font-serif text-[39px] leading-tight tracking-[-1px] md:text-5xl">
              Your life. Your way. <span className="italic text-[#a75642]">Our care.</span>
            </h2>
          </div>
          <a
            href="#/our-services"
            className="flex min-h-11 items-center gap-6 border-b border-[#94a08b] text-sm"
          >
            Discover all our services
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
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <a
              href={`#/${s.path}`}
              key={s.title}
              className="group flex min-w-0 flex-col overflow-hidden rounded-[18px] border border-[#dce0d2] bg-[#f6f5ed] transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="h-48 overflow-hidden">
                <CareImage
                  photo={(["kitchen", "garden", "memories", "interior"] as const)[i]}
                  className="transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between">
                  <svg
                    className="h-6 w-6 text-[#476043]"
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {s.icon === "sun" && (
                      <path d="M12 3V1m0 22v-2M3 12H1m22 0h-2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z" />
                    )}
                    {s.icon === "home" && <path d="m3 10 9-7 9 7v11h-7v-7h-4v7H3Z" />}
                    {s.icon === "heart" && (
                      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
                    )}
                    {s.icon === "moon" && <path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z" />}
                  </svg>
                  <span className="text-xs text-[#5c6858]">0{i + 1}</span>
                </div>
                <h3 className="mt-5 font-serif text-3xl">{s.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#5a6659]">{s.text}</p>
                <div className="mt-auto flex items-center justify-between gap-2 pt-5">
                  <span className="text-xs font-medium">{s.label}</span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#a6b19b]">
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
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-[1440px] px-6 py-20 lg:px-10 xl:px-16">
        <div className="text-center">
          <Eyebrow>
            <span className="mx-auto">A reassuring first step</span>
          </Eyebrow>
          <h2 className="font-serif text-4xl md:text-5xl">
            Good care starts with <span className="italic text-[#a75642]">a conversation.</span>
          </h2>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {[
            [
              "Let’s get to know you",
              "Tell us what matters, ask your questions, and take your time. There’s no pressure.",
            ],
            [
              "Make a plan, together",
              "Explore a personalised care plan shaped around your routine, needs and wishes.",
            ],
            [
              "Feel at home with your care",
              "Find the right support and familiar faces, with room for your care to evolve.",
            ],
          ].map(([t, d], i) => (
            <div key={t}>
              <div className="mb-6 h-48 overflow-hidden rounded-2xl">
                <CareImage photo={(["memories", "planning", "kitchen"] as const)[i]} />
              </div>
              <span className="font-serif text-3xl italic text-[#a75642]">0{i + 1}</span>
              <h3 className="mb-3 mt-5 font-serif text-2xl">{t}</h3>
              <p className="text-sm leading-6 text-[#5a6659]">{d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="border-y border-[#dde1d4] bg-[#f0eee5] px-6 py-16">
        <div className="mx-auto max-w-[1312px]">
          <Eyebrow>Here to make things a little clearer</Eyebrow>
          <h2 className="font-serif text-4xl md:text-5xl">
            A helping hand for <span className="italic text-[#a75642]">the next chapter.</span>
          </h2>
          <div className="mt-9 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Finding the right care",
                category: "THE CARE GUIDE",
                text: "A reassuring place to start when you’re exploring care for someone you love.",
                path: "care-guide",
              },
              {
                title: "Let’s talk about care costs",
                category: "CLEAR, SIMPLE ADVICE",
                text: "Understand what shapes the cost of care and the questions worth asking.",
                path: "costs",
              },
              {
                title: "Your questions, answered",
                category: "HERE TO REASSURE YOU",
                text: "Clear, thoughtful answers to help you feel more confident about care at home.",
                path: "faqs",
              },
            ].map((r, i) => (
              <a
                key={r.path}
                href={`#/${r.path}`}
                className="overflow-hidden rounded-2xl border border-[#dbded0] bg-[#faf9f3] transition hover:shadow-md"
              >
                <div className="h-48">
                  <CareImage photo={(["woodland", "planning", "flowers"] as const)[i]} />
                </div>
                <div className="p-7">
                  <p className="text-xs tracking-widest text-[#72604b]">{r.category}</p>
                  <h3 className="my-4 font-serif text-3xl">{r.title}</h3>
                  <p className="text-sm leading-6 text-[#5a6659]">{r.text}</p>
                  <div className="mt-6 flex items-center gap-4 text-sm font-medium">
                    Take a look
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
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
