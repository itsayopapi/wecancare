export function Logo({ light = false }: { light?: boolean }) {
  return (
    <a
      href="#/"
      aria-label="wecancareltd home"
      className={`inline-flex items-center gap-2.5 ${light ? "text-white" : "text-[#234a3b]"}`}
    >
      <svg className="h-11 w-11 shrink-0" aria-hidden="true" viewBox="0 0 48 48" fill="none">
        <path
          d="M24 39C18 34 5 25 5 15 5 3 22 3 24 15 26 3 43 3 43 15c0 10-13 19-19 24Z"
          fill="currentColor"
        />
        <path
          d="M24 35V19m0 9c-8 0-12-4-12-10 7 0 12 3 12 10Zm0-5c7 0 11-4 11-10-7 0-11 4-11 10Z"
          stroke="#f8f6ee"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
      <span>
        <span className="block text-[25px] font-semibold leading-none tracking-[-1.1px]">
          wecancare<span className="font-normal">ltd</span>
          <span className="text-[#c4614f]">.</span>
        </span>
        <span className="mt-1.5 block text-[10px] tracking-[2.5px]">
          A LITTLE CARE. A BIG DIFFERENCE.
        </span>
      </span>
    </a>
  );
}
