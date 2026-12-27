import { useState } from "react";
import { Icon } from "./Icon";
import { btn, services } from "../data";

export function Enquiry({ brochure = false }: { brochure?: boolean }) {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  return (
    <div className="mx-auto max-w-md lg:max-w-xl rounded-3xl border border-[#dedfd3] bg-white p-6 md:p-10">
      <h2 className="font-serif text-3xl">
        {brochure ? "Your guide to care at home" : "Let’s find your next step"}
      </h2>
      <p className="mt-3 text-sm leading-6 text-[#566359]">
        This is a website preview. Your enquiry is saved only on this device and is not sent to a
        care team. Please do not include medical information.
      </p>
      {sent ? (
        <div role="status" className="mt-6 rounded-2xl bg-[#edf1e6] p-6">
          <Icon name="check" />
          <h3 className="mt-3 text-xl">Your details are saved on this device.</h3>
          <p className="mt-2 text-sm">
            No message has been sent.{" "}
            {brochure && (
              <a className="underline" href="#/care-guide">
                Read our care guide online.
              </a>
            )}
          </p>
          <button onClick={() => setSent(false)} className={`${btn} mt-5`}>
            Start another enquiry
          </button>
        </div>
      ) : (
        <form
          className="mt-6 grid gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            const data = Object.fromEntries(new FormData(e.currentTarget).entries());
            try {
              const existing = JSON.parse(localStorage.getItem("wecancare-enquiries") || "[]");
              localStorage.setItem(
                "wecancare-enquiries",
                JSON.stringify([
                  ...existing,
                  {
                    ...data,
                    type: brochure ? "brochure" : "care enquiry",
                    date: new Date().toISOString(),
                  },
                ]),
              );
              setSent(true);
            } catch {
              setError(
                "We couldn’t save your enquiry. Please check your browser storage settings and try again.",
              );
            }
          }}
        >
          {[
            ["name", "Your name", "text"],
            ["email", "Email address", "email"],
            ["postcode", "Your postcode", "text"],
          ].map(([name, label, type]) => (
            <label key={name} className="grid gap-2 text-sm font-medium">
              {label}
              <input
                name={name}
                type={type}
                required
                autoComplete={name === "postcode" ? "postal-code" : name}
                className="min-h-12 rounded-xl border border-[#aab5aa] bg-[#fcfcf8] px-4 outline-none focus:ring-2 focus:ring-[#315541]"
              />
            </label>
          ))}
          {!brochure && (
            <label className="grid gap-2 text-sm font-medium">
              What kind of support are you exploring?
              <select
                name="support"
                className="min-h-12 rounded-xl border border-[#aab5aa] bg-[#fcfcf8] px-3"
              >
                {["Not sure yet", ...services.map((s) => s.title)].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
          )}
          <label className="flex min-h-11 items-start gap-3 text-sm text-[#526155]">
            <input type="checkbox" required className="mt-1 h-5 w-5 accent-[#274c3c]" />
            I understand these details will be stored in this browser only.
          </label>
          {error && (
            <p role="alert" className="text-sm text-red-800">
              {error}
            </p>
          )}
          <button className={btn}>
            Save {brochure ? "brochure request" : "enquiry"} locally
            <Icon name="arrow" />
          </button>
        </form>
      )}
    </div>
  );
}
