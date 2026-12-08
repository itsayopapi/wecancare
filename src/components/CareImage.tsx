import { useState, useEffect } from "react";
import { photos, PhotoKey } from "../data";

export function CareImage({
  className = "",
  photo = "home",
}: {
  className?: string;
  photo?: PhotoKey;
}) {
  const [error, setError] = useState(false);
  useEffect(() => setError(false), [photo]);
  return error ? (
    <div className={`flex h-full w-full items-center justify-center bg-[#dfe7d8] ${className}`}>
      <svg
        role="img"
        aria-label="Compassionate care at home"
        viewBox="0 0 300 250"
        className="h-3/4 w-3/4 text-[#315541]"
      >
        <path d="m30 120 120-90 120 90v110H30Z" fill="currentColor" opacity=".15" />
        <path
          d="M150 195s-65-40-65-80c0-40 55-45 65-10 10-35 65-30 65 10 0 40-65 80-65 80"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
        />
      </svg>
    </div>
  ) : (
    <img
      src={photos[photo][0]}
      alt={photos[photo][1]}
      onError={() => setError(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
